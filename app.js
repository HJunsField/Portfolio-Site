const pages={"portfolio": "<a class=\"skip\" href=\"#main\">본문으로</a><header class=\"atlasbar\"><a class=\"wordmark\" href=\"index.html\">HOJUN</a><nav aria-label=\"주 메뉴\"><a href=\"portfolio.html\" aria-current=\"page\">PORTFOLIO</a><a href=\"portfolio.html#about\">ABOUT</a></nav><button class=\"motion\" aria-pressed=\"true\">MOTION ON</button><div class=\"progress\"></div></header><div class=\"spread\"><aside class=\"side\"><a class=\"side-title\" href=\"portfolio.html\">ATLAS <i>/</i><br> PORTFOLIO</a><nav aria-label=\"프로젝트 목록\"><a href=\"portfolio.html\">01 &nbsp; OVERVIEW</a><a href=\"project.html?id=packet-tracer\">02 &nbsp; NETWORK</a><a href=\"project.html?id=windows-ad\">03 &nbsp; WINDOWS</a><a href=\"project.html?id=linux-web\">04 &nbsp; LINUX</a><a href=\"project.html?id=aws-infrastructure\">05 &nbsp; AWS</a><a href=\"portfolio.html#about\">06 &nbsp; ABOUT</a></nav><img class=\"side-art\" src=\"assets/atlas-atlas-sidebar.webp\" alt=\"\"></aside><main class=\"content\" id=\"main\"><section class=\"chapter\" id=\"projects\"><div class=\"sectionhead\"><div><h1 class=\"index-title\">PORTFOLIO</h1></div></div><div class=\"projectlist\" id=\"projectlist\"></div></section>\n<section class=\"chapter\" id=\"about\"><div class=\"sectionhead\"><div><p class=\"eyebrow\">IDENTITY / HOJUN</p><h2>About me.</h2></div></div><div class=\"profile-grid\"><div><h3>이호준</h3><p id=\"introcopy\"></p><a class=\"btn\" href=\"portfolio.html\">PROJECT INDEX</a></div></div></section><section class=\"chapter\" id=\"journey\"><div class=\"sectionhead\"><div><p class=\"eyebrow\">JOURNEY</p><h2>Learning<br>ledger.</h2></div></div><ul class=\"ledger\" id=\"timeline\"></ul></section><section class=\"chapter\" id=\"contact\"><div class=\"sectionhead\"><div><p class=\"eyebrow\">CONTACT</p><h2>Let's connect.</h2></div><p>공개 연락처와 이력서 링크는 제공 후 추가할 예정입니다.</p></div><a class=\"btn\" href=\"portfolio.html\">RETURN TO INDEX</a></section></main></div><footer class=\"pagefoot\"><span>HOJUN / ATLAS MONOGRAPH</span><a href=\"portfolio.html\">RETURN TO INDEX</a></footer>", "project": "<a class=\"skip\" href=\"#main\">본문으로</a><header class=\"atlasbar\"><a class=\"wordmark\" href=\"index.html\">HOJUN</a><nav aria-label=\"주 메뉴\"><a href=\"portfolio.html\" aria-current=\"page\">PORTFOLIO</a><a href=\"portfolio.html#about\">ABOUT</a></nav><button class=\"motion\" aria-pressed=\"true\">MOTION ON</button><div class=\"progress\"></div></header><div class=\"spread\"><aside class=\"side\"><a class=\"side-title\" href=\"portfolio.html\">ATLAS <i>/</i><br> PORTFOLIO</a><nav aria-label=\"프로젝트 목록\"><a href=\"portfolio.html\">01 &nbsp; OVERVIEW</a><a href=\"project.html?id=packet-tracer\">02 &nbsp; NETWORK</a><a href=\"project.html?id=windows-ad\">03 &nbsp; WINDOWS</a><a href=\"project.html?id=linux-web\">04 &nbsp; LINUX</a><a href=\"project.html?id=aws-infrastructure\">05 &nbsp; AWS</a><a href=\"portfolio.html#about\">06 &nbsp; ABOUT</a></nav><img class=\"side-art\" src=\"assets/atlas-atlas-sidebar.webp\" alt=\"\"></aside><main class=\"content\" id=\"main\"><div id=\"case\"></div></main></div><footer class=\"pagefoot\"><span>HOJUN / ATLAS MONOGRAPH</span><a href=\"portfolio.html\">RETURN TO INDEX</a></footer>", "index": "<a class=\"skip\" href=\"#main\">본문으로</a><header class=\"atlasbar\"><a class=\"wordmark\" href=\"index.html\">HOJUN</a><nav aria-label=\"주 메뉴\"><a href=\"portfolio.html\">PORTFOLIO</a><a href=\"portfolio.html#about\">ABOUT</a></nav><button class=\"motion\" aria-pressed=\"true\">MOTION ON</button></header><main id=\"main\" class=\"cover\"><div class=\"cover-copy cover-draft\"><div class=\"cover-name\"><p class=\"kicker\">INFRASTRUCTURE &amp; SECURITY</p><h1>UNSEEN<span>.</span></h1><p class=\"draft-sub\"><span>Engineering</span><span>the invisible.</span></p></div><div class=\"draft-index\"><span>01 / NETWORK</span><span>02 / SYSTEM</span><span>03 / LINUX</span><span>04 / CLOUD</span></div><a class=\"btn\" href=\"portfolio.html\">ENTER <span aria-hidden=\"true\">→</span></a></div><div class=\"cover-art\"><svg id=\"atlas-scene\" viewBox=\"0 0 1536 1024\" preserveAspectRatio=\"xMaxYMax slice\" role=\"img\" aria-label=\"산악 단면 인프라에서 기술자들이 대화하고, 커피를 마시고, 장비를 점검하며 통로를 이동하는 건축 콘셉트 삽화\"><image href=\"__ATLAS_HERO__\" width=\"1536\" height=\"1024\"/><g id=\"crew-layer\"></g></svg></div><span class=\"cover-caption caption\">UNSEEN / HOJUN</span></main><footer class=\"pagefoot\"><span>HOJUN · NETWORK / INFRASTRUCTURE / SECURITY</span><span>UNSEEN</span></footer>"};function initPage(){const profile = {
  name: '이호준',
  focus: '정보보안 · 네트워크 · 인프라 · 클라우드',
  introduction: 'Cisco Packet Tracer로 네트워크를 실습하고, Windows Server Active Directory 프로젝트를 진행했습니다. 두 실습을 바탕으로 정보보안·네트워크·인프라·클라우드 엔지니어 직무를 준비하고 있습니다.',
  github: '',
  links: [],
  skills: [
    { title: '네트워크', status: '실습 경험', tools: ['Cisco Packet Tracer', '네트워크 기초'] },
    { title: '서버·계정 관리', status: '실습 경험', tools: ['Windows Server', 'Active Directory'] },
    { title: '인프라·보안', status: '학습 분야', tools: ['Linux', 'Docker', 'AWS', '정보보안'] },
  ],
  certifications: [
    { name: '네트워크관리사 2급', status: '취득', state: 'complete' },
    { name: '리눅스마스터 2급', status: '취득', state: 'complete' },
    { name: 'CCNA', status: '준비 예정', state: 'planned' },
    { name: 'AWS 자격증', status: '준비 예정', state: 'planned' },
  ],
  outcomes: [
    'Cisco Packet Tracer 프로젝트 수행',
    'Windows Server Active Directory 프로젝트 수행',
  ],
};

const projects = [
  {
    id: 'packet-tracer',
    label: 'NETWORKING',
    title: 'Cisco Packet Tracer',
    description: 'Cisco Packet Tracer로 진행한 네트워크 실습 프로젝트입니다.',
    image: 'assets/project/network-v21.webp',
    alt: '네트워크 스위치의 건축 도면풍 삽화',
    tools: ['Cisco Packet Tracer', '네트워크 시뮬레이션'],
    status: 'performed',
    details: [
      { title: '실습 환경', text: 'Cisco Packet Tracer 네트워크 시뮬레이터를 사용했습니다.' },
      { title: '구성 기록', text: '실습 토폴로지와 장비별 설정을 추가할 예정입니다.' },
      { title: '검증 자료', text: '통신 확인 방법과 결과, Packet Tracer 파일을 추가할 예정입니다.' },
    ],
    links: [{ label: 'Cisco Packet Tracer 공식 자료', url: 'https://www.netacad.com/cisco-packet-tracer' }],
  },
  {
    id: 'windows-ad',
    label: 'SYSTEM ADMINISTRATION',
    title: 'Windows Server Active Directory',
    description: 'Windows Server 환경에서 진행한 Active Directory 실습 프로젝트입니다.',
    image: 'assets/project/windows-v21.webp',
    alt: '서버 랙의 건축 도면풍 삽화',
    tools: ['Windows Server', 'Active Directory'],
    status: 'performed',
    details: [
      { title: '실습 환경', text: 'Windows Server와 Active Directory를 사용한 실습입니다.' },
      { title: '구성 기록', text: '실습에서 구성한 서버 환경과 설정 내용을 추가할 예정입니다.' },
      { title: '검증 자료', text: '설정 적용을 확인한 절차와 화면을 추가할 예정입니다.' },
    ],
    links: [{ label: 'Microsoft Learn · Active Directory 개요', url: 'https://learn.microsoft.com/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview' }],
  },
  {
    id: 'linux-web',
    label: 'LINUX & CONTAINERS',
    title: 'Linux 웹서버 운영',
    description: '정적 사이트를 Linux 웹서버에서 운영하고 배포 과정을 기록할 수 있는 프로젝트 자리입니다.',
    image: 'assets/project/linux-v21.webp',
    alt: 'Linux 펭귄 콘셉트 삽화',
    tools: ['Linux', '웹서버', 'Docker'],
    status: 'planned',
    details: [
      { title: '학습 주제', text: 'Linux에서 정적 웹 콘텐츠를 제공하는 웹서버 운영입니다.' },
      { title: '구성 기록', text: '웹서버를 운영한 뒤 운영체제, 웹서버 설정과 배포 방식을 정리할 수 있습니다.' },
      { title: '검증 자료', text: '접속 확인, 서비스 상태, 로그 등 실제 운영 결과를 추가할 수 있습니다.' },
    ],
    links: [{ label: 'NGINX 공식 문서 · 입문 가이드', url: 'https://nginx.org/en/docs/beginners_guide.html' }],
  },
  {
    id: 'aws-infrastructure',
    label: 'CLOUD INFRASTRUCTURE',
    title: 'AWS 인프라 구성',
    description: '클라우드에 사이트를 배포한 뒤 서비스 구성과 접속 경로를 정리할 프로젝트 자리입니다.',
    image: 'assets/project/aws-v21.webp',
    alt: '구름의 건축 도면풍 삽화',
    tools: ['AWS', '네트워크', 'DNS · HTTPS'],
    status: 'planned',
    details: [
      { title: '학습 주제', text: '클라우드에서 서비스를 운영하고 네트워크 구성과 접근 경로를 설명하는 연습입니다.' },
      { title: '구성 기록', text: '실제로 사용한 AWS 서비스와 구성도를 구축 이후 추가할 수 있습니다.' },
      { title: '검증 자료', text: '접속 결과와 적용한 보안·네트워크 설정을 실제 구성에 맞게 기록할 수 있습니다.' },
    ],
    links: [{ label: 'AWS 공식 문서 · 시작하기', url: 'https://docs.aws.amazon.com/' }],
  },
];
projects.find(p=>p.id==='windows-ad').caseStudy={
'Objective':'Windows Server 기반 기업 내부망에서 인증, 이름 해석, IP 임대, 웹서비스의 가용성과 정책 관리를 실습했습니다.',
'Environment':'VMware / Windows Server 2022 / example.test / DC-01, DC-02, SRV-01, SRV-02, RRAS-01, CLIENT-01.',
'Architecture':'DC·DNS 이중화, DHCP 이중화, IIS NLB, RRAS 원격접속, AD CS 기반 인증서 배포를 구성했습니다.',
'Implementation':'부서별 OU와 그룹, GPO, LAPS, IIS HTTPS, DHCP Failover 및 NLB를 구성했습니다.',
'Security Considerations':'암호 정책, 관리자 로그온 제한, 중앙 정책, SMB1 비활성화 등을 적용하고 PingCastle과 KISA 점검 스크립트를 활용했습니다.',
'Troubleshooting':'DC-02 재구축 중 SYSVOL 초기 동기화 문제를 확인하고 강등 및 재설치 후 복제 상태를 점검했습니다.',
'Validation':'DC 가용성, DHCP 이중화 및 IIS NLB 구성의 동작을 점검했습니다. 전환 시간과 모든 서비스의 장애 복구를 측정한 것은 아니며, 상세 검증 증빙은 추가 예정입니다.',
'Results':'주요 인프라 이중화 구성과 HTTPS 접근을 점검했습니다. 상세 검증 증빙은 별도 추가 예정입니다.',
'Lessons Learned':'정책 적용 범위, 복제 상태와 장애 전환을 함께 점검하는 것이 중요합니다.'
};

(()=>{'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let motion=!matchMedia('(prefers-reduced-motion:reduce)').matches;try{if(sessionStorage.getItem('atlas-motion')==='off')motion=false}catch{}
function setMotion(){document.body.classList.toggle('motion-off',!motion);$$('.motion').forEach(b=>{b.textContent=motion?'MOTION ON':'MOTION OFF';b.setAttribute('aria-pressed',motion)})}setMotion();$('.motion')?.addEventListener('click',()=>{motion=!motion;try{sessionStorage.setItem('atlas-motion',motion?'on':'off')}catch{}setMotion()});
const filename=location.pathname.split('/').pop();const id=window.ATLAS_PROJECT;$$('.side nav a').forEach(a=>{const match=id?a.getAttribute('href')==='project.html?id='+id:a.getAttribute('href')==='portfolio.html';if(match){a.classList.add('current');a.setAttribute('aria-current','page')}});
function nodes(root,output,items){const area=$(root);if(!area)return;items.forEach(([name,status,detail,link],i)=>{const b=document.createElement('button');b.textContent=name;b.onclick=()=>{area.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));$(output).innerHTML='<span class="eyebrow">'+esc(status)+'</span><h3>'+esc(name)+'</h3><p>'+esc(detail)+'</p>'+(link?'<a href="project.html?id='+esc(link)+'">RELATED PROJECT</a>':'')};area.append(b);if(i===0)b.click()})}
if($('#projectlist')){
$('#projectlist').innerHTML=projects.map((p,i)=>'<a class="project" href="project.html?id='+esc(p.id)+'"><span class="mono">0'+(i+1)+'</span><div class="project-image"><img src="'+esc(p.image)+'" alt="'+esc(p.alt)+'"></div><span class="eyebrow">'+esc(p.label)+'</span><h3>'+esc(({ 'packet-tracer':'Network','windows-ad':'Windows','linux-web':'Linux','aws-infrastructure':'AWS'})[p.id]||p.title)+'</h3><span class="status '+esc(p.status)+'">'+(p.status==='performed'?'수행 실습 / LAB':'구축 예정 / PLANNED')+'</span><p>'+esc(p.description)+'</p></a>').join('');
$('#introcopy').textContent=profile.introduction;$('#timeline').innerHTML=profile.certifications.map(c=>'<li><strong>'+esc(c.name)+'</strong><span class="status">'+esc(c.status)+'</span></li>').join('');

}
if($('#case')){const p=projects.find(x=>x.id===id);if(!p){$('#case').innerHTML='<section class="chapter"><h1>프로젝트를 찾을 수 없습니다.</h1><a href="portfolio.html">목록으로</a></section>'}else{document.title=({'packet-tracer':'Network','windows-ad':'Windows','linux-web':'Linux','aws-infrastructure':'AWS'}[p.id]||p.title)+' — HOJUN';const headings=['Overview','Architecture','Implementation','Troubleshooting','Validation','Documentation'];const groups=[['Project Overview','Objective'],['Environment','Architecture'],['Implementation','Security Considerations'],['Troubleshooting'],['Validation','Results'],['Documentation','Lessons Learned']];const data=p.caseStudy||{};const base={'Project Overview':p.description,'Environment':p.details[0]?.text,'Implementation':p.details[1]?.text,'Validation':p.details[2]?.text};const ad=p.id==='windows-ad';$('#case').innerHTML='<header class="casehead"><div><h1>'+esc(({ 'packet-tracer':'Network','windows-ad':'Windows','linux-web':'Linux','aws-infrastructure':'AWS'})[p.id]||p.title)+'</h1><span class="status '+esc(p.status)+'">'+(p.status==='performed'?'수행 실습 / LAB':'구축 예정 / PLANNED')+'</span><p>'+esc(p.description)+'</p><p class="mono">'+esc(p.tools.join(' / '))+'</p></div><figure><img src="'+esc(p.image)+'" alt="'+esc(ad?'서버 랙 콘셉트 삽화':p.alt)+'"></figure></header>'+'<div class="casegrid"><nav class="toc" aria-label="사례 연구 메뉴">'+headings.map((h,i)=>'<button type="button" class="case-tab" data-tab="'+i+'" aria-controls="section'+i+'" aria-pressed="'+(i===0)+'"><span>'+String(i+1).padStart(2,'0')+'</span>'+h+'</button>').join('')+'</nav><div class="case-panels">'+headings.map((h,i)=>'<section class="record" id="section'+i+'" '+(i?'hidden':'')+'><h2>'+h+'</h2>'+(i===1&&ad?'<section class="ad-map"><p class="eyebrow">ARCHITECTURE / LAB TOPOLOGY</p><div class="ad-domain">example.test</div><div class="ad-branches"><div><strong>DC-01 / DC-02</strong><p>AD DS · DNS / 도메인 컨트롤러 이중화</p></div><div><strong>SRV-01 / SRV-02</strong><p>DHCP Failover · IIS / NLB</p></div></div><div class="ad-client">CLIENT-01 · Domain client</div><p class="caption">실습 구성 개요 / 확인된 서버 역할 기반</p></section>':'')+groups[i].map(k=>{const value=data[k]||base[k];return value?'<div class="case-entry"><h3>'+esc(k)+'</h3><p>'+esc(value)+'</p></div>':''}).join('')+(!groups[i].some(k=>data[k]||base[k])&&i!==5?'<p class="pending-note">자료 추가 예정</p>':'')+(i===5?p.links.map(l=>'<p><a href="'+esc(l.url)+'">'+esc(l.label)+'</a></p>').join('')+'<p class="caption">프로젝트 문서 및 실제 증빙 자료는 추후 추가 예정입니다.</p>':'')+'</section>').join('')+'</div></div>';const tabs=$$('.case-tab');function selectTab(i){tabs.forEach((b,j)=>{b.setAttribute('aria-pressed',String(j===i));b.classList.toggle('active',j===i);$('#section'+j).hidden=j!==i});}tabs.forEach((b,i)=>b.addEventListener('click',()=>selectTab(i)));selectTab(0);}}
const progress=$('.progress');function update(){if(progress){const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?100*scrollY/max:0)+'%'}}window.onscroll=update;update();
// Static cover and normal links; independent crew animation lives in crew.js.
})();
}
window.ATLAS_ASSETS={"rail-shuttle-perspective":"assets/crew/rail-shuttle-perspective.webp","walk2": "assets/crew/walk2.webp", "descend3": "assets/crew/descend3.webp", "alt-walk1": "assets/crew/alt-walk1.webp", "idle2": "assets/crew/idle2.webp", "walk5": "assets/crew/walk5.webp", "idle3": "assets/crew/idle3.webp", "climb2": "assets/crew/climb2.webp", "descend0": "assets/crew/descend0.webp", "alt-walk3": "assets/crew/alt-walk3.webp", "idle6": "assets/crew/idle6.webp", "rack0": "assets/crew/rack0.webp", "idle1": "assets/crew/idle1.webp", "descend2": "assets/crew/descend2.webp", "inspect": "assets/crew/inspect.webp", "talk-a": "assets/crew/talk-a.webp", "coffee": "assets/crew/coffee.webp", "alt-walk0": "assets/crew/alt-walk0.webp", "descend4": "assets/crew/descend4.webp", "car-in": "assets/crew/car-in.webp", "descend5": "assets/crew/descend5.webp", "idle5": "assets/crew/idle5.webp", "walk4": "assets/crew/walk4.webp", "climb3": "assets/crew/climb3.webp", "stride": "assets/crew/stride.webp", "tech-new": "assets/crew/tech-new.webp", "climb1": "assets/crew/climb1.webp", "tech-walk1": "assets/crew/tech-walk1.webp", "alt-walk2": "assets/crew/alt-walk2.webp", "car-out": "assets/crew/car-out.webp", "idle0": "assets/crew/idle0.webp", "walk6": "assets/crew/walk6.webp", "rack2": "assets/crew/rack2.webp", "rack1": "assets/crew/rack1.webp", "stairs-down": "assets/crew/stairs-down.webp", "tech-walk0": "assets/crew/tech-walk0.webp", "descend6": "assets/crew/descend6.webp", "clipboard": "assets/crew/clipboard.webp", "man-new": "assets/crew/man-new.webp", "woman-new": "assets/crew/woman-new.webp", "walk3": "assets/crew/walk3.webp", "talk-b": "assets/crew/talk-b.webp", "climb0": "assets/crew/climb0.webp", "phone": "assets/crew/phone.webp", "tech-walk2": "assets/crew/tech-walk2.webp", "rack3": "assets/crew/rack3.webp", "stairs-up": "assets/crew/stairs-up.webp", "tech-walk3": "assets/crew/tech-walk3.webp", "walk7": "assets/crew/walk7.webp", "idle7": "assets/crew/idle7.webp", "descend1": "assets/crew/descend1.webp", "check": "assets/crew/check.webp", "idle4": "assets/crew/idle4.webp", "descend7": "assets/crew/descend7.webp", "walk0": "assets/crew/walk0.webp", "walk1": "assets/crew/walk1.webp"};// Responsive image variants preserve the same source artwork and viewBox geometry.
// The portable build embeds originals; it never fetches the modular-only variants.
const heroOriginal={width:1536,href:'assets/atlas-hero.webp'};
const heroVariants=[
 {width:768,href:'assets/responsive/atlas-hero-768.webp'},
 {width:1152,href:'assets/responsive/atlas-hero-1152.webp'}
];
const railVariants=[
 {width:440,href:'assets/responsive/rail-shuttle-440.webp'},
 {width:720,href:'assets/responsive/rail-shuttle-720.webp'}
];
const pixelRatio=()=>Math.max(1,window.devicePixelRatio||1);
const smallCover=()=>matchMedia('(max-width:760px)').matches;
function chooseImage(original,variants,required){
 if(original.href.startsWith('data:'))return original;
 return variants.find(v=>v.width>=required)||original;
}
function initialHero(){
 // Use the more demanding dimension when desktop SVG is cropped. Actual
 // element size is checked again on resize; high-DPR keeps the original.
 const width=smallCover()?innerWidth:Math.max(innerWidth*.70,Math.max(0,innerHeight-90)*1.5);
 return chooseImage(heroOriginal,heroVariants,Math.ceil(width*pixelRatio()*1.08));
}
function startCrew(initialHeroAsset){(()=>{'use strict';
const scene=document.querySelector('#atlas-scene'),layer=document.querySelector('#crew-layer');if(!scene||!layer)return;
const NS='http://www.w3.org/2000/svg',asset=window.ATLAS_ASSETS||{};
const url=n=>asset[n]||'assets/crew/'+n+'.webp';
 const railOriginal={width:1100,href:url('rail-shuttle-perspective')};
 function sceneScale(){
   const box=scene.getBoundingClientRect();
   const x=box.width/1536,y=box.height/1024;
   return Math.max(0,smallCover()?Math.min(x,y):Math.max(x,y));
 }
 function railForScene(){
   return chooseImage(railOriginal,railVariants,Math.ceil(sceneScale()*174*pixelRatio()*1.25));
 }
 function heroForScene(){
   return chooseImage(heroOriginal,heroVariants,Math.ceil(sceneScale()*1536*pixelRatio()*1.08));
 }
 const writeAttr=(node,name,value)=>{if(node.getAttribute(name)!==value)node.setAttribute(name,value)};

const make=(n,a)=>{const e=document.createElementNS(NS,n);for(const [k,v] of Object.entries(a))e.setAttribute(k,v);return e};
const walk=Array.from({length:8},(_,i)=>'walk'+i);
const crewTints=[
 'sepia(.18) saturate(1.04) contrast(1.16)',
 'sepia(.26) saturate(1.35) hue-rotate(148deg) contrast(1.14)',
 'sepia(.28) saturate(1.18) hue-rotate(20deg) contrast(1.12)',
 'sepia(.22) saturate(1.24) hue-rotate(166deg) contrast(1.13)',
 'sepia(.16) saturate(1.05) contrast(1.13)'
];
let crewCount=0;
function person(name,h,path,opts={}){
 h=Math.round(h*1.50);
 const root=make('g',{'class':'crew-person','aria-hidden':'true'}),shadow=make('ellipse',{'class':'crew-shadow',rx:h*.18,ry:h*.045}),body=make('g',{}),img=make('image',{'class':'crew-sprite',x:-h,y:-h,width:h*2,height:h,preserveAspectRatio:'xMidYMax meet'});
 img.style.filter=crewTints[crewCount++%crewTints.length];
 body.append(img);root.append(shadow,body);layer.append(root);
 return {name,h,path,root,body,img,idx:0,u:0,dir:1,face:opts.face||1,phase:opts.phase||0,delay:opts.delay||0,speed:opts.speed||15,travel:0,kind:opts.kind||'idle',cycle:opts.cycle||walk,current:null,lastRoot:'',lastBody:'',style:opts.style||1,action:'stand',idleTime:0,pair:opts.pair||null};
}
// Every route is traced on the visible walkable floor, away from equipment footprints.
// Third coordinate is local perspective scale; fourth is optional pause duration.
const crew=[
 // Permanent operators already stationed at their respective equipment.
 person('rack0',38,[[1080,491,1]],{kind:'check',face:-1}),
 person('rack0',35,[[1200,624,1]],{kind:'check',face:-1}),
 person('rack0',39,[[1202,801,1]],{kind:'check',face:-1}),
 // Level 1: top equipment row; stop outside the cabinet fronts.
 person('walk0',34,[[948,343,.98,4,'read'],[984,333,1],[1002,321,1],[1023,316,1,10,'rack',-1],[1047,311,1],[1064,301,.98,8,'read']],{kind:'walk',speed:15,phase:1}),
 // Level 2: approach, meet in the aisle, then move together to the rack.
 person('walk0',39,[[1109,483,1,6,'rack',-1],[1130,479,.99,7,'talk'],[1154,471,.99,10,'rack',-1]],{kind:'walk',speed:17,phase:3,pair:'rack'}),
 person('walk0',38,[[1222,448,.95,6,'rack',-1],[1158,472,.98,7,'talk'],[1179,464,.98,10,'rack',-1]],{kind:'walk',speed:22.3,phase:4,pair:'rack',face:-1,style:.93}),
 // Level 3: follow the accessible front aisle to two different server rows.
 person('walk0',36,[[1009,623,1,5,'read'],[1040,633,1],[1070,638,1],[1100,641,1],[1120,647,1,10,'rack',-1]],{kind:'walk',speed:15,phase:5,cycle:walk}),
 person('walk0',37,[[1190,632,1,8,'read'],[1170,636,1],[1150,639,1,10,'rack',-1]],{kind:'walk',speed:13,phase:6,face:-1}),
 // Level 4: walk around the column base, then inspect the utility cabinets.
 person('walk0',39,[[1013,809,1.03,6,'read'],[1058,821,1.05,5,'phone'],[1099,813,1.02],[1170,814,1],[1240,786,1,10,'rack',-1]],{kind:'walk',speed:14,phase:2,cycle:walk})

];
// The bridge's near guardrail is composited above the train. Its original
// ink lines remain in front of the wheels; the moving sprite stays on the deck.
const defs=make('defs',{}), railClip=make('clipPath',{id:'rail-portal-clip',clipPathUnits:'userSpaceOnUse'});
railClip.append(make('path',{d:'M -270 0 H 579 V 1024 H -270 Z'}));defs.append(railClip);
const railFade=make('linearGradient',{id:'rail-tunnel-fade',gradientUnits:'userSpaceOnUse',x1:510,y1:0,x2:579,y2:0});
railFade.append(make('stop',{offset:'0%', 'stop-color':'white'}),make('stop',{offset:'45%','stop-color':'white','stop-opacity':'.78'}),make('stop',{offset:'100%','stop-color':'black'}));defs.append(railFade);
const railMask=make('mask',{id:'rail-tunnel-mask',maskUnits:'userSpaceOnUse',x:-270,y:0,width:850,height:1024});
railMask.append(make('rect',{x:-270,y:0,width:850,height:1024,fill:'url(#rail-tunnel-fade)'}));defs.append(railMask);
const guardClip=make('clipPath',{id:'bridge-foreground-clip',clipPathUnits:'userSpaceOnUse'});
guardClip.append(make('path',{d:'M 0 949 L 50 937 L 100 925 L 200 902 L 300 879 L 400 856 L 500 833 L 579 815 L 579 848 L 0 982 Z'}));defs.append(guardClip);scene.insertBefore(defs,layer);
const railLayer=make('g',{'clip-path':'url(#rail-portal-clip)',mask:'url(#rail-tunnel-mask)','aria-hidden':'true','pointer-events':'none'});
const track=make('g',{'aria-hidden':'true','pointer-events':'none',opacity:'.72'});
for(const y of [941,949]){
 track.append(make('path',{d:'M 0 '+y+' L 579 '+(y-.232*579),fill:'none',stroke:'#3f3b33','stroke-width':'.85'}));
}
railLayer.append(track);
const shuttle=make('g',{});railLayer.append(shuttle);scene.insertBefore(railLayer,layer);
const trainShadow=make('ellipse',{cx:87,cy:-1,rx:83,ry:2.8,fill:'#302e28',opacity:'.35',transform:'skewY(-13.06)'});shuttle.append(trainShadow);
let activeRail=railForScene(),activeHeroAsset=initialHeroAsset;
const trainSprite=make('image',{href:activeRail.href,x:0,y:-66.1,width:174,height:62.74,preserveAspectRatio:'none',transform:'skewY(-4.0)'});
trainSprite.style.filter='sepia(.08) saturate(.85) contrast(1.01) brightness(.97)';
shuttle.append(trainSprite);
// Reuse the existing illustration, not a synthetic rail, for foreground occlusion.
const baseArt=scene.querySelector(':scope > image');let foreground=null;
if(baseArt){foreground=baseArt.cloneNode(false);foreground.setAttribute('clip-path','url(#bridge-foreground-clip)');foreground.setAttribute('aria-hidden','true');foreground.setAttribute('pointer-events','none');scene.insertBefore(foreground,layer);}
function paintHero(chosen){
 activeHeroAsset=chosen;
 if(baseArt)writeAttr(baseArt,'href',chosen.href);
 if(foreground)writeAttr(foreground,'href',chosen.href);
}
function paintRail(chosen){activeRail=chosen;writeAttr(trainSprite,'href',chosen.href)}
baseArt?.addEventListener('error',()=>{if(activeHeroAsset.href!==heroOriginal.href)paintHero(heroOriginal)});
trainSprite.addEventListener('error',()=>{if(activeRail.href!==railOriginal.href)paintRail(railOriginal)});
// Upgrade only when resolution grows; do not re-download lower resolutions
// on orientation/resize. Keep the displayed image until the upgrade loads.
 const pendingUpgrades=new Map();
 function upgrade(kind,chosen,current,paint){
   if(chosen.width<=current.width||pendingUpgrades.get(kind)?.width>=chosen.width)return;
   const image=new Image();pendingUpgrades.set(kind,chosen);
   image.onload=()=>{
     if(pendingUpgrades.get(kind)!==chosen||!scene.isConnected)return;
     pendingUpgrades.delete(kind);paint(chosen);
   };
   image.onerror=()=>{if(pendingUpgrades.get(kind)===chosen)pendingUpgrades.delete(kind)};
   image.src=chosen.href;
 }
 function upgradeResolution(){
   if(document.hidden||!scene.isConnected)return;
   upgrade('hero',heroForScene(),activeHeroAsset,paintHero);
   upgrade('rail',railForScene(),activeRail,paintRail);
 }
 let lastTrainTransform='';

function renderTrain(t){
 const cycle=(t+17.3)%49;
 const start=-250,end=615,inTime=(end-start)/35,outTime=(end-start)/45;
 let x;
 if(cycle<inTime)x=start+cycle*35;
 else if(cycle<inTime+3.5)x=end;
 else x=Math.max(start,end-(cycle-inTime-3.5)*45);
 // Image-space perspective: bridge deck ascends from left to tunnel.
 const y=951-.232*x;
 const transform='translate('+x.toFixed(2)+' '+y.toFixed(2)+')';
 if(lastTrainTransform!==transform){shuttle.setAttribute('transform',transform);lastTrainTransform=transform;}
}

const poses={stand:['idle0'],talk:['idle1','idle2'],phone:['idle3','idle4'],read:['idle5'],inspect:['idle6','idle7'],rack:['rack0','rack1','rack2','rack3']};
// Request only visible initial poses, then warm movement frames after paint.
 // Idle/action frames are loaded on demand; retain the current sprite until
 // a new frame is ready. Never change route, phase, duration or movement speed.
 const spriteLoads=new Map();let initializing=true,warmupDone=false,warmupId=null,warmupKind='';
 function loadSprite(n){
   if(spriteLoads.has(n))return spriteLoads.get(n);
   const image=new Image(),entry={image,ready:false};spriteLoads.set(n,entry);
   image.decoding='async';image.onload=()=>{entry.ready=true};
   image.onerror=()=>{entry.failed=true};
   image.src=url(n);return entry;
 }
 function sprite(p,n){
   if(p.current===n)return;
   const entry=loadSprite(n);
   if(!initializing&&p.current&&!entry.ready)return;
   p.img.setAttribute('href',url(n));p.current=n;
 }
 function cancelWarmup(){
   if(warmupId===null)return;
   if(warmupKind==='idle')cancelIdleCallback(warmupId);else clearTimeout(warmupId);
   warmupId=null;
 }
 function scheduleWarmup(){
   if(warmupDone||warmupId!==null||!active())return;
   const run=()=>{
     warmupId=null;if(!active())return;warmupDone=true;
     for(const n of new Set([...walk,...poses.rack]))loadSprite(n);
   };
   if(typeof requestIdleCallback==='function'&&typeof cancelIdleCallback==='function'){
     warmupKind='idle';warmupId=requestIdleCallback(run,{timeout:500});
   }else{warmupKind='timer';warmupId=setTimeout(run,150)}
 }

function render(p,t,moving){
 const a=p.path[p.idx],b=p.path[p.idx+p.dir]||a,k=p.u;
 const x=a[0]+(b[0]-a[0])*k,y=a[1]+(b[1]-a[1])*k,s=a[2]+(b[2]-a[2])*k;
 let bob=0,tilt=0;
 if(moving){const f=Math.floor(t*9+p.phase)%walk.length;sprite(p,walk[f]);bob=Math.sin(t*18+p.phase)*.65}
 else if(p.path.length>1){const stop=k===0?a:k===1?b:null;const working=p.action==='rack'&&stop?.[4]==='rack';if(working)p.face=stop[5];const seq=poses[p.action==='rack'&&!working?'stand':p.action]||poses.stand;if(!initializing&&active())for(const n of seq)loadSprite(n);sprite(p,seq[Math.floor(p.idleTime*.8+p.phase)%seq.length]);tilt=Math.sin(p.idleTime*1.4+p.phase)*.65}
 else if(p.name==='rack0'){sprite(p,poses.rack[Math.floor(t*.8+p.phase)%4]);} else if(p.kind==='idle'||p.kind==='talk'||p.kind==='check'||p.kind==='phone'||p.kind==='coffee'){tilt=Math.sin(t*.9+p.phase)*(p.kind==='talk'?1.5:0.7)}
 // Pausing deliberately retains the same character and outfit; never swaps to a clipboard person.
 const rootTransform=`translate(${x} ${y}) scale(${s})`;
 const bodyTransform=`translate(0 ${bob}) scale(${p.face*p.style} 1) rotate(${tilt})`;
 if(rootTransform!==p.lastRoot){p.root.setAttribute('transform',rootTransform);p.lastRoot=rootTransform;}
 if(bodyTransform!==p.lastBody){p.body.setAttribute('transform',bodyTransform);p.lastBody=bodyTransform;}
}
function pairAdvance(p,t){
 const local=(t+5.3)%40,start=p.path[0],meet=p.path[1],rack=p.path[2],heading=start[0]<meet[0]?1:-1;
 let seg=0,u=0,moving=false;
 if(local<5){p.action='rack';p.face=start[5]}
 else if(local<9){u=(local-5)/4;moving=true;p.face=heading}
 else if(local<14){u=1;p.action='talk';p.face=heading}
 else if(local<17){seg=1;u=(local-14)/3;moving=true;p.face=1}
 else if(local<29){seg=1;u=1;p.action=p.phase===3?'rack':'read';p.face=rack[5]}
 else if(local<32){seg=1;u=1-(local-29)/3;moving=true;p.face=-1}
 else if(local<37){u=1-(local-32)/5;moving=true;p.face=-heading}
 else {p.action='rack';p.face=start[5]}
 p.idx=seg;p.dir=1;p.u=u;p.idleTime=local;render(p,t,moving);
}
function advance(p,dt,t){
 if(p.pair){pairAdvance(p,t);return}
 if(p.path.length===1){render(p,t,false);return}
 if(p.delay>0){p.delay-=dt;p.idleTime+=dt;render(p,t,false);return}
 const a=p.path[p.idx],b=p.path[p.idx+p.dir];
 if(!b){p.dir*=-1;p.action='stand';render(p,t,false);return}
 const d=Math.hypot(b[0]-a[0],b[1]-a[1]);p.face=b[0]<a[0]?-1:1;
 const distance=Math.min(d*(1-p.u),dt*p.speed);p.travel+=distance;p.u+=distance/d;
 if(p.u>=1){p.idx+=p.dir;p.u=0;p.delay=b[3]||0;p.action=b[4]||'stand';if(b[5])p.face=b[5];p.idleTime=0}
 render(p,t,p.delay<=0);
}
const reduced=matchMedia('(prefers-reduced-motion:reduce)');let raf=0,last=0,time=0;
const active=()=>scene.isConnected&&!document.hidden&&!document.body.classList.contains('motion-off')&&!reduced.matches;
function loop(now){raf=0;if(!active())return;const dt=last?Math.min(.05,(now-last)/1000):0;last=now;time+=dt;for(const p of crew)advance(p,dt,time);renderTrain(time);raf=requestAnimationFrame(loop)}
function sync(){
 writeAttr(scene,'preserveAspectRatio',smallCover()?'xMidYMid meet':'xMaxYMax slice');
 upgradeResolution();
 if(active()){
   if(!raf){last=0;raf=requestAnimationFrame(loop)}
   scheduleWarmup();
 }else{
   if(raf){cancelAnimationFrame(raf);raf=0;last=0}
   cancelWarmup();
 }
}
for(const p of crew){if(p.path.length>1){p.action=p.path[0][4]||'read';p.delay=0;if(p.path[0][5])p.face=p.path[0][5]}render(p,0,p.path.length>1);if(!p.current)sprite(p,p.name)}
initializing=false;renderTrain(0);
document.addEventListener('visibilitychange',sync);window.addEventListener('resize',sync,{passive:true});reduced.addEventListener('change',sync);new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});sync();
})();
}

const keys=['packet-tracer','windows-ad','linux-web','aws-infrastructure'],names=['Network','Windows','Linux','AWS'];
let observer=null,busy=false;
function getRoute(){const r=location.hash.slice(1).split('/');return {page:r[0]==='index'?'index':r[0]==='project'&&keys.includes(r[1])?'project':'portfolio',id:r[1],section:r[0]==='portfolio'?r[1]:null}}
function mount(shared){observer?.disconnect();const r=getRoute();window.ATLAS_PROJECT=r.page==='project'?r.id:null;const hero=r.page==='index'?initialHero():null;document.body.innerHTML=hero?pages.index.replace('__ATLAS_HERO__',hero.href):pages[r.page];initPage();if(r.page==='index'){startCrew(hero);return;}const bar=document.querySelector('.atlasbar');const note=document.createElement('span');note.className='ux-preview';note.textContent='UX PREVIEW';bar.append(note);
if(r.page==='portfolio'){document.title='HOJUN — Portfolio Atlas Monograph';document.querySelectorAll('.project').forEach((a,i)=>{a.dataset.project=keys[i];if(shared===keys[i])a.querySelector('img').style.viewTransitionName='project-art'});}
else{const i=keys.indexOf(r.id),c=document.querySelector('#case');const top=document.createElement('div');top.className='case-top';top.innerHTML='<a href="portfolio.html">← PROJECT INDEX</a><span class="case-index">PROJECT '+String(i+1).padStart(2,'0')+' / 04</span>';c.prepend(top);const art=c.querySelector('.casehead img');if(shared===r.id)art.style.viewTransitionName='project-art';c.querySelectorAll('.record').forEach(e=>{if(e.textContent.includes('추가할 항목입니다.')){const n=document.createElement('span');n.className='pending-note';n.textContent='자료 추가 예정 / RESERVED';e.append(n)}});const footer=document.createElement('nav');footer.className='case-footer';footer.setAttribute('aria-label','이전 및 다음 프로젝트');footer.innerHTML=(i>0?'<a href="project.html?id='+keys[i-1]+'">← PREVIOUS<strong>'+names[i-1]+'</strong></a>':'<a href="portfolio.html">← BACK<strong>Project index</strong></a>')+(i<3?'<a href="project.html?id='+keys[i+1]+'">NEXT →<strong>'+names[i+1]+'</strong></a>':'<a href="portfolio.html">INDEX →<strong>All projects</strong></a>');c.append(footer);}
if(r.page==='portfolio'){
 const section=['about','journey','contact'].includes(r.section)?'about':'projects';
 const visible={projects:['projects'],about:['about','journey','contact']}[section];
 const main=document.querySelector('main.content');main.dataset.area=section;
 main.querySelectorAll(':scope > .chapter').forEach(e=>e.hidden=!visible.includes(e.id));
 const target=section==='projects'?'portfolio.html':'portfolio.html#'+section;
 document.querySelectorAll('.atlasbar nav a,.side nav a').forEach(a=>{const active=a.getAttribute('href')===target;a.classList.toggle('current',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 document.title='HOJUN — '+({projects:'Portfolio',about:'About'}[section]);
}}
function clearNames(){document.querySelectorAll('img').forEach(i=>i.style.viewTransitionName='')}
async function navigate(hash,write=true,fromCard=false){if(busy)return;busy=true;const old=getRoute();const dest=hash.split('/');if(old.page==='index'||dest[0]==='index'){location.hash=hash;location.reload();return}const id=old.page==='portfolio'&&dest[0]==='project'?dest[1]:old.page==='project'&&dest[0]==='portfolio'?old.id:null;const enabled=!document.body.classList.contains('motion-off')&&!matchMedia('(prefers-reduced-motion: reduce)').matches;clearNames();if(id){const image=old.page==='project'?document.querySelector('.casehead img'):document.querySelector('[data-project="'+id+'"] img');if(image)image.style.viewTransitionName='project-art'}const render=()=>{if(write)history.pushState(null,'','#'+hash);mount(id);scrollTo(0,0);};try{if(enabled&&fromCard&&old.page==="portfolio"&&dest[0]==="project"&&document.startViewTransition){const t=document.startViewTransition(render);await t.finished.catch(()=>{});}else render();}finally{clearNames();busy=false;}}
document.addEventListener('click',e=>{const a=e.target.closest('a[href]');if(!a||e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;const h=a.getAttribute('href');const m=h.match(/^(index|portfolio|project)\.html(?:\?id=([^#]+))?(?:#(.*))?$/);if(m){e.preventDefault();navigate(m[1]+(m[2]?'/'+m[2]:m[3]?'/'+m[3]:''),true,!!a.closest('.project'));}else if(h.startsWith('#')&&h.length>1){const target=document.getElementById(h.slice(1));if(target){e.preventDefault();target.scrollIntoView({behavior:document.body.classList.contains('motion-off')?'auto':'smooth'});}}});
addEventListener('popstate',()=>{if(getRoute().page==='index'||document.querySelector('.cover')){location.reload();return}mount(null);scrollTo(0,0)});if(!location.hash)history.replaceState(null,'',location.pathname.endsWith('project.html')?'#project/'+(new URLSearchParams(location.search).get('id')||'packet-tracer'):location.pathname.endsWith('portfolio.html')?'#portfolio':'#index');mount(null);
