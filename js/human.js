// 人口・民族・宗教モードの処理（国の塗り分け、人口密度の推定、凡例、国のカード、まとめ、人の移動の矢印）
let FEATS=null,FKEY=null,CDENS={},HSEL=null;

// 国の形と、地図データの国 → CTY のキーの対応。面積から人口密度を出す
function initCountries(){
  FEATS=topojson.feature(world,world.objects.countries).features;
  FKEY=FEATS.map(f=>{const nm=f.properties&&f.properties.name,k=CTY_ALIAS[nm]||f.id||nm;return CTY[k]?k:null});
  const area={};FEATS.forEach((f,j)=>{const k=FKEY[j];if(!k)return;let a=d3.geoArea(f);if(a>2*Math.PI)a=4*Math.PI-a;area[k]=(area[k]||0)+a*6371*6371});
  CDENS={};for(const k in area)CDENS[k]=CTY[k][1]*1e6/area[k]}

// マスごとの国（地図データの番号+1）。キャンバスに国ごとに違う色で塗って読み取る。境目のにじみは検算用の色で見分けて、近くのマスで埋める
function countryRaster(c){if(c.CID||!FEATS)return;const reg=c.reg,GW=c.GW,GH=c.GH;
  const cv=document.createElement('canvas');cv.width=GW;cv.height=GH;const ctx=cv.getContext('2d',{willReadFrequently:true});
  const proj=d3.geoEquirectangular().scale(c.RES*180/Math.PI).translate([-reg.L0*c.RES,reg.T0*c.RES]),path=d3.geoPath(proj,ctx);
  const chk=n=>[(n*67+13)%256,(n*151+101)%256];
  FEATS.forEach((f,j)=>{if(!FKEY[j])return;const n=j+1,[g,b]=chk(n);ctx.fillStyle=`rgb(${n},${g},${b})`;ctx.beginPath();path(f);ctx.fill()});
  const d=ctx.getImageData(0,0,GW,GH).data,N=GW*GH,id=new Int16Array(N);
  for(let i=0;i<N;i++){const n=d[i*4];if(d[i*4+3]<250||!n)continue;const [g,b]=chk(n);if(d[i*4+1]===g&&d[i*4+2]===b)id[i]=n}
  for(let pass=0;pass<4;pass++){let left=0;const nx=id.slice();
    for(let i=0;i<N;i++){if(id[i]||!c.ALL[i])continue;const r=Math.floor(i/GW),q=i%GW,cnt={};let best=0,bn=0;
      for(const [dr,dq] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const rr=r+dr,qq=q+dq;if(rr<0||qq<0||rr>=GH||qq>=GW)continue;const v=id[rr*GW+qq];if(!v)continue;cnt[v]=(cnt[v]||0)+1;if(cnt[v]>bn){bn=cnt[v];best=v}}
      if(best)nx[i]=best;else left++}
    id.set(nx);if(!left)break}
  const CE=new Uint8Array(N);
  for(let r=0;r<GH;r++)for(let q=0;q<GW;q++){const i=r*GW+q;if(!id[i]||!c.ALL[i])continue;
    if((q+1<GW&&id[i+1]&&id[i+1]!==id[i])||(r+1<GH&&id[i+GW]&&id[i+GW]!==id[i]))CE[i]=1}
  c.CID=id;c.CEDGE=CE;
  // 国の中の地域差（AREAS）を各マスに割り当てる
  const AR=new Int8Array(N);
  AREAS.forEach((a,ai)=>{let lo0,lo1,la0,la1;if(a.c){lo0=a.c[0]-a.c[2];lo1=a.c[0]+a.c[2];la0=a.c[1]-a.c[3];la1=a.c[1]+a.c[3]}else{lo0=Math.min(...a.p.map(p=>p[0]));lo1=Math.max(...a.p.map(p=>p[0]));la0=Math.min(...a.p.map(p=>p[1]));la1=Math.max(...a.p.map(p=>p[1]))}
    const q0=Math.max(0,Math.floor((lo0-reg.L0)*c.RES)),q1=Math.min(GW-1,Math.ceil((lo1-reg.L0)*c.RES)),r0=Math.max(0,Math.floor((reg.T0-la1)*c.RES)),r1=Math.min(GH-1,Math.ceil((reg.T0-la0)*c.RES));
    for(let r=r0;r<=r1;r++)for(let q=q0;q<=q1;q++){const i=r*GW+q;if(!id[i])continue;if(a.in&&!a.in.includes(FKEY[id[i]-1]))continue;
      const lon=reg.L0+q/c.RES,lat=reg.T0-r/c.RES;let hit;if(a.c){const dx=(lon-a.c[0])/a.c[2],dy=(lat-a.c[1])/a.c[3];hit=dx*dx+dy*dy<=1}else hit=inPoly(lon,lat,a.p);if(hit)AR[i]=ai+1}});
  c.AREA=AR}

function cellKey(i){const n=cur.CID&&cur.CID[i];return n?FKEY[n-1]:null}
function cellArea(i){const a=cur.AREA&&cur.AREA[i];return a?AREAS[a-1]:null}

// 人口密度の推定：国の人口密度（人口÷面積）を、国の中で「住みやすさ」に比例して配分する。
// 住みやすさ＝気候区（このページの計算）×標高×高緯度×（大都市・人口の集まる平野の近さ）。灌漑できる乾燥地の大河沿いも高くする。
const SUIT={Af:0.25,Am:0.6,Aw:0.7,BW:0.03,BS:0.3,Cfa:1.3,Cfb:1,Cs:1,Cw:1.2,Df:0.45,Dw:0.2,ET:0.01,EF:0.002};
function suitAt(i){const reg=cur.reg,lon=reg.L0+(i%cur.GW)/R,lat=reg.T0-Math.floor(i/cur.GW)/R,g=group(cur.KK[i]);let s=SUIT[g]??0.5;
  if(g==='BW'||g==='BS'){if(irrigAt(lon,lat))s=g==='BW'?2.5:2}
  const h=Math.max(0,cur.HH[i]),a=Math.abs(lat);
  s*=a<25?Math.exp(-Math.max(0,h-2600)/900):Math.exp(-h/1800);
  if(a>55)s*=Math.exp(-(a-55)/4);
  const cl=Math.cos(lat*Math.PI/180);let b=0;
  for(const [,lo,la,p] of CITIES){const dx=(lon-lo)*cl,dy=lat-la,d2=dx*dx+dy*dy;if(d2<6)b+=Math.log10(p*10)*1.5*Math.exp(-d2/0.3)}
  for(const [lo,la,rx,ry,k] of POP_CORES){const dx=(lon-lo)/rx,dy=(lat-la)/ry,d2=dx*dx+dy*dy;if(d2<9)b+=k*Math.exp(-d2)}
  return s*(1+b)}
function popArr(){if(cur.PD)return cur.PD;countryRaster(cur);const N=cur.ALL.length,S=new Float32Array(N),sum={},cnt={},PD=new Float32Array(N);
  for(let i=0;i<N;i++){if(!cur.FOC[i])continue;const k=cellKey(i);if(!k)continue;const s=Math.pow(suitAt(i),1.4);S[i]=s;sum[k]=(sum[k]||0)+s;cnt[k]=(cnt[k]||0)+1}
  for(let i=0;i<N;i++){const k=S[i]?cellKey(i):null;if(!k)continue;PD[i]=CDENS[k]*S[i]/(sum[k]/cnt[k])}
  return cur.PD=PD}
const popColor=d=>{if(!(d>0))return[214,210,200];const t=Math.pow(Math.min(1,Math.max(0,Math.log10(Math.max(0.3,d))+0.5)/3.6),1.5);return rgb(d3.interpolateYlOrRd(0.03+0.97*t))};

// マスの値（区分のキー）
function humanKey(i){const k=cellKey(i);if(!k)return null;const c=CTY[k],a=cellArea(i);
  if(mode==='relig')return (a&&a.rel)||c[2];
  if(mode==='lang')return (a&&a.lang)||c[3];
  if(mode==='eth')return (a&&a.eth&&c[5])?a.eth:(c[5]||null);
  if(mode==='growth')return c[6];
  return null}
const HCAT={relig:RELIG,lang:LANG,eth:ETH,growth:STAGE};
function humanColor(i){if(mode==='pop')return popColor(popArr()[i]);const key=humanKey(i),T=HCAT[mode];if(!key||!T[key])return mode==='eth'?[222,219,211]:[200,197,190];return rgb(T[key][1])}
function humanMatch(i){if(!HSEL)return true;if(mode==='pop'){const d=popArr()[i];return d>=HSEL.lo&&d<HSEL.hi}return humanKey(i)===HSEL.key}

// 凡例
function humanLegend(L){const T=HCAT[mode];let h='';const counts={};
  if(mode==='pop'){const bins=[[0,1,'1人/km²未満'],[1,10,'1〜10'],[10,50,'10〜50'],[50,100,'50〜100'],[100,300,'100〜300'],[300,1000,'300〜1000'],[1000,1e9,'1000以上']];
    h=bins.map(b=>{const on=HSEL&&HSEL.lo===b[0];return `<span class="row" role="button" tabindex="0" data-lo="${b[0]}" data-hi="${b[1]}" style="cursor:pointer;${on?'font-weight:700':''}"><i style="background:rgb(${popColor(Math.sqrt(Math.max(0.3,b[0])*Math.min(3000,b[1])))})"></i>${b[2]}${b[0]?'人/km²':''}</span>`}).join('');
    h+='<span class="lnote">国の人口密度（人口÷面積）を、気候・標高・大都市からの距離で国内に配分した推定値。国境をまたぐと急に色が変わることがあります。凡例をタップすると、その範囲だけを光らせます。</span>';L.className='legend list';L.innerHTML=h;
    L.querySelectorAll('[data-lo]').forEach(el=>el.onclick=()=>{const lo=+el.dataset.lo,hi=+el.dataset.hi;HSEL=(HSEL&&HSEL.lo===lo)?null:{lo,hi};recolor()});return}
  countryRaster(cur);
  const pc={};for(let i=0;i<cur.ALL.length;i++){if(!cur.FOC[i]||cur.EDGE[i])continue;const k=humanKey(i);if(k){counts[k]=(counts[k]||0)+1;const id=k+'|'+cellKey(i);pc[id]=(pc[id]||0)+1}}
  const seen={};for(const id in pc){if(pc[id]<3)continue;const k=id.split('|')[0];(seen[k]=seen[k]||new Set()).add(id)}
  h=Object.keys(T).filter(k=>seen[k]).map(k=>{const on=HSEL&&HSEL.key===k;return `<span class="row" role="button" tabindex="0" data-k="${k}" style="cursor:pointer;${on?'font-weight:700':''}"><i style="background:${T[k][1]}"></i>${T[k][0]}<span class="cnt">${seen[k].size}か国</span></span>`}).join('');
  const notes={relig:'国の中で最も多い宗教（主な地域差は別の色で重ねています）。聖地を地図に表示。',lang:'国の中で最も多く話される言語の系統（語族・語派）。公用語ではなく、住民の母語で塗っています。',eth:'南北アメリカ・オセアニアの国の、最も多い住民の集団。灰色はこのモードの対象外。',growth:'自然増加率（出生率−死亡率）の段階。国ごとのおおまかな区分（2020年代前半）。'};
  h+=`<span class="lnote">${notes[mode]}凡例をタップすると、その区分だけを光らせます。</span>`;
  L.className='legend list';L.innerHTML=h;
  L.querySelectorAll('[data-k]').forEach(el=>el.onclick=()=>{const k=el.dataset.k;HSEL=(HSEL&&HSEL.key===k)?null:{key:k};recolor();renderKnow()})}

// 文中の {2018} を出題年の小さな印にする
// 過去問道場の場所。年号の印をタップすると、ここでその問題が開く。道場を別のURLに置いたら書き換える
const DOJO_URL='https://sumocreate-tech.github.io/chiri-do-jo/index.html/';
// 文中の {2018-4-3} を出題年の印（道場へのリンク）にする。{2018-4}＝大問、{2018}＝年度だけ
function dojoHref(y,d,q){return DOJO_URL+'#'+(q?'q='+y+'-'+d+'-'+q:d?'d='+y+'-'+d:'y='+y)}
function yrs(s){return (s||'').replace(/\{(\d{4})(?:-(\d+))?(?:-(\d+))?\}/g,(m,y,d,q)=>{const w=q?`${y}年 第${d}問 問${q}`:d?`${y}年 第${d}問`:`${y}年`;
  return `<a class="yr" href="${dojoHref(y,d,q)}" target="_blank" title="${w}の過去問で出題（タップで過去問道場が開きます）">${y}</a>`})}
function fmtPopJ(m){const man=Math.round(m*100);if(man>=10000){const oku=Math.floor(man/10000),rest=Math.round((man%10000)/100)*100;return oku+'億'+(rest?rest+'万':'')+'人'}return man.toLocaleString()+'万人'}
const PYR={fuji:[[1,.86,.74,.62,.5,.38,.27,.17,.08],null,'富士山型（ピラミッド型）'],fuji2:[[.82,.84,.8,.72,.6,.48,.36,.24,.12],null,'富士山型→釣鐘型'],bell:[[.66,.7,.73,.74,.72,.66,.56,.42,.24],null,'釣鐘型'],pot:[[.46,.52,.6,.7,.78,.82,.8,.68,.44],null,'つぼ型'],
  gulf:[[.36,.36,.44,1,1,.8,.36,.14,.05],[.34,.34,.4,.46,.42,.32,.22,.11,.05],'働き盛りの男性が突出（外国人労働者）']};
function pyrSVG(t){const p=PYR[t];if(!p)return '';const [m,f]=p,ww=p[1]?f:m,n=m.length,W=64,Hh=44,bh=Hh/n,cx=W/2;let s='';
  m.forEach((w,j)=>{const y=Hh-(j+1)*bh;s+=`<rect x="${cx-w*30}" y="${y+0.5}" width="${w*30}" height="${bh-1}" fill="#5B8DB8"/><rect x="${cx}" y="${y+0.5}" width="${ww[j]*30}" height="${bh-1}" fill="#D9758A"/>`});
  return `<svg width="${W}" height="${Hh}" viewBox="0 0 ${W} ${Hh}" aria-hidden="true">${s}</svg>`}

// 国のカード（地点をタップしたとき）
function countryCard(i){const k=cellKey(i);if(!k)return '<p class="in">国のデータがありません</p>';const c=CTY[k],a=cellArea(i);
  const dens=CDENS[k],est=mode==='pop'?popArr()[i]:0;
  const sw=(T,key)=>T[key]?`<i style="background:${T[key][1]}"></i>${T[key][0]}`:'';
  const st=STAGE[c[6]],pyr=c[8]||st[3];
  let h=`<div class="ccard"><div class="cname">${c[0]}<small>人口 ${fmtPopJ(c[1])}${dens?` ・ 人口密度 ${dens<10?dens.toFixed(1):Math.round(dens)}人/km²`:''}</small></div>`;
  if(mode==='pop'&&est)h+=`<p class="in" style="margin:0;font-size:12.5px;color:var(--muted)">この地点の推定：約${est<10?est.toFixed(1):Math.round(est)}人/km²</p>`;
  if(a&&a.t)h+=`<p class="area"><b>${a.n}</b>：${yrs(a.t)}</p>`;
  h+=`<dl><dt>宗教</dt><dd>${sw(RELIG,(a&&a.rel)||c[2])}${a&&a.rel&&a.rel!==c[2]?`<span class="in" style="color:var(--muted);font-size:12px">（国全体では${RELIG[c[2]][0]}）</span>`:''}</dd>`;
  h+=`<dt>言語</dt><dd>${c[4]}</dd><dt>系統</dt><dd>${sw(LANG,(a&&a.lang)||c[3])}</dd>`;
  if(c[5])h+=`<dt>住民</dt><dd>${sw(ETH,(a&&a.eth)||c[5])}</dd>`;
  h+=`<dt>人口</dt><dd><span class="pyr">${pyrSVG(pyr)}<span>自然増加率 ${st[0]}<br>${PYR[pyr][2]}</span></span></dd></dl>`;
  if(c[7])h+=`<p class="cnote">${yrs(c[7])}</p>`;
  return h+'</div>'}

// 地図に重ねる名前・矢印
function buildHumanOverlays(reg,S,list){const lab=(n,lon,lat,cls,color)=>{if(!inReg(reg,lon,lat,0))return;{const i=idx(lon,lat);if(i<0||!cur.FOC[i])return}const [x,z]=toXZ(reg,lon,lat);addLabel(n,new THREE.Vector3(x,hAtLL(lon,lat)+S*0.02,z),cls);if(color)ovLabels[ovLabels.length-1][1].style.color=color};
  if(mode==='relig'){HOLY.forEach(h=>lab('✦'+h[0],h[1],h[2],'ov holy',RELIG[h[3]]?RELIG[h[3]][1]:null));AREAS.forEach(a=>{if(a.rel&&a.lab)lab(a.n,a.lab[0],a.lab[1],'ov areal')})}
  if(mode==='lang'){AREAS.forEach(a=>{if(a.lang&&a.lab)lab(a.n,a.lab[0],a.lab[1],'ov areal')});LANG_LABELS.forEach(l=>lab(l[0],l[1],l[2],'ov areal'))}
  if(mode==='eth'){ETH_LABELS.forEach(l=>lab(l[0],l[1],l[2],'ov areal'));AREAS.forEach(a=>{if(a.eth&&a.lab)lab(a.n,a.lab[0],a.lab[1],'ov areal')})}
  if(OV.city){const big=cur.key==='world'?10:0;CITIES.forEach(c=>{if(c[3]>=big)lab(c[0],c[1],c[2],'ov cityl')})}
  if(OV.mig){const items=[],done=new Set(),r=S*0.0035*(cur.key==='world'?0.45:0.9);
    MIG.forEach(m=>{const pts=m.p;if(cur.key!=='world'&&!(inReg(reg,pts[0][0],pts[0][1],3)&&inReg(reg,pts[pts.length-1][0],pts[pts.length-1][1],3)))return;
      const col=MIG_KIND[m.k][1],d=densify(pts,0.8),L=d.length;
      const p3=d.map(([lo,la],k)=>{const [x,z]=toXZ(reg,lo,la),t=k/(L-1);return new THREE.Vector3(x,hAtLL(lo,la)*0.3+S*0.01+Math.sin(Math.PI*t)*S*0.025,z)});
      arrowTube(p3,new THREE.Color(col).getHex(),r,0.9);
      if(!done.has(m.n)){done.add(m.n);const mid=p3[Math.floor(L*0.45)].clone();mid.y+=S*0.012;addLabel(m.n,mid,'ov mig');ovLabels[ovLabels.length-1][1].style.color=col;items.push(m)}});
    if(items.length){list.innerHTML=items.map(m=>`<li><span class="mk" style="background:${MIG_KIND[m.k][1]}"></span><span class="mn">${m.n}</span>${yrs(MIG.find(x=>x.n===m.n&&x.t)?.t||'')}</li>`).join('')+`<li style="color:var(--muted);font-size:12px">${Object.values(MIG_KIND).map(v=>`<span class="mk" style="background:${v[1]}"></span>${v[0]}`).join('　')}</li>`;list.hidden=false}}}

// まとめ
function humanKnow(){const S=KNOW_H.sec,card=(a,open,tag)=>`<details${open?' open':''}><summary>${a[0]}${tag?`<span class="tag">${tag}</span>`:''}</summary><p>${yrs(a[1])}</p><ul>${a[2].map(x=>'<li>'+yrs(x)+'</li>').join('')}</ul></details>`;
  let h='';const r=KNOW_H.reg[cur.key];
  const bymode={pop:['pop','city'],growth:['trans','pop'],relig:['relig','religlife'],lang:['lang','ethlang'],eth:['newworld','ethlang']}[mode]||[];
  if(r)h+=card(r,true,'この地域');
  bymode.forEach((s,j)=>{h+=card(S[s],j===0&&!r,'まとめ')});
  if(OV.mig)h+=card(S.mig,true,'人の移動');
  if(HSEL&&HSEL.key&&HCAT[mode]&&HCAT[mode][HSEL.key]){const t=HCAT[mode][HSEL.key];h=`<details open><summary><i class="sw" style="background:${t[1]}"></i>${t[0]}<span class="tag">選択中</span></summary><p>${yrs(t[2])}</p></details>`+h}
  h+=`<p class="note">年号の印（<span class="yr">2018</span>など）は、その内容が出題された過去問の年度です（2016〜2020年はセンター試験、2021年以降は共通テスト）。タップすると過去問道場でその問題が開きます。</p>`;
  return h}
