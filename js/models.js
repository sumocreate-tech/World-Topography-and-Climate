// 地形・気候モデル（地域ごとの標高と月別の気温・降水量の近似式、ケッペン区分）
function sq(x){return x*x}
function g(x,y,cx,cy,sx,sy){return Math.exp(-(sq(x-cx)/sx+sq(y-cy)/sy))}
function sig(x){return 1/(1+Math.exp(-x))}
function ridge(x,y,x1,y1,x2,y2,w,h){const dx=x2-x1,dy=y2-y1,L=dx*dx+dy*dy;let t=((x-x1)*dx+(y-y1)*dy)/L;t=Math.max(0,Math.min(1,t));return h*Math.exp(-(sq(x-x1-t*dx)+sq(y-y1-t*dy))/(w*w))}
function lerpT(t,x){if(x>=t[0][0])return t[0][1];for(let i=1;i<t.length;i++){if(x>=t[i][0]){const a=t[i-1],b=t[i],k=(x-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*k}}return t[t.length-1][1]}

const SA_AX=[[12,-72],[8,-73.5],[4,-75.5],[0,-78],[-5,-79],[-10,-76.5],[-15,-71],[-18,-68.5],[-22,-67.5],[-27,-68.5],[-33,-69.9],[-38,-71],[-42,-71.8],[-47,-73],[-52,-73],[-55,-69]];
const SA_PK=[[12,2600],[6,2900],[0,3300],[-8,3900],[-15,4000],[-22,4000],[-30,4500],[-33,4700],[-38,2200],[-45,1600],[-50,1500],[-55,900]];
const SA_WD=[[12,1.3],[0,1.1],[-10,1.3],[-15,2.5],[-21,2.7],[-25,1.7],[-30,0.8],[-33,0.55],[-36,0.7],[-40,0.9],[-55,0.8]];
const SA={
  L0:-82,L1:-34,T0:13,T1:-56,EX:0.00065,focus:null,pins:[],start:[-58.4,-34.6],
  elev(lon,lat){const ax=lerpT(SA_AX,lat),d=lon-ax,w=lerpT(SA_WD,lat),pw=(lat<-13&&lat>-24)?4:2;
    let h=lerpT(SA_PK,lat)*Math.exp(-Math.pow(Math.abs(d)/w,pw));
    h+=750*g(lon,lat,-46,-16,55,45)+1000*g(lon,lat,-45,-22.3,2.5,0.8)+1300*g(lon,lat,-62,5,8,4)+ridge(lon,lat,-75.5,2,-72.5,7.5,0.5,1350)+500*g(lon,lat,-47,-23,4,1.5)+500*g(lon,lat,-64.5,-31.5,1.5,6)+600*g(lon,lat,-50,-26,6,4)-150*g(lon,lat,-62,-4,150,20);
    if(lat<-38&&d>0)h+=Math.max(0,750*(1-d/11));
    return h+70+35*Math.sin(lon*1.7)*Math.cos(lat*1.3)+25*Math.sin(lon*4.1+lat*3.3)},
  cell(lon,lat,D){const dc=Math.min(D.dE,D.dW,D.dN,D.dS),ax=lerpT(SA_AX,lat),east=lon>ax,a=Math.abs(lat);
    let h=this.elev(lon,lat);h=20+(h-20)*Math.min(1,(dc+0.3)/1.5);const H=Math.max(0,h);
    const sant=4*sig((-46-lat)/2),cold=(!east)?Math.exp(-D.dW/1.5)*sig((lat+36)/1.5)*sig((-4-lat)/1):0;
    const Ta=27-0.25*Math.max(0,a-10)-0.006*sq(Math.max(0,a-10))+sant-6*cold-0.0055*H+1.2*sig((lat-3)/1)*sig((13-lat)/1)+1.5*Math.exp(-D.dE/2)*sig((lat+30)/2)*sig((-5-lat)/2);
    let amp=1+0.25*Math.max(0,a-10);if(a>45)amp=Math.max(5.5,Math.min(amp,7-0.3*(a-45)));amp*=0.75+0.25*Math.min(1,dc/5);if(cold>0)amp*=1-0.3*cold;
    const T=[],P=[],yung=lat>-25?Math.exp(-sq((lon-ax-1.2)/1.0)):0;
    for(let m=0;m<12;m++){const s=Math.cos(2*Math.PI*m/12),sum=Math.max(0,s),win=Math.max(0,-s);
      T.push(Ta+(lat<0?1:-1)*amp*s);
      let p=6;
      if(east){const c=-4.5-11.5*s,bw=lat>c?8:9;p+=250*Math.exp(-sq((lat-c)/bw))*sig((lat+32)/2)+20*g(lon,lat,-46,-23,40,10);
        p+=130*g(lon,lat,-67,-4,100,40)+160*Math.exp(-D.dE/4)*g(lon,lat,-52,0,60,25)*(1+0.5*cosm(m,3.5));
        p+=120*Math.exp(-D.dE/0.8)*sig((-6-lat)/1)*sig((lat+21)/1)*(1+0.4*cosm(m,5));
        p+=85*g(lon,lat,-54,-30,60,25)*(1+0.15*s)+60*sum*g(lon,lat,-58,-34,40,25)+70*g(lon,lat,-58,-33,50,30)+35*sum*g(lon,lat,-62,-27,40,30);
        p*=1-0.75*g(lon,lat,-40,-8,12,10);
        p*=1-0.7*win*sig((-61-lon)/1.5)*sig((lat+36)/2)*sig((-18-lat)/2);
        p*=1-0.9*g(lon,lat,-69.5,-40,12,150)*sig((-30-lat)/2)-0.6*g(lon,lat,-67,-30,4,8);
        p*=1-0.6*g(lon,lat,-67.5,-19,4,9);
        p+=40*sig((-50.5-lat)/1)*Math.exp(-(lon-ax)/2.5);
        p*=1+0.8*yung;}
      else{p+=400*g(lon,lat,-77.5,5,4,25)*(lat>-2?1:0);
        const cw=-46-4*s;p+=260*Math.exp(-sq((lat-cw)/8))+(lat<-42?120:0);
        p+=330*pw(cosm(m,2.5),0.8)*g(lon,lat,-80,-1.2,2.5,6);
        p*=1-0.95*sig((lat+31)/1.5)*sig((-3.5-lat)/1);}
      p*=1-0.7*g(lon,lat,-70,11.5,20,1.5);
      P.push(p)}
    return{h,T,P}}
};

const AF_IDS=new Set(['690','012','024','072','108','120','132','140','148','174','178','180','204','226','231','232','262','266','270','288','324','384','404','426','430','434','450','454','466','478','480','504','508','516','562','566','624','646','686','694','706','710','716','728','729','732','748','768','788','800','818','834','854','894','678']);
const AF={
  L0:-19,L1:53,T0:38,T1:-36,EX:0.0008,cam:[6,64,74],target:[0,0,3],
  focus:x=>AF_IDS.has(String(x.id))||(x.properties&&x.properties.name==='Somaliland'),
  pins:[['カイロ',31.2,30],['ラゴス',3.4,6.5],['キンシャサ',15.3,-4.3],['ナイロビ',36.8,-1.3],['ケープタウン',18.5,-33.95]],start:[36.8,-1.3],
  elev(lon,lat){let h=350;
    h+=480*g(lon,lat,27,-17,220,160)-250*g(lon,lat,21,-1,30,20);
    h+=600*g(lon,lat,27,-27,15,6)+700*g(lon,lat,17,-22,4,20)+600*g(lon,lat,16,-12,6,10);
    h+=2000*g(lon,lat,38.5,9.5,5,9)+1300*g(lon,lat,36.5,-1,3,7)+900*g(lon,lat,29.8,-3,1.5,12)+900*g(lon,lat,34.5,-9.5,2,4);
    h+=3800*g(lon,lat,37.35,-3.07,0.06,0.06)+3000*g(lon,lat,37.3,-0.15,0.05,0.05);
    h+=ridge(lon,lat,-9.5,30.5,-4,32.5,0.8,2000)+ridge(lon,lat,-4,32.5,3,34.8,1,1400)+ridge(lon,lat,3,34.8,9,35.5,1,900)+ridge(lon,lat,-8,31.2,-4.5,33.5,0.7,800);
    h+=1400*g(lon,lat,5.6,23.3,3,3)+1700*g(lon,lat,18.3,21,2.5,2)+1100*g(lon,lat,24.3,13,0.8,1)+1300*g(lon,lat,10.5,6.5,2,3)+2500*g(lon,lat,9.2,4.2,0.05,0.05);
    h+=1300*g(lon,lat,28.8,-30.5,0.6,2.2)+600*g(lon,lat,31,-25,1,3)+ridge(lon,lat,48.5,-13.5,46.8,-24,0.9,1100)+600*g(lon,lat,-11.5,11,3,3);
    return h+40*Math.sin(lon*1.7)*Math.cos(lat*1.3)+25*Math.sin(lon*4.1+lat*3.3)},
  cell(lon,lat,D){const dc=Math.min(D.dE,D.dW,D.dN,D.dS);let h=this.elev(lon,lat);h=30+(h-30)*Math.min(1,(dc+0.3)/2.5);
    const atl=lat<31&&D.wl<14&&D.wl>-99;
    const cw=atl?Math.exp(-D.dW/2.5)*(sig((lat+32)/1.5)*sig(-(lat+10)/1.5)+sig((lat-14)/1.5)*sig(-(lat-30)/1.5)):0;
    const T=[],P=[],a=Math.abs(lat);
    for(let m=0;m<12;m++){const s=Math.cos(2*Math.PI*m/12);
      let t=27.5-0.011*Math.pow(a,1.9)+4.5*g(lon,lat,8,21,250,50);
      t+=(lat<0?1:-1)*Math.min(7.5,0.2*a+0.5)*(0.65+0.35*Math.min(1,dc/4))*s;T.push(t-6*cw-Math.max(0,h)*0.0057);
      const wj=Math.min(1,Math.max(0,(lon-5)/12)),cJ=-3*(1-wj)-16*wj,cU=11,c=(cJ+cU)/2+(cJ-cU)/2*s;
      const bw=lat>c?(c>4?5:7):8;let p=230*Math.exp(-sq((lat-c)/bw));
      p+=90*Math.max(0,s)*g(lon,lat,29,-24,30,20);
      p+=140*Math.exp(-sq((lat+1)/6))*g(lon,lat,20,0,120,60)*(1-0.75*sig((-2.5-lat)/1)*(0.5-0.5*s));
      p+=250*Math.max(0,-s)*g(lon,lat,-11.5,8.5,10,8)+300*Math.max(0,0.3-0.7*s)*g(lon,lat,9.7,4,2,4);
      p*=1-0.5*g(lon,lat,1,6,6,2);p*=1-0.7*g(lon,lat,46,5,60,40);p*=1-0.6*g(lon,lat,15,24,250,25);
      p*=1-(0.75-0.75*sig((lon-21)/3))*sig(-(lat+12)/2);
      const wN=Math.max(0,0.8*s+0.2),wS=Math.max(0,0.2-0.8*s);
      p+=100*wN*Math.exp(-sq((lat-35)/3.5))*Math.exp(-Math.min(D.dN,D.dW)/2.5);
      p+=110*wS*Math.exp(-sq((lat+34)/2))*Math.exp(-Math.min(D.dW,D.dS)/2)*(lon<24?1:0.4);
      p+=((80+50*s)*Math.exp(-D.dE/1.5)+40*Math.exp(-D.dE/5))*sig(-(lat+8)/1.5);
      p*=Math.max(0.03,1-1.2*Math.pow(cw,0.6));p*=1-0.45*g(lon,lat,22,-24,14,7);p*=1-0.7*Math.max(0,-s)*g(lon,lat,28,-26,30,12);
      p*=1-0.8*Math.max(0,-s)*sig((lon-43.5)/0.5)*sig((51-lon)/0.5)*sig((-12-lat)/1)*(1-Math.exp(-D.dE/0.6));
      p*=1+Math.min(0.7,Math.max(0,h-600)/2500);P.push(p+4)}
    return{h,T,P}}
};
const EU_IDS=new Set(['008','020','040','056','070','100','112','191','203','208','233','246','250','276','300','348','352','372','380','428','438','440','442','470','492','498','499','528','578','616','620','642','674','688','703','705','724','752','756','804','807','826','336','234','831','832','833','248']);
const SCAN=[[70,23],[68.5,18],[65,13.5],[61.5,8.5],[58.5,6.5]];
const EU={
  L0:-25,L1:45,T0:72,T1:34,EX:0.0012,xs:0.65,cam:[4,40,46],target:[0,0,1],
  focus:x=>EU_IDS.has(String(x.id))||(x.properties&&x.properties.name==='Kosovo'),
  pins:[['ロンドン',-0.1,51.5],['パリ',2.35,48.85],['マドリード',-3.7,40.4],['ローマ',12.5,41.9],['ストックホルム',18.07,59.33],['キーウ',30.5,50.45]],start:[-0.1,51.5],
  elev(lon,lat){let h=120;
    h+=ridge(lon,lat,5.5,44.2,7,46,0.6,2300)+ridge(lon,lat,7,46,10.5,46.5,0.55,2600)+ridge(lon,lat,10.5,46.5,13.5,47,0.55,2300)-650*g(lon,lat,10,45.1,5,0.3)+ridge(lon,lat,13.5,47,16,47.5,0.6,1300);
    h+=ridge(lon,lat,-1.8,43,3,42.6,0.45,2000)+ridge(lon,lat,-7,43,-3,43.1,0.45,1300)+450*g(lon,lat,-4,40,14,6)+1600*g(lon,lat,-3.3,37.1,0.6,0.15)+700*g(lon,lat,-4.2,40.8,3,0.1);
    h+=ridge(lon,lat,6.5,58.5,8.5,61.5,1.2,1300)+ridge(lon,lat,8.5,61.5,13.5,65,1.2,1100)+ridge(lon,lat,13.5,65,18,68.5,1.2,1100)+ridge(lon,lat,18,68.5,23,70,1.2,700);
    h+=ridge(lon,lat,17.5,48.5,20,49.3,0.6,1300)+ridge(lon,lat,20,49.3,23,48.8,0.6,900)+ridge(lon,lat,23,48.8,25.5,47.5,0.6,1200)+ridge(lon,lat,25.5,47.5,26,45.6,0.6,1300)+ridge(lon,lat,26,45.6,22.5,45.4,0.5,1600);
    h+=ridge(lon,lat,8.5,44.3,13.2,42.6,0.45,1300)+ridge(lon,lat,13.2,42.6,16,40.3,0.45,1100)+ridge(lon,lat,14.5,45.5,19,42.7,1.1,1300)+ridge(lon,lat,19,42.7,22,38.5,0.8,1500)+ridge(lon,lat,22.5,43.3,26.5,42.7,0.5,1200)+900*g(lon,lat,24,41.7,2,0.6);
    h+=800*g(lon,lat,3,45.3,1.5,1)+350*g(lon,lat,10,50.5,25,2)+500*g(lon,lat,8.2,48,0.5,1)+600*g(lon,lat,-4.5,57,2,1)+700*g(lon,lat,-18.5,64.9,8,1.5)+500*g(lon,lat,14,63,8,6);
    return h+25*Math.sin(lon*1.7)*Math.cos(lat*1.3)+15*Math.sin(lon*4.1+lat*3.3)},
  cell(lon,lat,D){const dc=Math.min(D.dE,D.dW,D.dN,D.dS);let h=this.elev(lon,lat);h=20+(h-20)*Math.min(1,(dc+0.3)/1.5);
    const med=sig((44.5-lat)/1.2),sr=(lat>58&&lat<70.5&&lon>lerpT(SCAN,lat)+0.5)?0.7:1,T=[],P=[];
    const Ta=17.5-0.48*(lat-38)-0.09*Math.max(0,lon-5)*(1-med)-0.0045*Math.max(0,h)+2.5*Math.exp(-D.dW/2)*sig((lat-55)/2);
    const amp=2*g(lon,lat,10.5,45,6,0.8)+(6.5+(0.115+0.02*sig((lon-20)/3))*Math.max(0,lon+10)*(1-0.6*med))*(0.8+0.2*Math.min(1,dc/3))+1.5*g(lon,lat,-4,40,10,8)+3*med+(sr<1?2.5:0);
    for(let m=0;m<12;m++){const s=Math.cos(2*Math.PI*m/12);T.push(Ta-amp*s);
      let p=60*(0.45+0.55*Math.exp(-D.dW/8))*(1+0.25*s);
      p+=90*Math.exp(-D.dW)*(1+0.4*s)*sig((lat-42)/1);
      p+=(30+20*sig((lon-5)/5))*Math.max(0,-s)*sig((lon+2)/4)*(1-med);
      p+=45*med*Math.max(0,s);
      p*=1-0.85*med*Math.max(0,-s);
      p*=(1-0.45*g(lon,lat,-3.5,39.5,10,6))*(1-0.35*g(lon,lat,-1.5,37.5,2,1.5))*(1-0.35*g(lon,lat,24,38,3,2));
      p*=sr*(1+Math.min(1.5,Math.max(0,h-300)/1200));P.push(p+5+85*(0.5-0.5*s)*g(lon,lat,-5,43.4,14,1.3))}
    return{h,T,P}}
};
const RU={
  L0:19,L1:180,T0:82,T1:41,EX:0.0006,xs:0.5,cam:[0,40,44],target:[0,0,2],
  focus:x=>String(x.id)==='643',
  pins:[['モスクワ',37.6,55.75],['サンクトペテルブルク',30.3,59.95],['ノヴォシビルスク',82.9,55.0],['ヤクーツク',129.7,62.03],['ウラジオストク',131.9,43.12]],start:[129.7,62.03],
  elev(lon,lat){let h=130;
    h+=ridge(lon,lat,59,51,59.5,55,0.9,700)+ridge(lon,lat,59.5,55,59,61,0.9,600)+ridge(lon,lat,59,61,61,65,0.9,900)+ridge(lon,lat,61,65,65,68.5,0.9,1000);
    h+=500*g(lon,lat,101,64,180,30)+1100*g(lon,lat,93,69,6,2);
    h+=ridge(lon,lat,84,50,89,50.5,1.4,2400)+ridge(lon,lat,89,50.5,96,51.5,1.4,2000)+ridge(lon,lat,96,51.5,102,52,1.2,2000)+ridge(lon,lat,104,51.5,110,55,1.8,1400)+ridge(lon,lat,110,55,116,57,1.8,1300);
    h+=ridge(lon,lat,118,56,127,55.5,1.5,1400)+ridge(lon,lat,127,55.5,135,56.5,1.5,1300)+800*g(lon,lat,125,58,25,4);
    h+=ridge(lon,lat,126,61,130,66,1.8,1000)+ridge(lon,lat,130,66,127,70,1.8,800)+ridge(lon,lat,135,63,143,66,1.8,1000)+ridge(lon,lat,143,66,150,68,1.8,900);
    h+=900*g(lon,lat,155,63,60,8)+700*g(lon,lat,172,66,40,4)+ridge(lon,lat,163,61,172,63,1.5,1100);
    h+=ridge(lon,lat,156.5,51.5,160,56,0.8,1500)+ridge(lon,lat,160,56,162,58.5,0.8,1200)+3800*g(lon,lat,160.6,56.06,0.08,0.05);
    h+=ridge(lon,lat,133,43.5,137,46.5,0.8,1000)+ridge(lon,lat,137,46.5,140,50,0.8,900)+ridge(lon,lat,142.5,46.5,143,54,0.4,900);
    h+=ridge(lon,lat,37.5,44.5,42.5,43.3,0.5,3200)+ridge(lon,lat,42.5,43.3,47,42,0.5,3000)+2200*g(lon,lat,42.45,43.35,0.05,0.03)+800*g(lon,lat,33.7,67.7,0.5,0.15)+250*g(lon,lat,40,52,40,10);
    return h+25*Math.sin(lon*1.7)*Math.cos(lat*1.3)+15*Math.sin(lon*4.1+lat*3.3)},
  cell(lon,lat,D){const dc=Math.min(D.dE,D.dW,D.dN,D.dS);let h=this.elev(lon,lat);h=20+(h-20)*Math.min(1,(dc+0.3)/1.5);
    let Tjul=26-0.45*(lat-45)-6*Math.exp(-D.dN/3)-7*Math.exp(-D.dE/2)*sig((lon-130)/3);
    let Tjan=-2-0.2*(lon-30)-0.35*(lat-45)-15*g(lon,lat,128,65,400,40)+16*Math.exp(-(lon>140?dc:D.dE)/2)*sig((lon-125)/4)+6*g(lon,lat,159,55,20,30)+9*Math.exp(-Math.min(D.dS,D.dW)/1.5)*sig((47-lat)/1);
    const lap=0.0055*Math.max(0,h);Tjul-=lap;Tjan-=lap;
    const mid=(Tjul+Tjan)/2,half=(Tjul-Tjan)/2,T=[],P=[];
    const atl=30*Math.exp(-(lon-20)/40),dry=(0.85+0.08*sig((lon-110)/5))*sig((lon-80)/10)*(1-Math.exp(-dc/1.5)*sig((lon-152)/2));
    for(let m=0;m<12;m++){const s=Math.cos(2*Math.PI*m/12);T.push(mid-half*s);
      let p=20+atl+(30+30*sig((lon-90)/10))*Math.max(0,-s);
      p+=100*Math.max(0,-s)*Math.exp(-D.dE/6)*sig((lon-125)/4)*sig((55-lat)/2);
      p+=60*Math.exp(-dc/1.5)*sig((lon-150)/3);
      p*=1-dry*Math.max(0,s);
      p+=120*g(lon,lat,40,43.7,3,1);
      p*=(1-0.8*g(lon,lat,47,46.5,30,8))*(1-0.4*g(lon,lat,125,63,250,40));
      if(lat>70)p*=0.8;
      p*=1+Math.min(1,Math.max(0,h-400)/1500);P.push(p+3)}
    return{h,T,P}}
};
function plateau(x,y,cx,cy,rx,ry,h,e){return h*sig((1-Math.sqrt(sq((x-cx)/rx)+sq((y-cy)/ry)))/e)}
function pw(x,p){return Math.pow(Math.max(0,x),p)}
function cosm(m,peak){return Math.cos(2*Math.PI*(m-peak)/12)}
const ASIA={
  elev(lon,lat){let h=200;
    h+=plateau(lon,lat,89,33,11.5,4.6,4300,0.08);
    h+=ridge(lon,lat,74,34.6,77.5,32.4,0.5,1800)+ridge(lon,lat,78,32,84,28.6,0.6,2000)+ridge(lon,lat,84,28.6,88,27.9,0.5,2400)+ridge(lon,lat,88,27.9,92,28,0.5,2000)+ridge(lon,lat,92,28,95.5,29,0.6,1500);
    h+=ridge(lon,lat,76,36.5,90,36.3,0.6,1000)+ridge(lon,lat,90,36.3,98,35.5,0.7,900);
    h+=3800*g(lon,lat,73.5,38.5,3,1.5)+ridge(lon,lat,67,34.8,71.5,36.5,0.8,3200)+ridge(lon,lat,70.5,42.2,76,41.8,0.6,2600)+ridge(lon,lat,76,41.8,80,42.2,0.7,3200)+ridge(lon,lat,80,42.3,86,43,0.9,2600)+ridge(lon,lat,86,43,95,43,0.9,1800);
    h+=900*g(lon,lat,83,39.5,60,6)+ridge(lon,lat,85,50,90,48,1.2,2300)+ridge(lon,lat,90,48,97,45.5,1.2,2000)+1200*g(lon,lat,104,46,160,25)+1300*g(lon,lat,99,47.3,8,2);
    h+=900*g(lon,lat,108,37,20,6)+ridge(lon,lat,104,34,111,33.8,0.6,1800)+1700*g(lon,lat,102,26,25,10)+ridge(lon,lat,98,29,100.5,24,1.5,2400)-600*g(lon,lat,105.5,30,6,3);
    h+=ridge(lon,lat,120,43,122,48,1.5,900)+ridge(lon,lat,122,48,123,52,1.5,900)+ridge(lon,lat,128.5,38.5,129,36,0.5,900)+1100*g(lon,lat,127.5,41,4,2)+600*g(lon,lat,128,44,8,4);
    h+=ridge(lon,lat,130.5,31.5,132,34,0.4,1000)+ridge(lon,lat,132,34,136,35.5,0.4,1000)+ridge(lon,lat,136,35.5,138,36.5,0.4,1600)+ridge(lon,lat,138,36.5,140,38.5,0.4,1300)+ridge(lon,lat,140,38.5,141,41,0.4,1000)+ridge(lon,lat,141,41,142.8,43.5,0.5,1100)+1800*g(lon,lat,138.73,35.36,0.01,0.01);
    h+=ridge(lon,lat,120.8,22.3,121.5,24.8,0.35,2300)+ridge(lon,lat,115,25,119,27.5,1.5,700);
    h+=500*g(lon,lat,77,17,25,40)+ridge(lon,lat,73.5,20,74.5,15,0.5,800)+ridge(lon,lat,74.5,15,76.9,9,0.5,1200)+ridge(lon,lat,79,14,84,19,0.8,500)-150*g(lon,lat,82,26.5,80,3)+700*g(lon,lat,80.8,7.2,0.3,0.4);
    h+=ridge(lon,lat,93.5,22.5,94.5,17.5,0.6,1300)+900*g(lon,lat,98.6,21,3,8)+ridge(lon,lat,105,18.5,108,14.5,0.8,1100)+ridge(lon,lat,99,19,99.3,15,0.8,900)+ridge(lon,lat,101.5,6,102,3.5,0.5,900);
    h+=ridge(lon,lat,95.5,5,101,-1,0.5,1400)+ridge(lon,lat,101,-1,104.5,-5.5,0.5,1300)+ridge(lon,lat,106,-6.9,114,-7.8,0.4,1700)+1000*g(lon,lat,115,2.5,5,4)+3000*g(lon,lat,116.55,6.07,0.02,0.02)+1100*g(lon,lat,120.5,-2,1.5,5);
    h+=ridge(lon,lat,121,18,121.2,15,0.5,1500)+1000*g(lon,lat,125,7.5,2,2)+ridge(lon,lat,134,-3.5,141,-4.6,1.0,3000)+ridge(lon,lat,141,-4.6,146,-6.5,0.9,3000)+ridge(lon,lat,146,-6.5,148,-9,0.6,2500);
    h+=900*g(lon,lat,55,32,80,25)+ridge(lon,lat,45.5,35.5,48.5,32.5,1.2,1700)+ridge(lon,lat,48.5,32.5,52,29.5,1.2,1700)+ridge(lon,lat,52,29.5,57,27.5,1.1,1300);
    h+=ridge(lon,lat,49,36.9,52,36.3,0.35,2300)+ridge(lon,lat,52,36.3,56,37,0.35,1800)+2300*g(lon,lat,52.1,35.95,0.02,0.02)+ridge(lon,lat,56,38,60,37,0.5,1300)+ridge(lon,lat,61,34.5,67,34.8,1.0,1800);
    h+=900*g(lon,lat,34,39,40,4)+ridge(lon,lat,31,41,41,40.8,0.5,1400)+ridge(lon,lat,29,37,33,36.8,0.6,1800)+ridge(lon,lat,33,36.8,37,37.8,0.6,1800)+ridge(lon,lat,37,37.8,44,38.5,0.6,1700)+1500*g(lon,lat,43.5,39.5,6,3)+2500*g(lon,lat,44.3,39.7,0.03,0.03);
    h+=ridge(lon,lat,37.5,44.5,42.5,43.3,0.5,2800)+ridge(lon,lat,42.5,43.3,47,42,0.5,2600)+ridge(lon,lat,43.5,41.5,46,40.5,0.6,1500);
    h+=ridge(lon,lat,36,28,39,22,1.2,1500)+ridge(lon,lat,39,22,42.5,17,1.2,1700)+ridge(lon,lat,42.5,17,44,14,1.0,2800)+ridge(lon,lat,56.3,24.5,58.5,23,0.4,1800)+600*g(lon,lat,45,23,50,30)+ridge(lon,lat,35.8,33.2,36.3,35.5,0.3,1500)+700*g(lon,lat,35.2,31.7,0.3,1.5)+ridge(lon,lat,75,42.95,78.5,42.95,0.2,2500);
    h+=500*g(lon,lat,74,48,40,6)-200*g(lon,lat,51,46,12,6)+600*g(lon,lat,69,38.5,3,1)+500*g(lon,lat,51,35.5,6,2)-300*g(lon,lat,45,32.5,8,6)-250*g(lon,lat,63,42,30,8)+1400*g(lon,lat,66.5,29.5,8,10)+ridge(lon,lat,68.5,28.5,70,32,0.8,1300)+1200*g(lon,lat,91.5,25.5,2,0.3);
    return h+25*Math.sin(lon*1.7)*Math.cos(lat*1.3)+15*Math.sin(lon*4.1+lat*3.3)},
  cell(lon,lat,D){const dc=Math.min(D.dE,D.dW,D.dN,D.dS);let h=this.elev(lon,lat);h=30+(h-30)*Math.min(1,(dc+0.3)/1.5);const H=Math.max(0,h);
    const a=lat>8?0.016*sq(lat-8)+0.15*(lat-8):0;
    let Tjan=27-a-20*g(lon,lat,120,52,600,60)-11*sig((lon-102)/4)*Math.exp(-sq((lat-35)/18))*sig((lat-15)/3)+2*Math.exp(-dc/1.5)*sig((lon-118)/3)+3.5*g(lon,lat,138,34,30,10)*Math.exp(-dc)-8*g(lon,lat,82,46,100,15)-2*g(lon,lat,127,38,20,10);
    let Tjul=28+11*g(lon,lat,48,28,500,90)-0.4*Math.max(0,lat-42)-0.15*Math.max(0,lat-42)*sig((90-lon)/5)-2*sig((lon-115)/5)*sig((lat-40)/3)-4*Math.exp(-dc)*sig((lat-35)/3)-5*Math.exp(-dc)*sig((lat-29)/1)*sig((40-lon)/2)*sig((38-lat)/1);
    if(lat<0){const t=Tjan;Tjan=Tjul-1;Tjul=t}
    Tjan-=0.005*H;Tjul-=0.006*H;
    const mid=(Tjan+Tjul)/2,half=(Tjul-Tjan)/2,T=[],P=[],sh=0.15*Math.abs(half);
    const inMon=sig((lon-(68+(lat-20)*0.6))/2)*sig((33-lat)/1.5)*sig((97-lon)/2);
    const ghats=Math.exp(-D.dW/0.8)*sig((lat-8)/1)*sig((21-lat)/1)*sig((78-lon)/1);
    const shadow=1-0.5*g(lon,lat,77.5,17,6,12);
    const tib=(lon>74&&lon<100&&H>2500)?0.25+0.75*sig((29-lat)/0.8):1;
    const ea=sig((lon-104)/4)*sig((45-lat)/3)*sig((lat-20)/2)*(0.45+0.55*Math.exp(-dc/8));
    for(let m=0;m<12;m++){const s=Math.cos(2*Math.PI*m/12),win=Math.max(0,s),sum=Math.max(0,-s);
      T.push(mid-half*s+sh*(1-Math.cos(4*Math.PI*m/12))/2);
      const msn=pw(cosm(m,6.8),1.5),msnE=pw(cosm(m,6.3),1.2),ne=pw(cosm(m,10.7),2);
      let p=4;
      p+=msn*(200*inMon*shadow+650*ghats+350*g(lon,lat,91,23,25,10)+220*sig((lon-92)/2)*sig((25-lat)/2)*sig((lat-6)/2)+650*Math.exp(-dc/1.5)*g(lon,lat,95,17,12,30)+300*Math.exp(-D.dW/0.8)*g(lon,lat,80.5,7.5,2,2))*tib;
      p+=80*pw(cosm(m,4.5),2)*g(lon,lat,89,25,40,10)+100*g(lon,lat,80.7,7.5,3,3)+80*g(lon,lat,76.5,9.5,4,6)*(1+0.5*cosm(m,10))+40*g(lon,lat,77.5,12.5,6,6)*pw(cosm(m,9.5),1);
      p+=msnE*70*ea+150*msnE*g(lon,lat,122,43,100,25)+90*sig((lon-105)/4)*sig((34-lat)/2)*sig((lat-21)/1.5)*(1+0.6*cosm(m,6))+50*Math.exp(-D.dE)*g(lon,lat,107.5,16,4,4);
      p+=120*win*Math.exp(-D.dW/0.6)*sig((lon-130)/1)*sig((lat-34)/1)+60*Math.exp(-dc/2)*sig((lon-128)/2)*sig((lat-30)/1);
      p+=200*ne*Math.exp(-D.dE/1.5)*sig((lon-78)/1)*sig((83-lon)/1)*Math.exp(-sq((lat-10)/4));
      p+=250*ne*Math.exp(-D.dE/1)*sig((lon-105)/1)*sig((111-lon)/1)*Math.exp(-sq((lat-15)/4));
      p+=230*Math.exp(-sq(lat/7))*sig((lon-94)/2)+120*win*Math.exp(-D.dE/0.6)*sig((lon-119)/1)*sig((lat-5)/2)*sig((19-lat)/2);
      p+=200*win*sig((-lat-4)/1.5)*sig((lon-100)/2);
      p*=1-0.65*sum*sig((-lat-5)/1.5)*sig((lon-105)/2);
      const wr=pw(cosm(m,0.7),1);
      p+=60*wr*g(lon,lat,35.3,32,0.6,3);
      p+=wr*(170*Math.exp(-dc/(lon<36?1.3:0.8))*sig((lat-29.5)/1.2)*sig((48-lon)/3)+(30+20*sig((lon-60)/2))*sig((lat-28)/2)*sig((76-lon)/4)*sig((lon-30)/2)*(1-sig((lat-48)/2)));
      p+=120*wr*Math.exp(-D.dW/1.5)*g(lon,lat,27.5,38.5,3,6);
      p+=45*pw(cosm(m,2.8),1)*g(lon,lat,69,40,40,10);
      p+=150*Math.exp(-D.dN/0.6)*g(lon,lat,40.5,41,12,1)*(1+0.3*cosm(m,10))+(15+130*(1+0.4*cosm(m,10)))*Math.exp(-D.dN/0.6)*g(lon,lat,50,37.2,6,0.6);
      p+=45*sum*sig((lat-45)/2)*sig((lon-50)/5)*sig((95-lon)/3)+14*(0.5+0.5*s)*sig((lat-46)/2)*sig((lon-50)/5)*sig((90-lon)/3)+50*pw(cosm(m,4),1)*g(lon,lat,77,43.2,6,1)+40*pw(cosm(m,5),1)*g(lon,lat,44,42,8,2)+60*sum*g(lon,lat,105,48,80,10)+40*sum*g(lon,lat,125,47,60,20);
      p*=1-0.9*g(lon,lat,48,23,150,50);
      p+=12*sig((lon-50)/2)*sig((75-lon)/2)*sig((lat-38)/1.5)*sig((55-lat)/1.5)+25*g(lon,lat,44,42,8,2);
      p*=(1-0.95*g(lon,lat,83,39.5,40,4))*(1-0.7*g(lon,lat,102,41.5,60,8))*(1-0.6*g(lon,lat,56,33,40,15))*(1-0.8*g(lon,lat,62,41,25,8));
      p*=(1-0.9*g(lon,lat,70,26.5,12,8)*(1-sum*0.3))*(1-0.6*g(lon,lat,95.5,21.5,2,4));
      if(win>0)p*=1-0.85*win*sig((lon-100)/4)*sig((lat-34)/1.5)*(1-Math.exp(-dc/2)*sig((lon-129.5)/1));
      p*=1+Math.min(1.2,Math.max(0,h-700)/1500)*(H>3000?0.3:1);
      P.push(p)}
    return{h,T,P}}
};
const NAM={
  elev(lon,lat){let h=150;
    h+=ridge(lon,lat,-106,32,-105.5,36,0.9,1500)+ridge(lon,lat,-105.5,36,-106,39,0.9,2400)+ridge(lon,lat,-106,39,-107,41,0.9,2300)+ridge(lon,lat,-107,41,-110,44,0.9,2200)+ridge(lon,lat,-110,44,-113,47.5,0.9,2000)+ridge(lon,lat,-113,47.5,-116,51,1.1,2300)+ridge(lon,lat,-116,51,-120,54,1.1,2000)+ridge(lon,lat,-120,54,-124,57,1.1,1500)+ridge(lon,lat,-124,57,-127,60,1.1,1300);
    h+=1500*g(lon,lat,-110,37,12,6)+1300*g(lon,lat,-116.5,40,12,10)+400*g(lon,lat,-119,46.5,8,2)+1300*sig((-lon-101)/2.5)*sig((lat-29)/2)*sig((58-lat)/3)*sig((lon+113)/1.5);
    h+=ridge(lon,lat,-121.5,40,-118.3,36.5,0.6,2400)+ridge(lon,lat,-118.3,36.5,-118,35.3,0.6,1500)+ridge(lon,lat,-121.7,40.5,-121.8,44,0.6,1600)+ridge(lon,lat,-121.8,44,-121.5,49,0.6,1700);
    h+=ridge(lon,lat,-123,49.5,-127,52.5,0.8,1900)+ridge(lon,lat,-127,52.5,-130,55.5,0.8,1800)+ridge(lon,lat,-130,55.5,-134,59,0.8,1800)+ridge(lon,lat,-137,59.5,-142,60.5,0.8,2700)+ridge(lon,lat,-142,60.5,-147,61.5,0.8,2300)+ridge(lon,lat,-147,61.5,-151,63,0.8,2200)+ridge(lon,lat,-151,63,-154,61,0.8,1700)+3500*g(lon,lat,-151,63.07,0.05,0.02);
    h+=ridge(lon,lat,-162,68.3,-150,68.3,0.6,1300)+ridge(lon,lat,-150,68.3,-142,68.8,0.6,1400)+400*g(lon,lat,-150,65,50,6)+900*g(lon,lat,-135,62.5,30,8)+ridge(lon,lat,-133,64.5,-125,61.5,1,1300);
    h+=ridge(lon,lat,-85,34,-81.5,36.5,0.8,900)+ridge(lon,lat,-81.5,36.5,-79,38.5,0.8,800)+ridge(lon,lat,-79,38.5,-76,41,0.8,600)+ridge(lon,lat,-76,41,-74,42.5,0.8,700)+ridge(lon,lat,-74,42.5,-71.5,44.3,0.8,800)+ridge(lon,lat,-71.5,44.3,-69,45.7,0.8,500);
    h+=150*g(lon,lat,-80,55,500,60)+400*g(lon,lat,-73,47.5,20,2)+400*g(lon,lat,-63,54,40,10)+ridge(lon,lat,-80,72.5,-70,70,1,1200)+ridge(lon,lat,-70,70,-64,66.5,1,1100)+1100*g(lon,lat,-80,80,30,4)-120*g(lon,lat,-85,52,20,3);
    h+=plateau(lon,lat,-41,73.5,13,9.5,2700,0.2);
    h+=plateau(lon,lat,-103,24,2.6,5.5,1200,0.1)+ridge(lon,lat,-108.5,30,-105.5,24,1.2,1300)+ridge(lon,lat,-105.5,24,-104,21,1.2,1200)+ridge(lon,lat,-101.2,26.2,-100.2,24,0.5,1100)+ridge(lon,lat,-100.2,24,-99.2,21.5,0.5,1100)+ridge(lon,lat,-99.2,21.5,-97.5,19.5,0.5,1000);
    h+=ridge(lon,lat,-105,19.5,-99,19.2,0.9,1400)+ridge(lon,lat,-99,19.2,-96.5,19,0.6,1300)+1000*g(lon,lat,-99.1,19.4,0.5,0.2)+2300*g(lon,lat,-98.6,19.02,0.02,0.02)+2600*g(lon,lat,-97.27,19.03,0.02,0.02)+ridge(lon,lat,-103,18.8,-97,16.5,1.0,1700)+1500*g(lon,lat,-96.7,17,2,1);
    h+=ridge(lon,lat,-94,16.5,-91,15,0.9,1700)+ridge(lon,lat,-91,15,-87,14,0.9,1500)+ridge(lon,lat,-87,14,-85.5,13,0.9,1100)+ridge(lon,lat,-85,10.6,-82.8,9,0.4,2000)+ridge(lon,lat,-82,8.5,-80,8.6,0.3,800);
    h+=900*g(lon,lat,-76.5,20.05,1,0.05)+1400*g(lon,lat,-71,19,2,0.5)+ridge(lon,lat,-115.5,31,-112,26,0.5,1100)+ridge(lon,lat,-112,26,-110,23.5,0.5,900);
    return h+20*Math.sin(lon*1.7)*Math.cos(lat*1.3)+12*Math.sin(lon*4.1+lat*3.3)},
  cell(lon,lat,D){const dc=Math.min(D.dE,D.dW,D.dN,D.dS);let h=this.elev(lon,lat);h=20+(h-20)*Math.min(1,(dc+0.3)/1.5);const H=Math.max(0,h);
    const aN=lat>10?0.012*sq(lat-10)+0.2*(lat-10):0,ice=g(lon,lat,-41,73,80,40);
    let Tjan=27-aN-19*g(lon,lat,-92,54,600,250)-6.5*sig((lon+85)/6)*sig((lat-35)/3)+8*Math.exp(-D.dW/2)*sig((lat-40)/2)*sig((-115-lon)/3)+12*Math.exp(-dc/1.5)*sig((lon+58)/2)*sig((lat-55)/2)-0.004*H;
    let Tjul=29-0.006*sq(Math.max(0,lat-25))-0.15*Math.max(0,lat-25)+8*g(lon,lat,-114,34,60,40)-14*Math.exp(-D.dW/1.0)*sig((lat-22)/2)*sig((45-lat)/2)*sig((-115-lon)/2)-4*Math.exp(-dc)*sig((lat-52)/2)-2*Math.exp(-dc)*sig((lat-58)/1)-3*Math.exp(-D.dE)*sig((lat-42)/2)*sig((lon+80)/3)-1.5*sig((lon+80)/3)*sig((lat-43)/1.5)-(0.0035+0.002*sig((28-lat)/2))*H-8*ice;
    const mid=(Tjan+Tjul)/2,half=(Tjul-Tjan)/2,T=[],P=[],sh=0.15*Math.abs(half);
    const east=sig((lon+98)/3.5),desert=g(lon,lat,-114,35,40,40);
    for(let m=0;m<12;m++){const s=Math.cos(2*Math.PI*m/12),win=Math.max(0,s),sum=Math.max(0,-s);T.push(mid-half*s+sh*(1-Math.cos(4*Math.PI*m/12))/2);
      let p=10;
      p+=220*Math.exp(-D.dW/1.2)*(0.35+0.65*win)*sig((lat-38)/2)*sig((61.5-lat)/1)*sig((-117-lon)/2);
      p+=30*Math.exp(-D.dW/5)*sig((lat-36)/2)*(0.5+0.5*win)*sig((-100-lon)/3);
      p+=130*pw(win,1.3)*Math.exp(-D.dW/3)*sig((lat-32.5)/1.2)*sig((42-lat)/1.5)*sig((-114-lon)/2);
      p+=(15+70*east)*(1+0.3*sum)*sig((56-lat)/3)*sig((lat-27)/1.5)*sig((lon+112)/3)*(0.5+0.5*sig((lat-30)/2));
      p+=30*sum*sig((lon+108)/3)*sig((50-lat)/3)*sig((lat-30)/2)*(1-east*0.5);
      p+=20*(0.5+0.5*sum)*Math.exp(-D.dS/5)*sig((lon+99)/2)*sig((36-lat)/2)*sig((lat-24)/1)+30*(0.6+0.4*win)*g(lon,lat,-111.7,40.7,4,16);
      p+=90*sum*Math.exp(-dc/2.5)*sig((31-lat)/1.5)*sig((lon+99)/2)*sig((lat-22)/1);
      p+=30*(1+0.8*sum)*sig((lat-50)/3)*sig((66-lat)/3);
      p+=45*pw(cosm(m,7.3),2)*g(lon,lat,-109,31.5,25,15);
      p+=150*pw(cosm(m,7.5),2)*sig((25-lat)/2)*(1-0.9*g(lon,lat,-112,29,30,20))+220*pw(cosm(m,8),1)*sig((16-lat)/1.5)+30*g(lon,lat,-80,8.5,4,2)+130*pw(cosm(m,7.5),1.5)*g(lon,lat,-100,19.5,25,12)+150*g(lon,lat,-93,17.5,9,3)*(0.6+0.4*cosm(m,9));
      p+=40*(0.3+0.7*pw(cosm(m,8),1))*sig((24-lat)/1)*sig((lon+86)/1)*sig((-60-lon)/1);
      p+=220*Math.exp(-D.dE/1.2)*sig((18.5-lat)/1)*sig((-79-lon)/1)*(0.6+0.4*win)*sig((lon+92)/2);
      p+=100*Math.exp(-dc/1.5)*sig((lon+50)/2)*sig((70-lat)/2)*sig((lat-58)/1);
      p+=40*win*g(lon,lat,-118.5,34,4,1.5);
      p*=(1-0.8*desert*(1-0.8*Math.exp(-D.dW/0.8))*(1-0.4*sum)-0.7*g(lon,lat,-117,40,30,20))*(1-0.6*g(lon,lat,-112,29,20,20))*(1-0.6*g(lon,lat,-104,40,12,40))*(1-0.5*g(lon,lat,-105,40,4,12))*(1-0.85*win*sig((D.dE-0.6)/0.3)*sig((16-lat)/1))*(1-0.4*g(lon,lat,-102,24,25,25));
      p*=1-0.75*ice;
      if(lat>67)p*=0.65;
      p*=1+Math.min(0.6,Math.max(0,h-800)/2000)*(1-ice);
      P.push(p)}
    return{h,T,P}}
};
const OCE={
  elev(lon,lat){let h=250;
    h+=ridge(lon,lat,145.5,-15,147,-21,1.2,700)+ridge(lon,lat,147,-21,150.5,-27,1.2,700)+ridge(lon,lat,150.5,-27,150,-32,1.0,900)+ridge(lon,lat,150,-32,148.5,-36.5,0.9,1100)+ridge(lon,lat,148.5,-36.5,146,-37.5,0.8,1000)+1100*g(lon,lat,148.3,-36.45,0.1,0.1);
    h+=250*g(lon,lat,125,-25,150,60)+600*g(lon,lat,133,-23.4,6,0.05)+500*g(lon,lat,118,-23,8,2)-200*g(lon,lat,137.5,-28.5,10,6)+300*g(lon,lat,138.5,-32,0.5,6);
    h+=ridge(lon,lat,172.8,-40.8,170,-44,0.5,1900)+ridge(lon,lat,170,-44,167.5,-46,0.5,1500)+1700*g(lon,lat,170.1,-43.6,0.01,0.01)+700*g(lon,lat,175.8,-39,1,1)+1700*g(lon,lat,175.57,-39.28,0.01,0.01)+ridge(lon,lat,176,-39,178,-37.7,0.4,800);
    h+=ridge(lon,lat,134,-3.5,141,-4.6,1.0,3000)+ridge(lon,lat,141,-4.6,146,-6.5,0.9,3200)+ridge(lon,lat,146,-6.5,148,-9.5,0.6,2500)+900*g(lon,lat,146.5,-42,1,0.5)+700*g(lon,lat,160,-9.5,3,0.3)+700*g(lon,lat,165.5,-21.5,1,1);
    return h+20*Math.sin(lon*1.7)*Math.cos(lat*1.3)+12*Math.sin(lon*4.1+lat*3.3)},
  cell(lon,lat,D){const dc=Math.min(D.dE,D.dW,D.dN,D.dS);let h=this.elev(lon,lat);h=20+(h-20)*Math.min(1,(dc+0.3)/1.5);const H=Math.max(0,h);
    const a=Math.abs(lat),Ta=27.5-0.011*Math.pow(a,1.9)-0.006*H+1.5*g(lon,lat,128,-25,200,60),amp=(1+0.25*a)*(0.5+0.5*Math.min(1,dc/6)),T=[],P=[];
    const nz=sig((lon-165)/1),alpsE=nz&&lat<-41?sig((lon-(173-(-41-lat)*1.1))/0.5):0;
    for(let m=0;m<12;m++){const s=Math.cos(2*Math.PI*m/12),win=Math.max(0,-s),sum=Math.max(0,s);T.push(Ta+amp*s);
      const mn=pw(cosm(m,0.8),2);let p=6;
      p+=320*mn*(0.25+0.75*Math.exp(-D.dN/3))*sig((lat+20)/1.5)*(1-nz);
      p+=(30+90*mn)*Math.exp(-D.dE/1.5)*sig((lat+31)/1.5)*(1-nz)+25*win*sig(-(lat+28)/1.5)*(1-nz);
      p+=220*mn*Math.exp(-D.dE)*Math.exp(-sq((lat+17)/1.8))*(1-nz);
      p+=80*Math.exp(-D.dE/1.5)*sig(-(lat+28)/1)*sig((lat+38)/1)*(1-nz);
      p+=150*pw(win,1.3)*Math.exp(-Math.min(D.dW,D.dS)/1.2)*sig(-(lat+30)/1.5)*(1-nz);
      p+=60*sig(-(lat+37)/1)*Math.exp(-dc/3)*(1+0.3*win)+200*Math.exp(-D.dW/0.8)*sig(-(lat+40.5)/0.7)*sig((150-lon)/1);
      p+=25*mn*sig((lat+28)/2)*(1-nz);
      p+=nz*(85+20*win+260*Math.exp(-D.dW/0.6)*sig(-(lat+41)/0.6))*(1-0.55*alpsE);
      p+=250*Math.exp(-sq((lat+5)/5))*sig((lon-130)/2)*(1-0.9*g(lon,lat,147.2,-9.5,2,0.8)*(1-mn));
      p+=150*sig((lon-155)/1)*sig((lat+23)/1.5)*(0.7+0.5*mn);
      p*=1+Math.min(1.2,Math.max(0,h-600)/1500);P.push(p)}
    return{h,T,P}}
};
const IDS=s=>new Set(s.split(' '));
const asiaReg=(L0,L1,T0,T1,EX,ids,extra,pins,start)=>{const set=IDS(ids);return{L0,L1,T0,T1,EX,xs:Math.cos((T0+T1)/2*Math.PI/180),focus:x=>set.has(String(x.id))||(extra&&x.properties&&extra.includes(x.properties.name)),pins,start,elev:ASIA.elev,cell:ASIA.cell}};
const EA=asiaReg(73,146,54,18,0.0005,'156 496 392 410 408 158 344 446',null,[['北京',116.4,39.9],['上海',121.47,31.23],['東京',139.7,35.68],['ソウル',126.98,37.57],['ウランバートル',106.9,47.92],['ラサ',91.1,29.65],['香港',114.17,22.3]],[139.7,35.68]);
const SEASIA=asiaReg(92,141,29,-11,0.0007,'704 418 116 764 104 458 702 096 360 608 626',null,[['バンコク',100.5,13.75],['ハノイ',105.85,21.03],['マニラ',120.98,14.6],['シンガポール',103.82,1.35],['ジャカルタ',106.85,-6.2]],[100.5,13.75]);
const SAS=asiaReg(60,98,38,-1,0.00045,'356 586 050 524 064 144 462',['Siachen Glacier'],[['デリー',77.2,28.6],['ムンバイ',72.88,19.08],['コルカタ',88.36,22.57],['カラチ',67.0,24.86],['コロンボ',79.86,6.93]],[72.88,19.08]);
const CAS=asiaReg(45,88,56,35,0.00055,'398 860 795 417 762',null,[['アスタナ',71.45,51.17],['タシケント',69.24,41.3],['アルマトイ',76.9,43.24],['アシガバート',58.38,37.95]],[69.24,41.3]);
const WAS=asiaReg(25,76,44,12,0.0007,'792 760 422 376 275 400 368 364 682 414 048 634 784 512 887 004 268 051 031 196',['N. Cyprus'],[['イスタンブール',28.98,41.01],['テヘラン',51.39,35.69],['バグダッド',44.37,33.31],['リヤド',46.72,24.71],['ドバイ',55.27,25.2]],[46.72,24.71]);
const OCEANIA={L0:110,L1:180,T0:0,T1:-48,EX:0.001,xs:0.85,focus:(()=>{const s=IDS('036 554 598 090 548 242 540 882 776 296 583 585 584 520 798 574 016 316 580 258 876');return x=>s.has(String(x.id))})(),
  pins:[['シドニー',151.2,-33.87],['パース',115.86,-31.95],['ダーウィン',130.84,-12.46],['アリススプリングス',133.88,-23.7],['オークランド',174.76,-36.85]],start:[151.2,-33.87],elev:OCE.elev,cell:OCE.cell};
const ANGLO={L0:-170,L1:-10,T0:84,T1:24,EX:0.0006,xs:0.55,focus:(()=>{const s=IDS('840 124 304 666 060');return x=>s.has(String(x.id))})(),
  pins:[['ニューヨーク',-74,40.71],['シカゴ',-87.63,41.88],['ロサンゼルス',-118.24,34.05],['マイアミ',-80.19,25.76],['バンクーバー',-123.12,49.28],['アンカレッジ',-149.9,61.22]],start:[-74,40.71],elev:NAM.elev,cell:NAM.cell};
function isSA(lon,lat){return (lon>-79&&lat<12.7)||lat<7}
const LATAM={L0:-118,L1:-34,T0:33,T1:-56,EX:0.0006,xs:0.95,focus:(()=>{const s=IDS('484 320 084 340 222 558 188 591 192 332 214 388 630 044 780 052 028 212 308 659 662 670 533 531 136 796 092 850 660 500 652 663 534 170 862 328 740 250 218 604 068 076 600 152 032 858 238');return x=>s.has(String(x.id))})(),
  pins:[['メキシコシティ',-99.13,19.43],['ハバナ',-82.38,23.13],['リマ',-77.04,-12.05],['マナウス',-60.02,-3.12],['サンティアゴ',-70.65,-33.45],['ブエノスアイレス',-58.4,-34.6]],start:[-58.4,-34.6],
  elev(lon,lat){return isSA(lon,lat)?SA.elev(lon,lat):NAM.elev(lon,lat)},
  cell(lon,lat,D){return isSA(lon,lat)?SA.cell(lon,lat,D):NAM.cell(lon,lat,D)}};

let WORLD_RIDX=null,WORLD_GW=0;
const WORLD={L0:-180,L1:180,T0:84,T1:-58,EX:0.0005,xs:1,Rres:2,world:true,focus:null,cam:[0,240,132],target:[0,0,6],
  pins:[['東京',139.7,35.68],['ロンドン',-0.1,51.5],['ニューヨーク',-74,40.71],['カイロ',31.2,30],['ムンバイ',72.88,19.08],['シドニー',151.2,-33.87],['リオデジャネイロ',-43.2,-22.9],['モスクワ',37.6,55.75]],start:[139.7,35.68],
  elev(){return 20},
  cell(lon,lat,D){const c=Math.round((lon-this.L0)*R),r=Math.round((this.T0-lat)*R),k=WORLD_RIDX[r*WORLD_GW+c];const sr=SUBREG[k-1];let L=lon;if(L<sr.L0-15)L+=360;else if(L>sr.L1+15)L-=360;return sr.cell(L,lat,D)}};
const REGION_LIST=[['world','世界',WORLD],['europe','ヨーロッパ',EU],['russia','ロシア',RU],['central-asia','中央アジア',CAS],['west-asia','西アジア',WAS],['south-asia','南アジア',SAS],['east-asia','東アジア',EA],['southeast-asia','東南アジア',SEASIA],['africa','アフリカ',AF],['oceania','オセアニア',OCEANIA],['anglo-america','アングロアメリカ',ANGLO],['latin-america','ラテンアメリカ',LATAM]];
const REGIONS=Object.fromEntries(REGION_LIST.map(r=>[r[0],r[2]]));
const SUBLIST=REGION_LIST.filter(r=>!r[2].world),SUBREG=SUBLIST.map(r=>r[2]),SUBKEYS=SUBLIST.map(r=>r[0]);
const ALIAS={'south-america':'latin-america'};
const DEFAULT_REGION='east-asia';

function kop(T,P,lat){const Ta=T.reduce((a,b)=>a+b)/12,Pa=P.reduce((a,b)=>a+b),Tn=Math.min(...T),Tx=Math.max(...T);
  const S=lat<0?[9,10,11,0,1,2]:[3,4,5,6,7,8],Wn=[0,1,2,3,4,5,6,7,8,9,10,11].filter(i=>!S.includes(i));
  const Ps=S.reduce((a,i)=>a+P[i],0),Pw=Pa-Ps;
  if(Tx<10)return Tx<0?'EF':'ET';
  const th=20*Ta+(Ps>=0.7*Pa?280:Pw>=0.7*Pa?0:140);
  if(Pa<th)return(Pa<th/2?'BW':'BS')+(Ta>=18?'h':'k');
  if(Tn>=18){const pm=Math.min(...P);return pm>=60?'Af':pm>=100-Pa/25?'Am':'Aw'}
  const sm=Math.min(...S.map(i=>P[i])),sx=Math.max(...S.map(i=>P[i])),wm=Math.min(...Wn.map(i=>P[i])),wx=Math.max(...Wn.map(i=>P[i]));
  const b=(sm<40&&sm<wx/3&&Math.abs(lat)>=10&&Ps<Pw)?'s':(wm<sx/10&&Pw<Ps)?'w':'f';
  if(Tn<=-3){const c2=Tn<-38?'d':Tx>=22?'a':T.filter(t=>t>=10).length>=4?'b':'c';return 'D'+b+c2}
  const c=Tx>=22?'a':T.filter(t=>t>=10).length>=4?'b':'c';return 'C'+b+c}

const GROUPS=[['Af','熱帯雨林気候','#D3303B'],['Am','弱い乾季のある熱帯雨林気候','#F08A1C'],['Aw','サバナ気候','#F49AC1'],['BW','砂漠気候','#FFE014'],['BS','ステップ気候','#EBCB86'],['Cfa','温暖湿潤気候','#7DB83A'],['Cfb','西岸海洋性気候','#3FA7BF'],['Cs','地中海性気候','#B97F35'],['Cw','温暖冬季少雨気候','#C2C72A'],['Df','亜寒帯（冷帯）湿潤気候','#B48ADB'],['Dw','亜寒帯（冷帯）冬季少雨気候','#6A55BF'],['ET','ツンドラ気候','#BFE3EE'],['EF','氷雪気候','#2F6FC4']];
const GMAP=Object.fromEntries(GROUPS.map(x=>[x[0],x]));
function group(k){if(k[0]==='D')return k[1]==='w'?'Dw':'Df';if(k==='Af'||k==='Am'||k==='Aw'||k==='Cfa'||k==='ET'||k==='EF'||k==='Df'||k==='Dw')return k;if(k[0]==='B')return k.slice(0,2);if(k==='Cfb'||k==='Cfc')return 'Cfb';return k.slice(0,2)}

let R=4;const SEA=[46,104,150],OTHER=[150,148,142],BORDER=[34,34,38];
const relief=[[0,[79,138,60]],[200,[90,145,64]],[800,[169,180,94]],[1800,[196,154,98]],[3200,[125,92,64]],[4400,[238,238,234]]];
function reliefColor(h){for(let i=1;i<relief.length;i++){if(h<relief[i][0]){const a=relief[i-1],b=relief[i],k=Math.max(0,(h-a[0])/(b[0]-a[0]));return a[1].map((v,j)=>v+(b[1][j]-v)*k)}}return relief[relief.length-1][1]}
function rgb(s){const c=d3.color(s);return[c.r,c.g,c.b]}
const tempColor=t=>rgb(d3.interpolateRdYlBu(1-Math.min(1,Math.max(0,(t+5)/40))));
const precColor=p=>rgb(d3.interpolateYlGnBu(Math.min(1,Math.sqrt(p/400))));

function build(reg,ALLP,FOC,GW,GH,PAD){const GWp=GW+2*PAD,GHp=GH+2*PAD,Np=GWp*GHp,dE=new Float32Array(Np),dW=new Float32Array(Np),dN=new Float32Array(Np),dS=new Float32Array(Np),wl=new Float32Array(Np);
  for(let r=0;r<GHp;r++){let d=99,lo=-99;for(let c=0;c<GWp;c++){const i=r*GWp+c;if(!ALLP[i]){d=0;lo=reg.L0+(c-PAD)/R}else d+=1/R;dW[i]=d;wl[i]=lo}
    d=99;for(let c=GWp-1;c>=0;c--){const i=r*GWp+c;if(!ALLP[i])d=0;else d+=1/R;dE[i]=d}}
  for(let c=0;c<GWp;c++){let d=99;for(let r=0;r<GHp;r++){const i=r*GWp+c;if(!ALLP[i])d=0;else d+=1/R;dN[i]=d}
    d=99;for(let r=GHp-1;r>=0;r--){const i=r*GWp+c;if(!ALLP[i])d=0;else d+=1/R;dS[i]=d}}
  const N=GW*GH,HH=new Float32Array(N),TT=new Float32Array(N*12),PP=new Float32Array(N*12),KK=new Array(N),ALL=new Uint8Array(N);
  for(let i=0;i<N;i++){const c=i%GW,r=Math.floor(i/GW),lon=reg.L0+c/R,lat=reg.T0-r/R,j=(r+PAD)*GWp+c+PAD;ALL[i]=ALLP[j];
    if(!ALL[i]){HH[i]=-400;continue}if(!FOC[i]){HH[i]=20;continue}
    const o=reg.cell(lon,lat,{dE:dE[j],dW:dW[j],dN:dN[j],dS:dS[j],wl:wl[j]});o.h=Math.max(15,o.h);HH[i]=o.h;TT.set(o.T,i*12);PP.set(o.P,i*12);KK[i]=kop(o.T,o.P,lat)}
  return{HH,TT,PP,KK,ALL}}
