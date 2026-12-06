const stage=document.getElementById('stage'),statusEl=document.getElementById('status'),labelsEl=document.getElementById('labels');
let W=stage.clientWidth,H=stage.clientHeight;
const ren=new THREE.WebGLRenderer({antialias:true,alpha:true});ren.setPixelRatio(Math.min(2,window.devicePixelRatio||1));ren.setSize(W,H);stage.insertBefore(ren.domElement,stage.firstChild);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(42,W/H,0.1,600);
const ctl=new THREE.OrbitControls(cam,ren.domElement);ctl.enableDamping=false;ctl.enableRotate=true;ctl.rotateSpeed=0.6;ctl.screenSpacePanning=false;ctl.maxPolarAngle=1.45;ctl.minDistance=12;ctl.maxDistance=150;
// 操作：1本指（左ドラッグ）で移動、2本指（右ドラッグ）で回転・傾き、ピンチ（ホイール）で拡大。設定は syncDim、2本指のひねりは ui.js
// 視点の中心（ターゲット）を地図の範囲内・海面の高さにとどめる（水平に近い視点で上下に動かしても遠くへ飛んでいかない）
function clampView(){if(!cur)return;const reg=cur.reg,hx=(reg.L1-reg.L0)*(reg.xs||1)/2,hz=(reg.T0-reg.T1)/2,t=ctl.target;
  const nx=Math.max(-hx,Math.min(hx,t.x)),nz=Math.max(-hz,Math.min(hz,t.z)),d=new THREE.Vector3(nx-t.x,-t.y,nz-t.z);if(d.lengthSq()>1e-9){t.add(d);cam.position.add(d)}}
scene.add(new THREE.AmbientLight(0xffffff,0.6));const sun=new THREE.DirectionalLight(0xffffff,0.8);sun.position.set(-30,40,20);scene.add(sun);
const group3=new THREE.Group();scene.add(group3);

let flat=(()=>{try{return localStorage.getItem('chishi-2d')==='1'}catch(e){return false}})();
const EXf=()=>flat?0:cur.reg.EX;
let LBL={country:false,city:true,mtn:false,note:true},mapOnly=false;
const lblOn=c=>!mapOnly&&LBL[c]!==false;
let world=null,cur=null,mode='koppen',month=0,timer=null,pins=[],marker=null,selected=null,showPins=true;
const cache={};

function mask(ctx,proj,feature,GW,GH){ctx.clearRect(0,0,GW,GH);ctx.fillStyle='#000';ctx.beginPath();d3.geoPath(proj,ctx)(feature);ctx.fill();
  const d=ctx.getImageData(0,0,GW,GH).data,m=new Uint8Array(GW*GH);for(let i=0;i<m.length;i++)m[i]=d[i*4+3]>110?1:0;return m}

function compute(key){if(cache[key])return cache[key];const reg=REGIONS[key],GW=(reg.L1-reg.L0)*R+1,GH=(reg.T0-reg.T1)*R+1;
  const cv=document.createElement('canvas');cv.width=GW;cv.height=GH;const ctx=cv.getContext('2d',{willReadFrequently:true});
  const PAD=6*R,cvp=document.createElement('canvas');cvp.width=GW+2*PAD;cvp.height=GH+2*PAD;const ctxp=cvp.getContext('2d',{willReadFrequently:true});
  const projp=d3.geoEquirectangular().scale(R*180/Math.PI).translate([-reg.L0*R+PAD,reg.T0*R+PAD]);
  const ALLP=mask(ctxp,projp,topojson.feature(world,world.objects.land),GW+2*PAD,GH+2*PAD);
  const proj=d3.geoEquirectangular().scale(R*180/Math.PI).translate([-reg.L0*R,reg.T0*R]);
  let FOC,RIDX=null;
  if(reg.world){FOC=new Uint8Array(GW*GH);RIDX=new Uint8Array(GW*GH);SUBREG.forEach((sr,k)=>{const m=mask(ctx,proj,topojson.merge(world,world.objects.countries.geometries.filter(sr.focus)),GW,GH);for(let i=0;i<m.length;i++)if(m[i]){const lo=reg.L0+(i%GW)/R,la=reg.T0-Math.floor(i/GW)/R,inb=L=>L>=sr.L0-3&&L<=sr.L1+3;if(RIDX[i]&&(la>sr.T0+3||la<sr.T1-3||!(inb(lo)||inb(lo+360))))continue;RIDX[i]=k+1;FOC[i]=1}});WORLD_RIDX=RIDX;WORLD_GW=GW}
  else FOC=mask(ctx,proj,reg.focus?topojson.merge(world,world.objects.countries.geometries.filter(reg.focus)):topojson.feature(world,world.objects.land),GW,GH);
  const o=build(reg,ALLP,FOC,GW,GH,PAD),ALL=o.ALL;for(let i=0;i<FOC.length;i++)FOC[i]=FOC[i]&&ALL[i]?1:0;
  const EDGE=new Uint8Array(FOC.length);for(let r=0;r<GH;r++)for(let c=0;c<GW;c++){const i=r*GW+c;if(!FOC[i])continue;
    for(const [dr,dc] of [[1,0],[-1,0],[0,1],[0,-1]]){const rr=r+dr,cc=c+dc;if(rr<0||cc<0||rr>=GH||cc>=GW)continue;const j=rr*GW+cc;if(ALL[j]&&!FOC[j]){EDGE[i]=1;break}}}
  const geo=new THREE.PlaneGeometry((reg.L1-reg.L0)*(reg.xs||1),reg.T0-reg.T1,GW-1,GH-1);geo.rotateX(-Math.PI/2);
  const pos=geo.attributes.position;for(let i=0;i<pos.count;i++)pos.setY(i,o.HH[i]*reg.EX);
  geo.setAttribute('color',new THREE.BufferAttribute(new Float32Array(pos.count*3),3));geo.computeVertexNormals();
  const lam=new THREE.MeshLambertMaterial({vertexColors:true}),bas=new THREE.MeshBasicMaterial({vertexColors:true});
  const mesh=new THREE.Mesh(geo,flat?bas:lam);mesh.userData={lam,bas};
  const used=new Set();for(let i=0;i<FOC.length;i++)if(FOC[i])used.add(group(o.KK[i]));
  if(flat){for(let i=0;i<pos.count;i++)pos.setY(i,0)}
  return cache[key]={flatState:flat,key,reg,GW,GH,RES:R,RIDX,ALL,FOC,EDGE,...o,geo,mesh,used}}

function toXZ(reg,lon,lat){return[(lon-(reg.L0+reg.L1)/2)*(reg.xs||1),(reg.T0+reg.T1)/2-lat]}
function idx(lon,lat){const c=Math.round((lon-cur.reg.L0)*R),r=Math.round((cur.reg.T0-lat)*R);if(c<0||r<0||c>=cur.GW||r>=cur.GH)return -1;return r*cur.GW+c}

function recolor(){if(!cur)return;const col=cur.geo.attributes.color.array,N=cur.ALL.length,dimMask=(typeof SEL!=='undefined'&&SEL&&SEL.mask)?SEL.mask:null;
  const hum=HUMAN_MODES.includes(mode);if(hum||OV.border)countryRaster(cur);if(mode==='pop')popArr();
  for(let i=0;i<N;i++){let k;if(!cur.ALL[i])k=SEA;else if(!cur.FOC[i])k=OTHER;else if(cur.EDGE[i])k=BORDER;else if(hum)k=humanColor(i);else if(mode==='tect'){const t=tectArr();k=(t&&t[i])?rgb(TECT_NAME[t[i]][1]):[205,203,196];if(OV.shield&&t&&t[i]===1){const lo=cur.reg.L0+(i%cur.GW)/R,la=cur.reg.T0-Math.floor(i/cur.GW)/R;if(stableSub(lo,la)[0]==='shield')k=[k[0]*0.68,k[1]*0.68,k[2]*0.68]}}
    else if(mode==='veg'||mode==='soil'){let g=group(cur.KK[i]);if(cur.HH[i]>3200&&g!=='EF'&&g!=='ET')g='H';k=rgb((mode==='veg'?VEG_COL:SOIL_COL)[g]||'#999999');
      if(mode==='soil'){const lo=cur.reg.L0+(i%cur.GW)/R,la=cur.reg.T0-Math.floor(i/cur.GW)/R,az=azAt(lo,la);if(az&&g!=='EF'&&g!=='ET'&&g!=='BW')k=rgb(az[5])}}else if(mode==='terrain')k=reliefColor(cur.HH[i]);else if(mode==='koppen')k=rgb(GMAP[group(cur.KK[i])][2]);else if(mode==='temp')k=tempColor(cur.TT[i*12+month]);else k=precColor(cur.PP[i*12+month]);
    if(dimMask&&cur.FOC[i]&&!cur.EDGE[i]&&!dimMask[i])k=[k[0]*0.25+110,k[1]*0.25+110,k[2]*0.25+110];
    if(hum&&HSEL&&cur.FOC[i]&&!cur.EDGE[i]&&!humanMatch(i))k=[k[0]*0.25+120,k[1]*0.25+120,k[2]*0.25+120];
    if(OV.border&&cur.CEDGE&&cur.CEDGE[i]&&cur.FOC[i]&&!cur.EDGE[i])k=[k[0]*0.5,k[1]*0.5,k[2]*0.5];
    col[i*3]=k[0]/255;col[i*3+1]=k[1]/255;col[i*3+2]=k[2]/255}
  cur.geo.attributes.color.needsUpdate=true;drawLegend();renderKnow();renderKinfo()}

const MODE_NAME={terrain:'地形（標高）',koppen:'ケッペンの気候区分',temp:'月平均気温',prec:'月降水量',tect:'地体構造',veg:'植生',soil:'土壌',pop:'人口密度（推定）',growth:'人口の増え方（自然増加率）',relig:'主な宗教',lang:'主な言語の系統（語族・語派）',eth:'住民構成（南北アメリカ・オセアニア）'};
function drawLegend(){const L=document.getElementById('legend');let h='';document.getElementById('legend-title').textContent='凡例：'+(MODE_NAME[mode]||'');
  if(HUMAN_MODES.includes(mode)){humanLegend(L);return}
  L.className='legend';
  if(mode==='koppen')h=GROUPS.filter(x=>cur.used.has(x[0])).map(x=>`<span><i style="background:${x[2]}"></i><b>${x[0]}</b>${x[1]}</span>`).join('');
  else if(mode==='tect'){h=(['europe','world','oceania'].includes(cur.key)?[1,2,3,4]:[1,2,3]).map(t=>`<span><i style="background:${TECT_NAME[t][1]}"></i><b>${TECT_NAME[t][0]}</b>${TECT_NAME[t][2]}</span>`).join('')+'<span class="lnote">※色はこのアプリのもの（資料の地図の色とは違います）。タップすると、その場所の区分・山脈名・解説が出ます。「楯状地を濃く」で、安定陸塊のうち楯状地を濃く表示。区分の境界は教科書によって少し違います。</span>'}
  else if(mode==='veg'||mode==='soil'){const used=new Set();for(let i=0;i<cur.ALL.length;i++)if(cur.FOC[i]&&!cur.EDGE[i]){let g=group(cur.KK[i]);if(cur.HH[i]>3200&&g!=='EF'&&g!=='ET')g='H';used.add(g)}
    h=Object.keys(VEG_COL).filter(g=>used.has(g)).map(g=>{const c=KNOW.clim[g];return `<span><i style="background:${(mode==='veg'?VEG_COL:SOIL_COL)[g]}"></i><b>${g}</b>${mode==='veg'?c[0]:c[2]}</span>`}).join('');
    if(mode==='soil')h+=AZ_AREAS.map(a=>`<span><i style="background:${a[5]}"></i><b>${a[0]}</b>岩石・母材でできる土壌</span>`).join('');
    h+='<span class="lnote">※気候区から決まる「帯状土壌」を色分け。標高3200m超は高山（垂直分布）。タップで解説。</span>'}
  else if(mode==='terrain')h=[['低地',0],['〜800m',500],['〜1800m',1300],['〜3200m',2500],['4000m〜',4300]].map(a=>`<span><i style="background:rgb(${reliefColor(a[1]).map(Math.round)})"></i>${a[0]}</span>`).join('');
  else if(mode==='temp')h=[-5,5,15,25,35].map(t=>`<span><i style="background:rgb(${tempColor(t)})"></i>${t}℃</span>`).join('')+'<span>（'+(month+1)+'月の平均気温）</span>';
  else h=[0,25,100,200,400].map(p=>`<span><i style="background:rgb(${precColor(p)})"></i>${p}mm</span>`).join('')+'<span>（'+(month+1)+'月の降水量）</span>';
  h+=`<span><i style="background:rgb(${OTHER})"></i>対象地域の外</span><span><i style="background:rgb(${BORDER})"></i>地域の境界</span>`;
  if(typeof OV!=='undefined'){if(OV.currents)h+='<span><i style="background:#D3303B"></i>暖流</span><span><i style="background:#1F5FD0"></i>寒流</span>';if(OV.winds)h+='<span><i style="background:#1E2A30"></i>恒常風（低緯度：貿易風／中緯度：偏西風／高緯度：極偏東風）</span>';if(OV.local)h+='<span><i style="background:#8A2BB8"></i>局地風</span>';if(OV.monsoon)h+='<span><i style="background:#E07A00"></i>季節風（'+(month+1)+'月の向き。4月・10月ごろは切り替わりで弱い）</span>'}
  L.innerHTML=h}

function token(n){return getComputedStyle(document.documentElement).getPropertyValue(n).trim()||'#888'}
function probe(lon,lat,opt){if(!cur)return;let i=idx(lon,lat);if(i<0)return;
  if(!cur.FOC[i]){let best=-1,bd=9;const c0=i%cur.GW,r0=Math.floor(i/cur.GW);for(let dr=-2;dr<=2;dr++)for(let dc=-2;dc<=2;dc++){const r=r0+dr,c=c0+dc;if(r<0||c<0||r>=cur.GH||c>=cur.GW)continue;const j=r*cur.GW+c;if(cur.FOC[j]&&dr*dr+dc*dc<bd){bd=dr*dr+dc*dc;best=j}}if(best>=0){i=best;lon=cur.reg.L0+(i%cur.GW)/R;lat=cur.reg.T0-Math.floor(i/cur.GW)/R}}
  const t=document.getElementById('p-title'),m=document.getElementById('p-meta');
  if(!cur.ALL[i]){t.textContent='海の上です';m.textContent='陸地をタップしてください';if(opt&&opt.popup&&typeof hidePopup==='function')hidePopup();return}
  if(!cur.FOC[i]){t.textContent='計算対象の外です';m.textContent='対象地域の外の国は灰色で表示しています（上の地域ボタンで切り替え）';if(opt&&opt.popup&&typeof showPopupMsg==='function')showPopupMsg('この地域の計算対象の外です。上の地域ボタンで切り替えてください');return}
  selected=[lon,lat];
  const T=Array.from(cur.TT.slice(i*12,i*12+12)),P=Array.from(cur.PP.slice(i*12,i*12+12)),k=cur.KK[i],gr=GMAP[group(k)];
  const [x,z]=toXZ(cur.reg,lon,lat);marker.position.set(x,Math.max(0,cur.HH[i])*EXf()+1.3,z);marker.visible=true;
  t.innerHTML=`<span style="display:inline-block;width:14px;height:14px;border:1px solid var(--muted);vertical-align:-2px;margin-right:6px;background:${gr[2]}"></span>${gr[1]}<span style="font:500 13px var(--font-data);color:var(--muted);margin-left:8px">${k}</span>`;
  if(FEATS){countryRaster(cur);const ck=cellKey(i);if(ck)t.innerHTML+=`<span style="font-size:13px;color:var(--muted);margin-left:8px;font-weight:500">${CTY[ck][0]}</span>`}
  const Ta=T.reduce((a,b)=>a+b)/12,Pa=P.reduce((a,b)=>a+b);
  m.textContent=`${Math.abs(lat).toFixed(1)}°${lat<0?'S':'N'} ${Math.abs(lon).toFixed(1)}°${lon<0?'W':'E'} ／ 標高 ${Math.round(Math.max(0,cur.HH[i]))}m ／ 年平均 ${Ta.toFixed(1)}℃ ／ 年降水量 ${Math.round(Pa)}mm`;
  drawChart(T,P);renderKinfo();if(opt&&opt.popup&&typeof showPopup==='function')showPopup(i,lon,lat)}

function drawChart(T,P,cvIn){const cv=cvIn||document.getElementById('chart'),c=cv.getContext('2d'),W2=cv.width,H2=cv.height;
  const fg=token('--muted'),line=token('--line');c.clearRect(0,0,W2,H2);
  const l=44,r=W2-48,t0=12,b0=H2-26,bw=(r-l)/12,tmin=Math.min(-10,Math.floor(Math.min(...T)/10)*10),tmax=Math.max(30,Math.ceil(Math.max(...T)/10)*10),nG=(tmax-tmin)/10,stepP=[10,20,25,40,50,60,80,100,150,200].find(v=>v*nG>=Math.max(...P))||Math.ceil(Math.max(...P)/nG/100)*100,pm=Math.max(stepP,Math.ceil(300/nG/10)*10)*nG;
  c.font='12px "IBM Plex Mono", monospace';c.strokeStyle=line;c.lineWidth=1;
  for(let v=tmin;v<=tmax;v+=10){const y=b0-(v-tmin)/(tmax-tmin)*(b0-t0);c.beginPath();c.moveTo(l,y);c.lineTo(r,y);c.stroke();c.fillStyle='#D85A30';c.textAlign='right';c.fillText(v+'℃',l-6,y+4);
    c.fillStyle='#378ADD';c.textAlign='left';c.fillText(Math.round(pm*(v-tmin)/(tmax-tmin)),r+6,y+4)}
  P.forEach((p,j)=>{c.fillStyle='#378ADD';const hh=p/pm*(b0-t0);c.fillRect(l+j*bw+5,b0-hh,bw-10,hh);c.fillStyle=fg;c.textAlign='center';c.fillText(j+1,l+j*bw+bw/2,b0+17)});
  c.strokeStyle='#D85A30';c.lineWidth=2.5;c.beginPath();T.forEach((tv,j)=>{const y=b0-(tv-tmin)/(tmax-tmin)*(b0-t0),x=l+j*bw+bw/2;j?c.lineTo(x,y):c.moveTo(x,y)});c.stroke();
  c.fillStyle='#D85A30';T.forEach((tv,j)=>{const y=b0-(tv-tmin)/(tmax-tmin)*(b0-t0);c.beginPath();c.arc(l+j*bw+bw/2,y,3,0,7);c.fill()})}
let OV={winds:false,monsoon:false,currents:false,local:false,agri:false,mine:false,shield:false,mtn:false,mig:false,city:false,border:false};
const ovGroup=new THREE.Group();scene.add(ovGroup);let ovLabels=[];
const ovLabelsEl=document.getElementById('ovlabels');
function regS(reg){return Math.max((reg.L1-reg.L0)*(reg.xs||1),reg.T0-reg.T1)}
function inReg(reg,lon,lat,m){return lon>=reg.L0-m&&lon<=reg.L1+m&&lat<=reg.T0+m&&lat>=reg.T1-m}
function hAtLL(lon,lat){const i=idx(lon,lat);return i<0?0:Math.max(0,cur.HH[i])*EXf()}
const LBL_CAT=cls=>/belt-|mtnl|shieldl/.test(cls)?'mtn':/cityl/.test(cls)?'city':/ctry/.test(cls)?'country':'note';
function addLabel(text,pos,cls){const el=document.createElement('span');el.textContent=text;el.className=cls;el.dataset.cat=LBL_CAT(cls);ovLabelsEl.appendChild(el);ovLabels.push([pos,el])}
function arrowTube(pts3,color,r,opacity){const curve=new THREE.CatmullRomCurve3(pts3);const mat=new THREE.MeshBasicMaterial({color,transparent:opacity<1,opacity});
  const tube=new THREE.Mesh(new THREE.TubeGeometry(curve,Math.max(8,pts3.length*4),r,6,false),mat);ovGroup.add(tube);
  const a=pts3[pts3.length-2],b=pts3[pts3.length-1],dir=new THREE.Vector3().subVectors(b,a).normalize();
  const cone=new THREE.Mesh(new THREE.ConeGeometry(r*2.6,r*7,10),mat);cone.position.copy(b).addScaledVector(dir,r*2.5);cone.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir);ovGroup.add(cone)}
function densify(pl,step){const out=[];for(let k=0;k<pl.length-1;k++){const [x1,y1]=pl[k],[x2,y2]=pl[k+1],n=Math.max(1,Math.ceil(Math.hypot(x2-x1,y2-y1)/step));for(let t=0;t<n;t++)out.push([x1+(x2-x1)*t/n,y1+(y2-y1)*t/n])}out.push(pl[pl.length-1]);return out}
const PRODUCT_REGIONS=new Set(REGION_LIST.map(r=>r[0]));
function badgeInner(kind,isMine,size){if(isMine){const [sym]=MN_KIND[kind];return kind==='dia'?svgIcon('dia',size):sym}return svgIcon(kind,size)}
function badgeClass(kind,isMine,proc){return isMine?('pd mine'+(kind==='dia'?' icon':'')+(proc?' proc':'')):'pd agri icon'}
function badgeStyle(kind,isMine){return isMine&&MN_KIND[kind][2]?'background:'+MN_KIND[kind][2]:''}
function productBadge(kind,isMine,proc){const el=document.createElement('button');el.type='button';const name=isMine?MN_KIND[kind][1]:AG_KIND[kind];
  el.className=badgeClass(kind,isMine,proc);el.style.cssText=badgeStyle(kind,isMine);el.innerHTML=badgeInner(kind,isMine,PD_SIZE);el.dataset.name=proc?name+'（研磨・加工）':name;el.setAttribute('aria-label',el.dataset.name);el.title=el.dataset.name;
  el.dataset.kind=kind;el.dataset.mine=String(isMine);if(typeof SEL!=='undefined'&&SEL&&SEL.kind===kind&&SEL.mine===isMine){el.classList.add('open');el.innerHTML+='<span class="pdn">'+name+'</span>'}
  el.onclick=e=>{e.stopPropagation();selectProduct(kind,isMine)};
  return el}
let PD_SIZE=18;
function buildProducts(reg,S){const items=[];PD_SIZE=cur.key==='world'?12:18;
  const add=(arr,isMine)=>arr.forEach(([tag,kind,lon,lat,note])=>{if(tag!==cur.key&&cur.key!=='world')return;const [x,z]=toXZ(reg,lon,lat);const pos=new THREE.Vector3(x,hAtLL(lon,lat)+S*0.01,z);
    const el=productBadge(kind,isMine,note==='proc');if(cur.key==='world')el.classList.add('sm');ovLabelsEl.appendChild(el);ovLabels.push([pos,el]);items.push([isMine,kind])});
  if(OV.agri)add(AGRI,false);if(OV.mine)add(MINE,true);
  const seen=new Set(),leg=[];items.forEach(([m,k])=>{const id=(m?'m':'a')+k;if(seen.has(id))return;seen.add(id);
    leg.push(`<span class="pdl" role="button" tabindex="0" data-kind="${k}" data-mine="${m}"><span class="${badgeClass(k,m)}" style="${badgeStyle(k,m)}">${badgeInner(k,m,18)}</span>${m?MN_KIND[k][1]:AG_KIND[k]}</span>`)});
  const box=document.getElementById('productlegend');box.innerHTML=leg.join('');box.hidden=!leg.length;
  box.querySelectorAll('.pdl').forEach(el=>el.onclick=()=>selectProduct(el.dataset.kind,el.dataset.mine==='true'))}

let SEL=null;
function cellStats(i){const T=cur.TT.slice(i*12,i*12+12),P=cur.PP.slice(i*12,i*12+12);let Ta=0,Pa=0,Tx=-99,Tn=99,Pm=1e9;for(let m=0;m<12;m++){Ta+=T[m];Pa+=P[m];Tx=Math.max(Tx,T[m]);Tn=Math.min(Tn,T[m]);Pm=Math.min(Pm,P[m])}const lon=cur.reg.L0+(i%cur.GW)/R,lat=cur.reg.T0-Math.floor(i/cur.GW)/R;const B=cur.KK[i][0]==='B';return{lon,lat,irrig:B&&irrigAt(lon,lat),Ta:Ta/12,Pa,Tx,Tn,Pmin:Pm,K:cur.KK[i],H:cur.HH[i],nile:(cur.key==='africa'||cur.key==='world')&&lon>30&&lon<33.8&&lat>14&&lat<31.6&&Math.abs(lon-(lat>24?31.2:32.5))<1.2}}
function tectArr(){if(cur.TECT)return cur.TECT;if(FEATS)countryRaster(cur);const isW=cur.key==='world';if(!isW&&!TECT[cur.key])return null;const t=new Uint8Array(cur.ALL.length);for(let i=0;i<t.length;i++){if(!cur.FOC[i])continue;const key=isW?SUBKEYS[cur.RIDX[i]-1]:cur.key;if(!TECT[key])continue;let lon=cur.reg.L0+(i%cur.GW)/R;const lat=cur.reg.T0-Math.floor(i/cur.GW)/R;const fx=tectFix(lon>180?lon-360:lon,lat,cellKey(i));if(key==='russia'&&lon<0)lon+=360;t[i]=fx||TECT[key](lon,lat)}cur.TECT=t;return t}

function nearestBelt(lon,lat){let best=null,bd=1e9;for(const b of KNOW.tect.belts){let dl=Math.abs(lon-b.lon);if(dl>180)dl=360-dl;const d=Math.hypot(dl*Math.cos(lat*Math.PI/180),lat-b.lat);if(d<bd){bd=d;best=b}}return bd<7?best:null}
function renderKinfo(){const box=document.getElementById('kinfo');if(!box)return;
  const hum=HUMAN_MODES.includes(mode),pd=(OV.agri||OV.mine)&&!!FEATS;
  if(!cur||!selected||!(hum||pd||['tect','veg','soil'].includes(mode))){box.hidden=true;return}
  const [lon,lat]=selected,i=idx(lon,lat);if(i<0||!cur.FOC[i]||!cur.ALL[i]){box.hidden=true;return}
  if(!box.dataset.rk){box.dataset.rk='1';box.addEventListener('click',e=>{const b=e.target.closest('.rk[data-k]');if(!b)return;const m=b.dataset.m==='true';if(!OV[m?'mine':'agri']){OV[m?'mine':'agri']=true;syncOV();buildOverlays();renderKnow()}if(!(SEL&&SEL.kind===b.dataset.k&&SEL.mine===m))selectProduct(b.dataset.k,m)})}
  const pc=()=>{if(!pd)return '';countryRaster(cur);return prodCard(i)};
  if(hum){if(!FEATS){box.hidden=true;return}countryRaster(cur);box.innerHTML=countryCard(i)+pc();box.hidden=false;return}
  if(!['tect','veg','soil'].includes(mode)){const p=pc();box.innerHTML=p;box.hidden=!p;return}
  let h='';
  if(mode==='tect'){const t=(tectArr()||[])[i];if(!t){const p=pc();box.innerHTML=p;box.hidden=!p;return}
    const nm=TECT_NAME[t],K=KNOW.tect,ex={1:K.stable,2:K.old,3:K.young,4:K.nonoro}[t];
    h=`<div class="kt"><i style="background:${nm[1]}"></i><b>${nm[0]}</b></div><p>${ex[1]}</p>`;
    if(t===1){const [kd,name]=stableSub(lon,lat),ex2=kd==='shield'?K.shield:K.platform;h+=`<p><b>${name}</b>（${ex2[0]}）：${ex2[1]}</p>`}
    {const b=nearestBelt(lon,lat);if(b&&(t===2||t===3||!b.k))h+=`<p><b>${b.n}</b>（近くの山脈）：${b.t}</p>`}
}
  else{let g=group(cur.KK[i]);const high=cur.HH[i]>3200&&g!=='EF'&&g!=='ET';if(high)g='H';const c=KNOW.clim[g];if(!c){box.hidden=true;return}
    if(mode==='veg'){h=`<div class="kt"><i style="background:${VEG_COL[g]}"></i><b>${c[0]}</b></div><p>${c[1]}</p><p class="in">人びとの暮らし：${c[4]}</p>`}
    else{const az=azAt(lon,lat);h=`<div class="kt"><i style="background:${SOIL_COL[g]}"></i><b>${c[2]}</b></div><p>${c[3]||'この気候区の帯状土壌です。'}</p>`;
      if(az){const a=KNOW.azonal.find(x=>x.n===az[0]);if(a)h+=`<p><b>${a.n}</b>（母材で決まる間帯土壌）：${a.t}</p>`}
      h+=`<p class="in">植生：${c[0]}。${c[4]}</p>`}}
  box.innerHTML=h+pc();box.hidden=false}
function renderKnow(){const box=document.getElementById('know');if(!box)return;if(!cur){box.innerHTML='';return}let h='';const K=KNOW.tect;
  if(HUMAN_MODES.includes(mode)){box.innerHTML=humanKnow();return}
  if(OV.mig)h+=`<details><summary>${KNOW_H.sec.mig[0]}</summary><p>${yrs(KNOW_H.sec.mig[1])}</p><ul>${KNOW_H.sec.mig[2].map(x=>'<li>'+yrs(x)+'</li>').join('')}</ul></details>`;
  const card=(arr)=>`<details open><summary>${arr[0]}</summary><p>${arr[1]}</p>${arr[2]&&arr[2].length?'<ul>'+arr[2].map(x=>'<li>'+x+'</li>').join('')+'</ul>':''}</details>`;
  if(mode==='tect'){h+=`<details open><summary>造山運動と地体構造のまとめ（資料より）</summary>
    <p><b>${K.stable[0]}</b>：${K.stable[1]}</p><p><b>${K.shield[0]}</b>：${K.shield[1]}</p><p><b>${K.platform[0]}</b>：${K.platform[1]}</p>
    <p><b>${K.old[0]}</b>：${K.old[1]}</p><p><b>${K.young[0]}</b>：${K.young[1]}</p><p><b>${K.nonoro[0]}</b>：${K.nonoro[1]}</p>
    <table><tr><th>時代</th><th>できごと</th></tr>${K.timeline.map(a=>`<tr><td>${a[0]}</td><td>${a[1]}</td></tr>`).join('')}</table>
    <p>${K.quake}</p></details>`}
  if(mode==='veg'||mode==='soil'){h+=`<details open><summary>気候区ごとの植生・土壌・暮らし（資料の対応表）</summary><table><tr><th>気候区</th><th>植生</th><th>土壌</th><th>暮らし・農業</th></tr>`+
    Object.keys(VEG_COL).map(g=>{const c=KNOW.clim[g];if(!c)return '';return `<tr><td><i class="sw" style="background:${(mode==='veg'?VEG_COL:SOIL_COL)[g]}"></i>${g}</td><td>${c[0]}</td><td>${c[2]}</td><td>${c[4]}</td></tr>`}).join('')+`</table></details>`;
    if(mode==='soil')h+=`<details><summary>帯状土壌と間帯土壌</summary><p>気候（と植生）の影響を強く受けて、気候帯に沿って分布する土壌を<b>成帯土壌</b>、気候より岩石や地形の影響が強く、帯に関係なく分布する土壌を<b>間帯土壌</b>といいます。</p><ul>${KNOW.azonal.map(a=>`<li><b>${a.n}</b>：${a.t}</li>`).join('')}</ul></details>`}
  const keys=cur.key==='world'?Object.keys(KNOW.reg):[cur.key==='anglo-america'||cur.key==='latin-america'||KNOW.reg[cur.key]?cur.key:null].filter(Boolean);
  if(OV.agri)keys.forEach(k=>{if(KNOW.reg[k])h+=card(KNOW.reg[k].agri)});
  if(OV.mine)keys.forEach(k=>{if(KNOW.reg[k])h+=card(KNOW.reg[k].mine)});
  box.innerHTML=h}
function selMask(){if(!SEL||!cur)return null;const N=cur.ALL.length,m=new Uint8Array(N);
  if(SEL.mine){const tt=MINE_RULE[SEL.kind][0];if(!tt)return null;const t=tectArr();if(!t)return null;for(let i=0;i<N;i++)m[i]=t[i]===tt?1:0;return m}
  const f=CROP_RULE[SEL.kind][0];if(!f)return null;for(let i=0;i<N;i++){if(!cur.FOC[i])continue;m[i]=f(cellStats(i))?1:0}return m}
function selectProduct(kind,isMine){if(SEL&&SEL.kind===kind&&SEL.mine===isMine){clearSel();return}
  SEL={kind,mine:isMine};SEL.mask=selMask();
  document.querySelectorAll('#ovlabels .pd').forEach(el=>{const on=el.dataset.kind===kind&&el.dataset.mine===String(isMine);el.classList.toggle('open',on);el.innerHTML=badgeInner(el.dataset.kind,el.dataset.mine==='true',PD_SIZE)+(on?'<span class="pdn">'+el.dataset.name+'</span>':'')});
  const name=isMine?MN_KIND[kind][1]:AG_KIND[kind],text=isMine?MINE_RULE[kind][1]:CROP_RULE[kind][1];
  const tt=isMine?MINE_RULE[kind][0]:0;
  const irrNote=(!isMine&&['wheat','cotton','rice','grape','cane'].includes(kind))?'川の水で灌漑できる乾燥地の大河沿い（ナイル川・インダス川・アムダリア川など）も含めています。':'';
  const note=SEL.mask?(isMine?`地図では「${TECT_NAME[tt][0]}」を光らせています。`:'地図では、このページの気温・降水量の計算から条件に合う場所を光らせています。'+irrNote):(isMine?'この鉱産物は地体構造だけでは決まらないので、地図は光らせていません。':'この産物は気候だけでは決まらないので、地図は光らせていません。');
  const box=document.getElementById('info');box.innerHTML=`<div class="ih"><span class="${badgeClass(kind,isMine)}" style="${badgeStyle(kind,isMine)}">${badgeInner(kind,isMine,22)}</span><b>${name}</b><button type="button" id="info-close">解除</button></div><p>${text}</p><p class="in">${note}</p>${statHTML(kind)}`;box.hidden=false;
  document.getElementById('info-close').onclick=clearSel;recolor()}
function clearSel(){SEL=null;document.getElementById('info').hidden=true;document.querySelectorAll('#ovlabels .pd.open').forEach(el=>{el.classList.remove('open');el.innerHTML=badgeInner(el.dataset.kind,el.dataset.mine==='true',PD_SIZE)});recolor()}

// ---- 統計（data-stats.js）：上位国の表と、国ごとの世界順位 ----
const statParse=r=>r.split(',').map(x=>{const j=x.lastIndexOf(' ');return [x.slice(0,j),+x.slice(j+1)]});
const fmtNum=v=>v>=100?Math.round(v).toLocaleString():String(v);
function statTable(e,hl){const [t,y,u,w,r]=e,rows=statParse(r),mx=rows[0][1];
  return `<div class="st"><div class="sth"><b>${t}</b><span>${y}年${w!=null?` ・ 世界計 ${fmtNum(w)}${u}`:''}</span></div><ol>${rows.map(([n,p])=>`<li${n===hl?' class="hl"':''}><span class="sn">${n}</span><span class="sb"><i style="width:${Math.max(2,p/mx*100)}%"></i></span><span class="sp">${p.toFixed(1)}%</span></li>`).join('')}</ol></div>`}
function statHTML(kind){const S=typeof STAT!=='undefined'&&STAT[kind];if(!S)return '';
  return `<details class="stat" open><summary>統計：上位国と世界に占める割合</summary>${S.map(e=>statTable(e)).join('')}<p class="src">資料『地理統計』の表より（上位の国だけ）</p></details>`}
function statRanks(name){const out={agri:[],mine:[]};if(typeof STAT==='undefined')return out;
  for(const g in STAT_GROUP)STAT_GROUP[g].forEach(k=>(STAT[k]||[]).forEach((e,j)=>{const rows=statParse(e[4]),r=rows.findIndex(x=>x[0]===name);if(r<0)return;out[g].push({k,t:e[0].replace(/（[^）]*）/g,''),y:e[1],rank:r+1,p:rows[r][1],main:j===0})}));
  for(const g in out)out[g].sort((a,b)=>a.rank-b.rank||(b.main-a.main)||b.p-a.p);return out}
function prodCard(i){const k=cellKey(i);if(!k||!CTY[k])return '';const name=CTY[k][0],R=statRanks(name),note=STAT_NOTE[name];
  const chip=x=>{const mk=MN_KIND[x.k]?'true':AG_KIND[x.k]?'false':'';return `<button type="button" class="rk${x.rank<=3?' rk1':''}"${mk?` data-k="${x.k}" data-m="${mk}"`:' disabled'} title="${x.y}年">${x.t}<b>${x.rank}位</b><small>${x.p.toFixed(1)}%</small></button>`};
  let h=`<div class="pcard"><div class="pct">${name}の産業<small>世界の上位国の表に入っているもの</small></div>`;
  const sec=(lab,a)=>a.length?`<div class="pg"><span class="pgl">${lab}</span><div class="rks">${a.map(chip).join('')}</div></div>`:'';
  h+=sec('農牧業・林業',R.agri)+sec('鉱産資源・工業',R.mine);
  if(!R.agri.length&&!R.mine.length)h+=`<p class="in">資料の上位国の表（生産・輸出入）には入っていません。</p>`;
  if(note)h+=`<p class="pnote">${note}</p>`;
  return h+'</div>'}

function buildOverlays(){while(ovGroup.children.length){const o=ovGroup.children[0];ovGroup.remove(o);o.geometry&&o.geometry.dispose()}ovLabelsEl.innerHTML='';ovLabels=[];
  const list=document.getElementById('localwinds');list.innerHTML='';list.hidden=true;document.getElementById('productlegend').hidden=true;
  if(!cur)return;const reg=cur.reg,S=regS(reg),r=S*0.0035,xs=reg.xs||1;
  if(OV.winds){const step=Math.min(15,Math.max(4,Math.round(S/11)));
    for(let lat=reg.T0-step/2;lat>reg.T1;lat-=step)for(let lon=reg.L0+step/2/xs;lon<reg.L1;lon+=step/xs){const [u,v]=windAt(lat,month),mag=Math.hypot(u,v);if(mag<0.25)continue;
      const len=step*0.38,dl=u/mag*len/xs*0.5,dt=v/mag*len*0.5,y=hAtLL(lon,lat)+S*0.012;
      const [x1,z1]=toXZ(reg,lon-dl,lat-dt),[x2,z2]=toXZ(reg,lon+dl,lat+dt);
      arrowTube([new THREE.Vector3(x1,y,z1),new THREE.Vector3((x1+x2)/2,y,(z1+z2)/2),new THREE.Vector3(x2,y,z2)],0x1E2A30,r*0.75*mag,0.8)}}
  if(OV.monsoon){const step=Math.min(15,Math.max(4,Math.round(S/11)));const done=new Set();
    for(let lat=reg.T0-step;lat>reg.T1;lat-=step)for(let lon=reg.L0+step/xs;lon<reg.L1;lon+=step/xs){const [u,v]=monsoonAt(lon,lat,month),mag=Math.hypot(u,v);if(mag<0.3)continue;
      const len=step*0.45,dl=u/mag*len/xs*0.5,dt=v/mag*len*0.5,y=hAtLL(lon,lat)+S*0.02;
      const [x1,z1]=toXZ(reg,lon-dl,lat-dt),[x2,z2]=toXZ(reg,lon+dl,lat+dt);
      arrowTube([new THREE.Vector3(x1,y,z1),new THREE.Vector3((x1+x2)/2,y,(z1+z2)/2),new THREE.Vector3(x2,y,z2)],0xE07A00,r*1.0*mag,0.95);
      const nm=fromName(u,v)+'の季節風',key=nm;if(!done.has(key)&&mag>0.6){done.add(key);addLabel(nm,new THREE.Vector3((x1+x2)/2,y+S*0.012,(z1+z2)/2),'ov monsoon')}}}
  if(OV.currents){const seen=new Set();CURRENTS.forEach(([name,warm,pl])=>{const d=densify(pl,0.5);let run=[];const runs=[];
      d.forEach(p=>{if(inReg(reg,p[0],p[1],0)){run.push(p)}else{if(run.length>2)runs.push(run);run=[]}});if(run.length>2)runs.push(run);
      runs.forEach(rn=>{const pts=rn.map(([lo,la])=>{const [x,z]=toXZ(reg,lo,la);return new THREE.Vector3(x,0.08,z)});arrowTube(pts,warm?0xD3303B:0x1F5FD0,r*1.1,0.95);
        if(!seen.has(name)||rn.length>20){seen.add(name);addLabel(name,pts[Math.floor(pts.length/2)].clone().setY(0.6),warm?'ov warm':'ov cold')}})})}
  if(OV.local){const items=[];LOCAL_WINDS.forEach(([name,a,b,desc])=>{if(!inReg(reg,a[0],a[1],1)&&!inReg(reg,b[0],b[1],1))return;
      const pts=densify([a,b],0.4).map(([lo,la],k,arr)=>{const [x,z]=toXZ(reg,lo,la),t=k/(arr.length-1);return new THREE.Vector3(x,hAtLL(lo,la)+S*0.015+Math.sin(Math.PI*t)*S*0.02,z)});
      arrowTube(pts,0x8A2BB8,r*1.2,0.95);addLabel(name,pts[0].clone().setY(pts[0].y+S*0.01),'ov local');items.push([name,desc])});
    if(items.length){list.innerHTML=items.map(([n,d])=>`<li><b>${n}</b>${d}</li>`).join('');list.hidden=false}}
  {const put=(arr,cls)=>arr.forEach(b=>{if(!inReg(reg,b.lon,b.lat,0))return;const [x,z]=toXZ(reg,b.lon,b.lat);addLabel(b.n,new THREE.Vector3(x,hAtLL(b.lon,b.lat)+S*0.02,z),cls(b))});
    if(LBL.mtn)put(KNOW.tect.belts,b=>mode==='tect'&&b.k?'belt-'+b.k:'mtnl');
    if(LBL.mtn&&mode==='tect')put(KNOW.tect.shields,b=>'shieldl')}
  if(typeof buildCountryLabels==='function')buildCountryLabels(reg,S);
  if(mode==='soil'){AZ_AREAS.forEach(a=>{if(!inReg(reg,a[1],a[2],0))return;const [x,z]=toXZ(reg,a[1],a[2]);addLabel(a[0],new THREE.Vector3(x,hAtLL(a[1],a[2])+S*0.02,z),'soill')})}
  buildHumanOverlays(reg,S,list);
  buildProducts(reg,S);
  drawLegend()}
function syncOV(){document.querySelectorAll('[data-ov]').forEach(b=>b.setAttribute('aria-pressed',!!OV[b.dataset.ov]));
  if(typeof updateLayerBar==='function')updateLayerBar();
  document.getElementById('monthrow').hidden=!(mode==='temp'||mode==='prec'||OV.winds||OV.monsoon)}
document.querySelectorAll('[data-ov]').forEach(b=>b.onclick=()=>{const k=b.dataset.ov;OV[k]=!OV[k];syncOV();buildOverlays();if(k==='shield'||k==='border')recolor();else renderKnow();if(k==='agri'||k==='mine')renderKinfo()});

function resetView(){if(!cur)return;const reg=cur.reg;
  if(flat){const w=(reg.L1-reg.L0)*(reg.xs||1),h=reg.T0-reg.T1,t=Math.tan(21*Math.PI/180),d=Math.max(h/2/t,w/2/(t*W/H))*1.04;
    ctl.maxDistance=Math.max(150,d*1.6);ctl.target.set(0,0,0);cam.position.set(0,d,d*0.0005);ctl.update();return}ctl.maxDistance=Math.max(150,Math.max((reg.L1-reg.L0)*(reg.xs||1),reg.T0-reg.T1)*2);if(reg.cam){cam.position.set(...reg.cam);ctl.target.set(...reg.target)}else{const S=Math.max((reg.L1-reg.L0)*(reg.xs||1)*0.75,reg.T0-reg.T1);cam.position.set(0,0.95*S,1.05*S);ctl.target.set(0,0,S*0.03)}
  // 縦長の画面では横がはみ出すので、元の比率（約1.8:1）より縦長なら少し引いて全体を入れる
  const ra=Math.min(1.8,(reg.L1-reg.L0)*(reg.xs||1)/(reg.T0-reg.T1)),k=Math.min(1.8,Math.max(1,Math.pow(ra/(W/H),0.85)));if(k>1){cam.position.sub(ctl.target).multiplyScalar(k).add(ctl.target)}ctl.update()}
function showRegion(key){key=ALIAS[key]||key;if(!REGIONS[key])key=DEFAULT_REGION;
  document.querySelectorAll('[data-region]').forEach(b=>{const on=b.dataset.region===key;b.setAttribute('aria-pressed',on);if(on){const sc=b.parentElement;if(sc.scrollWidth>sc.clientWidth)sc.scrollTo({left:b.offsetLeft-sc.clientWidth/2+b.offsetWidth/2,behavior:'smooth'})}});
  if(!world)return;
  statusEl.hidden=false;statusEl.textContent='計算中…';
  setTimeout(()=>{try{
    R=REGIONS[key].Rres||4;
    while(group3.children.length)group3.remove(group3.children[0]);labelsEl.innerHTML='';pins=[];
    cur=compute(key);applyRelief(cur);const reg=cur.reg;group3.add(cur.mesh);
    const hasPd=PRODUCT_REGIONS.has(key);document.getElementById('ov-agri').hidden=!hasPd;document.getElementById('ov-mine').hidden=!hasPd;
    const ethOK=['world','anglo-america','latin-america','oceania'].includes(key);document.getElementById('m-eth').hidden=!ethOK;if(mode==='eth'&&!ethOK){mode='lang';syncModes()}HSEL=null;
    SEL=null;document.getElementById('info').hidden=true;if(false){mode='koppen';document.querySelectorAll('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.mode==='koppen'))}
    reg.pins.forEach(p=>{const i=idx(p[1],p[2]),[x,z]=toXZ(reg,p[1],p[2]),y=Math.max(0,i<0?0:cur.HH[i])*EXf();
      const s=new THREE.Mesh(new THREE.SphereGeometry(0.45,14,10),new THREE.MeshBasicMaterial({color:0x2C2C2A}));s.position.set(x,y+0.9,z);s.visible=lblOn('city');group3.add(s);
      const el=document.createElement('span');el.textContent=p[0];el.dataset.lon=p[1];el.dataset.lat=p[2];labelsEl.appendChild(el);pins.push([s.position,el,s])});
    marker=new THREE.Mesh(new THREE.ConeGeometry(0.55,1.5,12),new THREE.MeshBasicMaterial({color:0xD85A30}));marker.rotation.x=Math.PI;marker.visible=false;group3.add(marker);
    resetView();
    recolor();buildOverlays();if(typeof pendingFocus!=='undefined'&&pendingFocus){const f=pendingFocus;pendingFocus=null;focusOn(f)}else{probe(...reg.start);if(typeof hidePopup==='function')hidePopup()}statusEl.hidden=true}catch(e){statusEl.textContent='計算に失敗しました：'+e.message}},30)}

const regionsEl=document.getElementById('regions');REGION_LIST.forEach(([k,label])=>{const b=document.createElement('button');b.id='r-'+k;b.dataset.region=k;b.textContent=label;b.setAttribute('aria-pressed','false');regionsEl.appendChild(b)});
document.querySelectorAll('[data-region]').forEach(b=>b.onclick=()=>{if(location.hash!=='#'+b.dataset.region)location.hash=b.dataset.region;else showRegion(b.dataset.region)});
window.addEventListener('hashchange',()=>showRegion(location.hash.slice(1)));
document.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
// 2D/3Dの切り替え：2Dでは高さを0にして真上から見る（色はライトの陰影なし）。1本指（マウスは左ドラッグ）で移動
function applyRelief(c){if(c.flatState===flat)return;const pos=c.geo.attributes.position;for(let i=0;i<pos.count;i++)pos.setY(i,flat?0:c.HH[i]*c.reg.EX);pos.needsUpdate=true;c.geo.computeVertexNormals();c.geo.computeBoundingSphere();c.mesh.material=flat?c.mesh.userData.bas:c.mesh.userData.lam;c.flatState=flat}
function syncDim(){const b=document.getElementById('dim-toggle');b.textContent=flat?'3D':'2D';b.title=flat?'立体（3D）で見る':'平面の地図（2D）で見る';b.setAttribute('aria-pressed',flat);
  ctl.enableRotate=!flat;
  ctl.mouseButtons=flat?{LEFT:THREE.MOUSE.PAN,MIDDLE:THREE.MOUSE.DOLLY,RIGHT:THREE.MOUSE.PAN}:{LEFT:THREE.MOUSE.PAN,MIDDLE:THREE.MOUSE.DOLLY,RIGHT:THREE.MOUSE.ROTATE};
  ctl.touches=flat?{ONE:THREE.TOUCH.PAN,TWO:THREE.TOUCH.DOLLY_PAN}:{ONE:THREE.TOUCH.PAN,TWO:THREE.TOUCH.DOLLY_ROTATE};
  document.getElementById('stage').classList.toggle('flat',flat)}
function setFlat(v){flat=v;try{localStorage.setItem('chishi-2d',v?'1':'0')}catch(e){}syncDim();if(!cur)return;applyRelief(cur);
  pins.forEach(([p,el,s])=>{const lon=+el.dataset.lon,lat=+el.dataset.lat;s.position.y=hAtLL(lon,lat)+0.9});
  if(marker&&selected){const i=idx(...selected);if(i>=0)marker.position.y=Math.max(0,cur.HH[i])*EXf()+1.3}
  resetView();buildOverlays()}
document.getElementById('dim-toggle').onclick=()=>setFlat(!flat);syncDim();
let borderAuto=false,lastMtnMode=null;
function syncModes(){document.querySelectorAll('[data-mode]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.mode===mode));
  const hum=HUMAN_MODES.includes(mode);
  document.getElementById('ov-shield').hidden=mode!=='tect';if(mode!=='tect')OV.shield=false;
  document.getElementById('subtitle').textContent=hum?'人口・宗教・言語の分布を国ごとに塗り分け、共通テスト・センター試験の過去問で問われた知識をまとめています':'風と雨の仕組みから気温・降水量を計算し、ケッペンの式で塗り分けています';
  document.getElementById('chartbox').open=!hum;
  if(hum&&!borderAuto){borderAuto=true;OV.border=true}
  // 山脈名：地形・地体構造のモードに入ったときは表示、ほかのモードに移ったときは隠す（「名前」メニューでいつでも切り替えられる）
  const mt=mode==='terrain'||mode==='tect';if(lastMtnMode!==mt){lastMtnMode=mt;LBL.mtn=mt;if(typeof syncLabels==='function')syncLabels()}
  syncOV()}
function setMode(m){mode=m;HSEL=null;syncModes();buildOverlays();recolor();if(typeof refreshPopup==='function')refreshPopup()}
{const hint=document.getElementById('hint');ren.domElement.addEventListener('pointerdown',()=>setTimeout(()=>hint.classList.add('fade'),4000),{once:true})}

const slider=document.getElementById('month'),out=document.getElementById('month-out'),play=document.getElementById('play');
function setMonth(m){month=m;slider.value=m+1;out.textContent=(m+1)+'月';if(mode==='temp'||mode==='prec')recolor();if(OV.winds||OV.monsoon)buildOverlays()}
syncModes();
slider.oninput=()=>setMonth(+slider.value-1);
play.onclick=()=>{if(timer){clearInterval(timer);timer=null;play.textContent='▶';play.setAttribute('aria-label','月を再生')}else{if(mode!=='temp'&&mode!=='prec')setMode('prec');timer=setInterval(()=>setMonth((month+1)%12),700);play.textContent='❚❚';play.setAttribute('aria-label','一時停止')}};

let down=null;const ray=new THREE.Raycaster(),ndc=new THREE.Vector2();
ren.domElement.addEventListener('pointerdown',e=>down=[e.clientX,e.clientY]);
ren.domElement.addEventListener('pointerup',e=>{if(!down||!cur)return;if(Math.hypot(e.clientX-down[0],e.clientY-down[1])>6)return;
  const rc=ren.domElement.getBoundingClientRect();ndc.set((e.clientX-rc.left)/rc.width*2-1,-(e.clientY-rc.top)/rc.height*2+1);ray.setFromCamera(ndc,cam);
  const hit=ray.intersectObject(cur.mesh)[0];if(hit)probe(hit.point.x/(cur.reg.xs||1)+(cur.reg.L0+cur.reg.L1)/2,(cur.reg.T0+cur.reg.T1)/2-hit.point.z,{popup:true})});

const v=new THREE.Vector3();
function loop(){requestAnimationFrame(loop);ctl.update();clampView();ren.render(scene,cam);
  pins.forEach(([p,el])=>{v.copy(p).project(cam);el.style.left=((v.x+1)/2*W)+'px';el.style.top=((1-v.y)/2*H)+'px';el.hidden=!lblOn('city')||v.z>=1});
  ovLabels.forEach(([p,el])=>{v.copy(p).project(cam);el.style.left=((v.x+1)/2*W)+'px';el.style.top=((1-v.y)/2*H)+'px';el.hidden=v.z>=1||!lblOn(el.dataset.cat||'note')});
  ovGroup.visible=!mapOnly;if(marker)marker.visible=!!selected&&!mapOnly;pins.forEach(p=>p[2].visible=lblOn('city'));
  if(typeof placePopup==='function')placePopup();
  cullLabels()}
const PRI={local:0,cold:1,warm:1,monsoon:2,holy:1,mig:1,areal:2,cityl:3};
function cullLabels(){const placed=[];
  pins.forEach(([p,el])=>{if(el.hidden)return;const x=parseFloat(el.style.left),y=parseFloat(el.style.top),w=el.offsetWidth,h=el.offsetHeight;placed.push([x-w/2,y-1.5*h,x+w/2,y-0.5*h])});
  ovLabels.filter(([p,el])=>el.tagName==='SPAN').map(([p,el])=>el).sort((a,b)=>(PRI[a.className.split(' ')[1]]??3)-(PRI[b.className.split(' ')[1]]??3)).forEach(el=>{
    if(el.hidden)return;const x=parseFloat(el.style.left),y=parseFloat(el.style.top),w=el.offsetWidth+4,h=el.offsetHeight+2,r=[x-w/2,y-h/2,x+w/2,y+h/2];
    const hit=placed.some(q=>r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]);el.style.visibility=hit?'hidden':'visible';if(!hit)placed.push(r)});
  if(cur&&cur.key==='world')ovLabels.forEach(([p,el])=>{if(el.tagName!=='BUTTON'||el.hidden)return;if(el.classList.contains('open')){el.style.visibility='visible';return}
    const x=parseFloat(el.style.left),y=parseFloat(el.style.top),w=el.offsetWidth,h=el.offsetHeight,r=[x-w/2,y-h/2,x+w/2,y+h/2];
    const hit=placed.some(q=>r[0]<q[2]&&r[2]>q[0]&&r[1]<q[3]&&r[3]>q[1]);el.style.visibility=hit?'hidden':'visible';if(!hit)placed.push(r)});
  else ovLabels.forEach(([p,el])=>{if(el.tagName==='BUTTON')el.style.visibility='visible'})}
loop();
new ResizeObserver(()=>{W=stage.clientWidth;H=stage.clientHeight;ren.setSize(W,H);cam.aspect=W/H;cam.updateProjectionMatrix()}).observe(stage);
const mq=window.matchMedia('(prefers-color-scheme: dark)');if(mq.addEventListener)mq.addEventListener('change',()=>{if(cur&&selected)probe(...selected)});

const getJSON=u=>fetch(u).then(r=>{if(!r.ok)throw new Error('HTTP '+r.status);return r.json()});
getJSON('countries-50m.json').catch(()=>getJSON('https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-50m.json')).then(w=>{world=w;initCountries();if(!(typeof applyLink==='function'&&applyLink()))showRegion(location.hash.slice(1)||DEFAULT_REGION)})
  .catch(e=>{statusEl.textContent='地図データを読み込めませんでした（'+e.message+'）。ページを再読み込みしてください'});
