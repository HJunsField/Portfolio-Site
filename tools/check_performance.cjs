#!/usr/bin/env node
// Dependency-free checks for responsive selection, upgrade-only loading, and
// no-blank asynchronous sprite logic. Actual visual/navigation verification
// remains a separate browser-engine test (docs/VERIFICATION.md).
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'..','app.js'),'utf8');
function extract(start,end){const a=source.indexOf(start),b=source.indexOf(end,a);assert(a>=0&&b>a);return source.slice(a,b)}
let tests=0;
function ck(test,fn){fn();tests++;console.log('PASS',test)}
const viewport=vm.createContext({window:{devicePixelRatio:1},innerWidth:390,innerHeight:844,matchMedia:()=>({matches:true})});
vm.runInContext(extract('const heroOriginal=','function startCrew('),viewport);
const evalView=s=>vm.runInContext(s,viewport);
ck('mobile DPR1 hero chooses 768px',()=>assert.equal(evalView('initialHero().width'),768));
viewport.window.devicePixelRatio=2;
ck('mobile DPR2 hero chooses 1152px',()=>assert.equal(evalView('initialHero().width'),1152));
viewport.window.devicePixelRatio=3;
ck('mobile DPR3 preserves original',()=>assert.equal(evalView('initialHero().width'),1536));
viewport.window.devicePixelRatio=2;viewport.innerWidth=1440;viewport.innerHeight=900;viewport.matchMedia=()=>({matches:false});
ck('desktop high DPR preserves original',()=>assert.equal(evalView('initialHero().width'),1536));
ck('embedded standalone never selects derivative',()=>assert.equal(evalView("chooseImage({width:1536,href:'data:image/webp;base64,AAAA'},heroVariants,200).width"),1536));
ck('train keeps larger derivative for higher resolution',()=>assert.equal(evalView("chooseImage({width:1100,href:'original.webp'},railVariants,600).width"),720));
const images=[],paints=[];
class FakeImage{constructor(){images.push(this)}set src(s){this.href=s}}
const ctx=vm.createContext({Image:FakeImage,scene:{isConnected:true},paints});
vm.runInContext(extract(' const pendingUpgrades=new Map();',' function upgradeResolution(){'),ctx);
const up=(width,current)=>vm.runInContext("upgrade('hero',{width:"+width+",href:'asset-"+width+"'},{width:"+current+"},x=>paints.push(x.width))",ctx);
ck('upgrades do not fetch equal or smaller files',()=>{up(768,1152);up(1152,1152);assert.equal(images.length,0)});
ck('upgrade keeps currently displayed image until load',()=>{up(1152,768);assert.equal(images.length,1);assert.deepEqual(paints,[])});
ck('stale lower-resolution responses never replace higher request',()=>{up(1536,768);images[0].onload();assert.deepEqual(paints,[]);images[1].onload();assert.deepEqual(paints,[1536])});
ck('failed derivative leaves prior image untouched',()=>{up(720,440);images[2].onerror();assert.deepEqual(paints,[1536])});
const entries=new Map(),writes=[];
const spriteCtx=vm.createContext({initializing:false,loadSprite:n=>entries.get(n)||{ready:false},url:n=>n+'.webp',p:{current:'old',img:{setAttribute:(k,v)=>writes.push([k,v])}}});
vm.runInContext(extract(' function sprite(p,n){',' function cancelWarmup(){'),spriteCtx);
ck('unloaded async frame does not erase existing pose',()=>{vm.runInContext("sprite(p,'next')",spriteCtx);assert.equal(writes.length,0);assert.equal(spriteCtx.p.current,'old')});
ck('ready async frame switches pose exactly once',()=>{entries.set('next',{ready:true});vm.runInContext("sprite(p,'next');sprite(p,'next')",spriteCtx);assert.deepEqual(writes,[['href','next.webp']]);assert.equal(spriteCtx.p.current,'next')});
ck('initial pose can be visible immediately',()=>{spriteCtx.initializing=true;vm.runInContext("sprite(p,'initial')",spriteCtx);assert.deepEqual(writes.at(-1),['href','initial.webp'])});
console.log('Performance logic assertions:',tests);
