// 画面の操作まわり：表示パネル、名前の表示切り替え、地図の操作ボタン、2本指のひねり、マウスを乗せたときの表示、タップしたときのポップアップ、検索
const $=id=>document.getElementById(id);
const isNarrow=()=>window.matchMedia('(max-width:999px)').matches;
PRI.ctry=2;

// ---------- 表示パネル（塗り分け・重ねる） ----------
function updateLayerBar(){const b=document.querySelector(`[data-mode="${mode}"]`);$('lb-mode').textContent=b?b.textContent:'';
  const on=[...document.querySelectorAll('[data-ov]')].filter(x=>OV[x.dataset.ov]&&!x.hidden).map(x=>x.textContent);$('lb-ov').textContent=on.length?'＋'+on.join('・'):''}
function setLayerOpen(o){$('controls').classList.toggle('open',o);$('layerbar').setAttribute('aria-expanded',o)}
$('layerbar').onclick=()=>setLayerOpen(!$('controls').classList.contains('open'));
// 狭い画面では、塗り分けを選んだらパネルを閉じて地図を広く見せる
document.querySelectorAll('[data-mode]').forEach(b=>b.addEventListener('click',()=>{if(isNarrow())setTimeout(()=>setLayerOpen(false),150)}));

// ---------- 名前の表示 ----------
function syncLabels(){document.querySelectorAll('[data-lbl]').forEach(c=>{c.checked=!!LBL[c.dataset.lbl];c.disabled=mapOnly});
  const m=$('maponly');m.setAttribute('aria-pressed',mapOnly);m.textContent=mapOnly?'名前を戻す':'地図だけ';
  $('lbl-btn').disabled=mapOnly;$('stage').classList.toggle('maponly',mapOnly)}
document.querySelectorAll('[data-lbl]').forEach(c=>c.onchange=()=>{LBL[c.dataset.lbl]=c.checked;if(c.dataset.lbl==='mtn'||c.dataset.lbl==='country')buildOverlays();syncLabels()});
function setMenu(o){$('lblmenu').hidden=!o;$('lbl-btn').setAttribute('aria-expanded',o)}
$('lbl-btn').onclick=e=>{e.stopPropagation();setMenu($('lblmenu').hidden)};
document.addEventListener('click',e=>{if(!$('lblmenu').hidden&&!e.target.closest('.lblwrap'))setMenu(false)});
$('maponly').onclick=()=>{mapOnly=!mapOnly;setMenu(false);if(mapOnly)hidePopup();syncLabels()};
$('dim-toggle').onclick=()=>setFlat(!flat);

// 国名：その国のマスの重心に近いマスに置く。世界全体では大きな国だけ
function buildCountryLabels(reg,S){if(!FEATS||!LBL.country)return;countryRaster(cur);const N=cur.ALL.length,sx={},sy={},n={};
  for(let i=0;i<N;i++){if(!cur.FOC[i]||cur.EDGE[i])continue;const k=cellKey(i);if(!k)continue;const lon=reg.L0+(i%cur.GW)/R,lat=reg.T0-Math.floor(i/cur.GW)/R;sx[k]=(sx[k]||0)+lon;sy[k]=(sy[k]||0)+lat;n[k]=(n[k]||0)+1}
  const best={};for(let i=0;i<N;i++){if(!cur.FOC[i]||cur.EDGE[i])continue;const k=cellKey(i);if(!k)continue;const lon=reg.L0+(i%cur.GW)/R,lat=reg.T0-Math.floor(i/cur.GW)/R,d=(lon-sx[k]/n[k])**2+(lat-sy[k]/n[k])**2;if(!best[k]||d<best[k][0])best[k]=[d,lon,lat]}
  const min=cur.key==='world'?40:5;
  Object.keys(best).sort((a,b)=>n[b]-n[a]).forEach(k=>{if(n[k]<min)return;const [,lon,lat]=best[k],[x,z]=toXZ(reg,lon,lat);addLabel(CTY[k][0],new THREE.Vector3(x,hAtLL(lon,lat)+S*0.015,z),'ov ctry')})}

// ---------- 地図の操作ボタン ----------
let anim=null;
function animateTo(pos,target,ms=380){const p0=cam.position.clone(),t0=ctl.target.clone(),st=performance.now();
  anim=()=>{const k=Math.min(1,(performance.now()-st)/ms),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;cam.position.lerpVectors(p0,pos,e);ctl.target.lerpVectors(t0,target,e);if(k>=1)anim=null}}
function orbit(f){const off=cam.position.clone().sub(ctl.target),sp=new THREE.Spherical().setFromVector3(off);f(sp);sp.makeSafe();sp.radius=Math.max(ctl.minDistance,Math.min(ctl.maxDistance,sp.radius));off.setFromSpherical(sp);animateTo(ctl.target.clone().add(off),ctl.target.clone())}
$('zin').onclick=()=>orbit(sp=>sp.radius*=0.7);
$('zout').onclick=()=>orbit(sp=>sp.radius/=0.7);
$('rotl').onclick=()=>orbit(sp=>sp.theta-=Math.PI/6);
$('rotr').onclick=()=>orbit(sp=>sp.theta+=Math.PI/6);
$('tilt').onclick=()=>orbit(sp=>sp.phi=sp.phi>0.6?0.3:1.05);
$('north').onclick=()=>orbit(sp=>{sp.theta=0;if(flat)sp.phi=0.0005});
$('view-reset').onclick=()=>{const p=cam.position.clone(),t=ctl.target.clone();resetView();const np=cam.position.clone(),nt=ctl.target.clone();cam.position.copy(p);ctl.target.copy(t);animateTo(np,nt)};
document.addEventListener('keydown',e=>{if(e.target.closest('input,textarea'))return;
  const k=e.key;if(k==='+'||k==='=')$('zin').click();else if(k==='-')$('zout').click();else if(k==='n'||k==='N')$('north').click();else if(k==='0')$('view-reset').click();
  else if(k==='Escape'){hidePopup();setMenu(false)}});

// ---------- 2本指のひねりで回転（3D） ----------
{const tp=new Map();let ang=null;const cv=ren.domElement;
  const a2=()=>{const [p,q]=[...tp.values()];return Math.atan2(q[1]-p[1],q[0]-p[0])};
  cv.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')return;tp.set(e.pointerId,[e.clientX,e.clientY]);ang=tp.size===2?a2():null});
  cv.addEventListener('pointermove',e=>{if(!tp.has(e.pointerId))return;tp.set(e.pointerId,[e.clientX,e.clientY]);if(tp.size!==2||ang===null||flat)return;
    const a=a2();let d=a-ang;if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;ang=a;if(Math.abs(d)<0.0005)return;
    const off=cam.position.clone().sub(ctl.target),sp=new THREE.Spherical().setFromVector3(off);sp.theta+=d;off.setFromSpherical(sp);cam.position.copy(ctl.target).add(off)});
  const up=e=>{tp.delete(e.pointerId);ang=tp.size===2?a2():null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up)}

// ---------- 地点の短い説明（マウスを乗せたとき・ポップアップ） ----------
function cellLL(i){return[cur.reg.L0+(i%cur.GW)/R,cur.reg.T0-Math.floor(i/cur.GW)/R]}
function modeValue(i){const g0=group(cur.KK[i]),hi=cur.HH[i]>3200&&g0!=='EF'&&g0!=='ET',g=hi?'H':g0;
  switch(mode){
    case 'koppen':{const gr=GMAP[g0];return[gr[2],`${gr[1]}（${cur.KK[i]}）`]}
    case 'temp':return[`rgb(${tempColor(cur.TT[i*12+month])})`,`${month+1}月の平均気温 ${cur.TT[i*12+month].toFixed(1)}℃`];
    case 'prec':return[`rgb(${precColor(cur.PP[i*12+month])})`,`${month+1}月の降水量 ${Math.round(cur.PP[i*12+month])}mm`];
    case 'terrain':return[`rgb(${reliefColor(cur.HH[i]).map(Math.round)})`,`標高 約${Math.round(Math.max(0,cur.HH[i]))}m（強調した近似）`];
    case 'tect':{const t=(tectArr()||[])[i];if(!t)return[null,''];const [lo,la]=cellLL(i);let s=TECT_NAME[t][0];if(t===1)s+='（'+stableSub(lo,la)[1]+'）';return[TECT_NAME[t][1],s]}
    case 'veg':return[VEG_COL[g],KNOW.clim[g]?KNOW.clim[g][0]:''];
    case 'soil':{const [lo,la]=cellLL(i),az=azAt(lo,la);if(az&&g!=='EF'&&g!=='ET'&&g!=='BW')return[az[5],az[0]+'（間帯土壌）'];return[SOIL_COL[g],KNOW.clim[g]?KNOW.clim[g][2]:'']}
    case 'pop':{const d=popArr()[i];return[`rgb(${popColor(d)})`,`人口密度 約${d<10?d.toFixed(1):Math.round(d)}人/km²（推定）`]}
    default:{const k=humanKey(i),T=HCAT[mode];if(!k||!T[k])return[null,mode==='eth'?'このモードの対象外':''];return[T[k][1],(mode==='growth'?'自然増加率 ':'')+T[k][0]]}}}
function placeName(i){if(!FEATS)return'';countryRaster(cur);const k=cellKey(i);return k?CTY[k][0]:''}

// マウスを乗せたとき（パソコン）
{const tip=$('tip'),cv=ren.domElement;let req=false,last=null;
  const hideTip=()=>{tip.hidden=true};
  cv.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;if(e.buttons){hideTip();return}last=e;if(!req){req=true;requestAnimationFrame(()=>{req=false;doHover(last)})}});
  cv.addEventListener('pointerleave',hideTip);cv.addEventListener('pointerdown',hideTip);
  function doHover(e){if(!cur||mapOnly){hideTip();return}const rc=cv.getBoundingClientRect();ndc.set((e.clientX-rc.left)/rc.width*2-1,-(e.clientY-rc.top)/rc.height*2+1);ray.setFromCamera(ndc,cam);
    const hit=ray.intersectObject(cur.mesh)[0];if(!hit){hideTip();return}const lon=hit.point.x/(cur.reg.xs||1)+(cur.reg.L0+cur.reg.L1)/2,lat=(cur.reg.T0+cur.reg.T1)/2-hit.point.z,i=idx(lon,lat);
    if(i<0||!cur.ALL[i]||!cur.FOC[i]||cur.EDGE[i]){hideTip();return}
    const [c,v]=modeValue(i),nm=placeName(i);tip.innerHTML=`${nm?`<b>${nm}</b>`:''}<span>${c?`<i style="background:${c}"></i>`:''}${v}</span>`;tip.hidden=false;
    const x=e.clientX-rc.left+14,y=e.clientY-rc.top+16;tip.style.left=Math.min(x,rc.width-tip.offsetWidth-6)+'px';tip.style.top=Math.min(y,rc.height-tip.offsetHeight-6)+'px'}}

// ---------- タップしたときのポップアップ ----------
let popAt=null;
function hidePopup(){popAt=null;$('popup').hidden=true}
function showPopupMsg(text,lon,lat){const p=$('popup');popAt=lon==null?null:{i:-1,lon,lat};p.innerHTML=`<div class="pp-h"><b>${text}</b><button type="button" class="pp-x" aria-label="閉じる">×</button></div>`;p.querySelector('.pp-x').onclick=hidePopup;p.hidden=mapOnly;placePopup()}
function showPopup(i,lon,lat){popAt={i,lon,lat};renderPopup();$('popup').hidden=mapOnly;placePopup()}
function refreshPopup(){if(popAt&&popAt.i>=0&&!$('popup').hidden){const i=idx(popAt.lon,popAt.lat);if(i>=0){popAt.i=i;renderPopup()}}}
function renderPopup(){const p=$('popup'),{i,lon,lat}=popAt,nm=placeName(i),[c,v]=modeValue(i),hum=HUMAN_MODES.includes(mode);
  const T=Array.from(cur.TT.slice(i*12,i*12+12)),P=Array.from(cur.PP.slice(i*12,i*12+12)),Ta=T.reduce((a,b)=>a+b)/12,Pa=P.reduce((a,b)=>a+b),gr=GMAP[group(cur.KK[i])];
  let h=`<div class="pp-h"><b>${nm||'地点'}</b><small>${Math.abs(lat).toFixed(1)}°${lat<0?'S':'N'} ${Math.abs(lon).toFixed(1)}°${lon<0?'W':'E'}</small><button type="button" class="pp-x" aria-label="閉じる">×</button></div>`;
  if(v)h+=`<p class="pp-v">${c?`<i style="background:${c}"></i>`:''}${v}</p>`;
  if(hum){const k=cellKey(i);if(k){const cc=CTY[k];h+=`<p class="pp-s">人口 ${fmtPopJ(cc[1])}・人口密度 ${CDENS[k]<10?CDENS[k].toFixed(1):Math.round(CDENS[k])}人/km²</p>`;
      const a=cellArea(i);if(a&&a.t&&((mode==='relig'&&a.rel)||(mode==='lang'&&a.lang)||(mode==='eth'&&a.eth)))h+=`<p class="pp-n"><b>${a.n}</b></p>`}}
  else{if(mode!=='koppen')h+=`<p class="pp-s"><i style="background:${gr[2]}"></i>${gr[1]}（${cur.KK[i]}）</p>`;
    h+=`<p class="pp-s">年平均 ${Ta.toFixed(1)}℃・年降水量 ${Math.round(Pa)}mm・標高 ${Math.round(Math.max(0,cur.HH[i]))}m</p><canvas class="pp-chart" width="420" height="150" aria-label="雨温図"></canvas>`}
  h+=`<button type="button" class="pp-more">詳しい説明を見る</button>`;
  p.innerHTML=h;p.querySelector('.pp-x').onclick=hidePopup;
  p.querySelector('.pp-more').onclick=()=>{const card=document.querySelector('.probe');card.scrollIntoView({behavior:'smooth',block:'start'});card.classList.add('flash');setTimeout(()=>card.classList.remove('flash'),1200)};
  const cv=p.querySelector('.pp-chart');if(cv)drawChart(T,P,cv)}
const pv=new THREE.Vector3();
function placePopup(){if(anim)anim();const p=$('popup');if(p.hidden||!popAt||!cur)return;
  if(W<620){p.classList.add('dock');p.style.left=p.style.top='';return}p.classList.remove('dock');
  const [x,z]=toXZ(cur.reg,popAt.lon,popAt.lat),i=idx(popAt.lon,popAt.lat);pv.set(x,(i>=0?Math.max(0,cur.HH[i])*EXf():0)+1.3,z).project(cam);
  const sx=(pv.x+1)/2*W,sy=(1-pv.y)/2*H,w=p.offsetWidth,h=p.offsetHeight;
  let left=sx+16,top=sy-h-10;if(left+w>W-56)left=sx-w-16;if(left<8)left=8;if(top<52)top=Math.min(sy+16,H-h-8);if(top<52)top=52;
  p.style.left=left+'px';p.style.top=top+'px'}

// ---------- 検索 ----------
let SIDX=null,pendingFocus=null;
const norm=s=>(s||'').normalize('NFKC').toLowerCase().replace(/[ぁ-ゖ]/g,ch=>String.fromCharCode(ch.charCodeAt(0)+0x60)).replace(/[\s・=＝（）()「」]/g,'');
function featPoint(f){const polys=f.geometry.type==='MultiPolygon'?f.geometry.coordinates:[f.geometry.coordinates];let best=null,ba=-1;
  polys.forEach(c=>{const g={type:'Polygon',coordinates:c},a=d3.geoArea(g);if(a<2*Math.PI&&a>ba){ba=a;best=g}});if(!best)return null;
  let pt=d3.geoCentroid(best);if(d3.geoContains(best,pt))return pt;
  const [[x0,y0],[x1,y1]]=d3.geoBounds(best);let bp=null,bd=1e9;for(let a=0;a<=16;a++)for(let b=0;b<=16;b++){const q=[x0+(x1-x0)*a/16,y0+(y1-y0)*b/16];if(d3.geoContains(best,q)){const d=(q[0]-pt[0])**2+(q[1]-pt[1])**2;if(d<bd){bd=d;bp=q}}}return bp||pt}
function buildSearch(){if(SIDX||!FEATS)return;SIDX=[];const add=(n,k,lon,lat,x)=>{if(n&&isFinite(lon)&&isFinite(lat))SIDX.push({n,k,lon,lat,q:norm(n),...(x||{})})};
  const seen={};FEATS.forEach((f,j)=>{const key=FKEY[j];if(!key)return;const a=d3.geoArea(f);if(seen[key]&&seen[key].a>=a)return;seen[key]={a,j}});
  for(const key in seen){const f=FEATS[seen[key].j],pt=featPoint(f);if(pt)add(CTY[key][0],'国',pt[0],pt[1],{fi:seen[key].j})}
  const cs=new Set();CITIES.forEach(c=>{cs.add(c[0]);add(c[0],'都市',c[1],c[2])});REGION_LIST.forEach(r=>(r[2].pins||[]).forEach(p=>{if(!cs.has(p[0])){cs.add(p[0]);add(p[0],'都市',p[1],p[2])}}));
  KNOW.tect.belts.forEach(b=>add(b.n,'山脈・地形',b.lon,b.lat,{act:'mtn'}));KNOW.tect.shields.forEach(b=>add(b.n,'楯状地・卓状地',b.lon,b.lat,{act:'tect'}));
  HOLY.forEach(h=>add(h[0],'宗教の聖地',h[1],h[2],{act:'relig'}));
  AREAS.forEach(a=>{const p=a.lab||(a.c?[a.c[0],a.c[1]]:null);if(p)add(a.n,'民族・宗教の地域',p[0],p[1],{act:a.lang?'lang':a.rel?'relig':'eth'})});
  AZ_AREAS.forEach(a=>add(a[0],'土壌',a[1],a[2],{act:'soil'}));
  const cn=new Set();CURRENTS.forEach(([n,,pl])=>{if(cn.has(n))return;cn.add(n);const m=pl[Math.floor(pl.length/2)];add(n,'海流',m[0],m[1],{act:'currents',sea:1})});
  LOCAL_WINDS.forEach(([n,a,b])=>add(n,'局地風',(a[0]+b[0])/2,(a[1]+b[1])/2,{act:'local'}))}
function regionFor(e){const inside=(k,m=0)=>{const r=REGIONS[k];let L=e.lon;if(L<r.L0-m)L+=360;return L>=r.L0-m&&L<=r.L1+m&&e.lat<=r.T0+m&&e.lat>=r.T1-m};
  if(cur&&cur.key==='world')return 'world';
  const cand=e.fi!=null?SUBLIST.filter(([k,,r])=>r.focus&&r.focus(world.objects.countries.geometries[e.fi])).map(r=>r[0]):[];
  if(cur&&inside(cur.key)&&(cand.length?cand.includes(cur.key):(()=>{const i=idx(e.lon,e.lat);return e.sea||(i>=0&&cur.FOC[i])})()))return cur.key;
  if(cand.length)return cand.find(k=>inside(k))||cand[0];
  const ins=SUBKEYS.filter(k=>inside(k,-0.5));if(!ins.length)return 'world';
  const area=k=>{const r=REGIONS[k];return(r.L1-r.L0)*(r.T0-r.T1)};return ins.sort((a,b)=>area(a)-area(b))[0]}
function focusOn(f){if(!cur)return;const reg=cur.reg,[x,z]=toXZ(reg,f.lon,f.lat),i=idx(f.lon,f.lat);
  const target=new THREE.Vector3(x,0,z),dir=flat?new THREE.Vector3(0,1,0.0005).normalize():cam.position.clone().sub(ctl.target).normalize();
  const d=Math.max(ctl.minDistance*1.4,Math.min(cam.position.distanceTo(ctl.target),regS(reg)*(reg.world?0.22:0.42)));
  animateTo(target.clone().addScaledVector(dir,d),target,650);
  if(i>=0&&cur.ALL[i]&&cur.FOC[i]&&!f.sea)setTimeout(()=>probe(f.lon,f.lat,{popup:true}),60);else showPopupMsg(f.n?`${f.n}（${f.k}）`:'ここです',f.lon,f.lat)}
function applyAct(e){if(e.act==='mtn'){if(!LBL.mtn){LBL.mtn=true;syncLabels();buildOverlays()}}
  else if(e.act==='currents'||e.act==='local'){if(!OV[e.act]){OV[e.act]=true;syncOV();buildOverlays()}}
  else if(e.act&&e.act!==mode&&(e.act!=='eth'||!$('m-eth').hidden))setMode(e.act)}
function selectEntry(e){$('search-res').hidden=true;$('search').value=e.n;$('search').blur();if(mapOnly){mapOnly=false;syncLabels()}
  const key=regionFor(e);applyAct(e);
  if(!cur||key!==cur.key){pendingFocus=e;if(location.hash!=='#'+key)location.hash=key;else showRegion(key)}else focusOn(e)}
{const inp=$('search'),list=$('search-res');let hits=[],sel=0,comp=false,compEnd=0;
  // 候補は最大30件。リストはスクロールでき、どの候補もタップ・クリック・矢印キーで選べる
  const render=()=>{list.innerHTML=hits.map((e,j)=>`<li role="option" data-j="${j}" aria-selected="${j===sel}"><span>${e.n}</span><small>${e.k}</small></li>`).join('');list.hidden=!hits.length;
    const li=list.querySelector('li[aria-selected="true"]');if(li)li.scrollIntoView({block:'nearest'})};
  // 押した瞬間ではなく「クリック（タップ）」で選ぶ。候補リストを指でスクロールしても選ばれない
  list.addEventListener('mousedown',ev=>ev.preventDefault());
  list.addEventListener('click',ev=>{const li=ev.target.closest('li[data-j]');if(li)selectEntry(hits[+li.dataset.j])});
  inp.addEventListener('focus',()=>{buildSearch();if(hits.length)list.hidden=false});
  inp.addEventListener('input',()=>{buildSearch();const q=norm(inp.value);if(!q||!SIDX){hits=[];render();return}
    hits=SIDX.filter(e=>e.q.includes(q)).sort((a,b)=>(b.q.startsWith(q)-a.q.startsWith(q))||(a.k==='国'?-1:0)-(b.k==='国'?-1:0)||a.n.length-b.n.length).slice(0,30);sel=0;render()});
  // 日本語入力の変換中・確定のEnterでは移動しない（Safariは確定直後にもEnterが届くので、少しの間は無視する）
  inp.addEventListener('compositionstart',()=>{comp=true});
  inp.addEventListener('compositionend',()=>{comp=false;compEnd=Date.now()});
  inp.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){if(hits.length){sel=Math.min(hits.length-1,sel+1);render()}e.preventDefault()}else if(e.key==='ArrowUp'){if(hits.length){sel=Math.max(0,sel-1);render()}e.preventDefault()}
    else if(e.key==='Enter'){if(e.isComposing||comp||e.keyCode===229||Date.now()-compEnd<150)return;if(hits[sel])selectEntry(hits[sel]);e.preventDefault()}else if(e.key==='Escape'){list.hidden=true;inp.blur()}});
  // 候補リストは、検索欄と候補の外をタップしたときに閉じる（キーボードを閉じただけでは消さない）
  document.addEventListener('pointerdown',ev=>{if(!ev.target.closest('.searchbox'))list.hidden=true})}

// ---- 過去問道場からのリンク ----
// index.html?go=インド&mode=relig&ov=mig&from=2018-4-6#south-asia のように開くと、
// go＝検索欄と同じ名前の場所へ移動、mode＝塗り分け、ov＝重ねる情報（カンマ区切り）、#＝地域（go があれば go を優先）、
// from＝道場の問題（いまは使っていない）
function applyLink(){let p;try{p=new URLSearchParams(location.search)}catch(e){return false}
  const go=p.get('go'),m=p.get('mode'),ov=p.get('ov'),from=p.get('from');
  if(!go&&!m&&!ov&&!from)return false;
  try{history.replaceState(null,'',location.pathname+location.hash)}catch(e){}
  if(m&&document.querySelector(`[data-mode="${m}"]`)){mode=m;HSEL=null}
  if(ov)ov.split(',').forEach(k=>{if(k in OV&&!(k==='shield'&&mode!=='tect'))OV[k]=true});
  let key=location.hash.slice(1)||DEFAULT_REGION;
  if(go){buildSearch();const q=norm(go),e=SIDX&&(SIDX.find(x=>x.n===go)||SIDX.find(x=>x.q===q)||SIDX.find(x=>x.q.includes(q)));
    if(e){if(!m&&e.act){if(e.act==='mtn')LBL.mtn=true;else if(e.act==='currents'||e.act==='local')OV[e.act]=true;else if(document.querySelector(`[data-mode="${e.act}"]`))mode=e.act}
      $('search').value=e.n;key=regionFor(e);pendingFocus=e}}
  syncModes();syncOV();syncLabels();updateLayerBar();
  if(location.hash!=='#'+key){try{history.replaceState(null,'',location.pathname+'#'+key)}catch(e){}}
  showRegion(key);return true}

syncLabels();updateLayerBar();syncDim();
