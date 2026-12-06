// 自然環境・産業のデータ（海流・風・農作物・鉱産物・地体構造・植生・土壌）
const CURRENTS=[
 ['黒潮',1,[[122,21],[123.5,25],[127,28.5],[131,31.5],[135.5,33.2],[140,35],[143,36.5],[150,37.5],[158,38.5]]],
 ['親潮',0,[[163,52],[156,47],[149,44],[145,42],[142.5,39.5],[141.8,37.5]]],
 ['対馬海流',1,[[127.5,32.5],[130,34.8],[133,36.2],[137,38.2],[139.5,41],[140.5,43.5]]],
 ['リマン海流',0,[[140.5,49],[138.5,46],[135,43],[131.5,40.5],[129.8,38]]],
 ['北太平洋海流',1,[[158,40],[170,41.5],[180,42]]],
 ['北赤道海流',1,[[180,13],[165,13.5],[150,14],[135,15],[127,15.5]]],
 ['北赤道海流',1,[[-110,13],[-130,13],[-150,13],[-170,13]]],
 ['南赤道海流',1,[[-82,-3],[-95,-4],[-110,-5],[-130,-6],[-150,-7]]],
 ['カリフォルニア海流',0,[[-129,48],[-127,42],[-123,36],[-119,30],[-115,23]]],
 ['アラスカ海流',1,[[-142,50],[-137,54],[-140,58.5],[-148,59.5],[-156,56.5]]],
 ['メキシコ湾流',1,[[-81,24.5],[-79.8,28],[-77.5,32.5],[-74,35.8],[-68,38.5],[-58,40.5],[-46,42.5]]],
 ['北大西洋海流',1,[[-44,46],[-32,50],[-20,54],[-10,58],[0,61.5],[8,64.5],[15,68.5],[25,71.8]]],
 ['ラブラドル海流',0,[[-62,64],[-58,58],[-54,53],[-51,48.5],[-50,45]]],
 ['東グリーンランド海流',0,[[-14,76],[-20,71],[-29,66],[-38,62],[-44,59.5]]],
 ['北赤道海流',1,[[-18,16],[-30,15.5],[-45,15],[-58,15.5],[-70,16.5],[-80,18]]],
 ['カナリア海流',0,[[-13,41],[-12.5,35],[-14.5,29.5],[-18,24],[-20,18]]],
 ['ギニア海流',1,[[-17,7],[-10,5],[-3,4.3],[4,3.6],[8.5,3]]],
 ['南赤道海流',1,[[8,-2],[-5,-3],[-18,-4.5],[-30,-6],[-34,-7]]],
 ['ベンゲラ海流',0,[[18,-35.5],[15,-30],[13,-24],[11.5,-18],[10.5,-12]]],
 ['ブラジル海流',1,[[-34.3,-9],[-37,-15],[-39.5,-21],[-45,-26],[-50,-31],[-53.5,-36]]],
 ['フォークランド海流',0,[[-65,-56.5],[-63,-51],[-60,-46],[-57,-41],[-55,-37]]],
 ['ペルー海流',0,[[-76.5,-46],[-76,-38],[-73.5,-30],[-73.5,-22],[-77,-15],[-81.5,-7],[-83,-2]]],
 ['南赤道海流',1,[[112,-12],[95,-13],[80,-14],[65,-15],[52,-14]]],
 ['モザンビーク海流',1,[[41.5,-11],[40.8,-17],[37.5,-23],[34.5,-28]]],
 ['アガラス海流',1,[[33.5,-29],[30,-32],[25,-35],[19,-37.5]]],
 ['東オーストラリア海流',1,[[156,-14],[155,-21],[154.5,-27],[152.8,-32],[151.5,-37.5]]],
 ['西オーストラリア海流',0,[[114,-36],[111.5,-31],[110.5,-25],[110,-19]]],
 ['南極環流（西風漂流）',0,[[-80,-55.5],[-65,-58],[-50,-55],[-35,-50],[-15,-46],[5,-44.5]]],
 ['南極環流（西風漂流）',0,[[110,-46],[125,-46.5],[140,-47.5],[155,-48],[170,-49],[180,-50]]],
 ['南極環流（西風漂流）',0,[[30,-44],[50,-45],[70,-45.5],[90,-46]]]
];
const LOCAL_WINDS=[
 ['フェーン',[9.3,45.6],[9.6,47.4],'山を越えて反対側に吹き下ろす、暖かく乾いた風（アルプスの北側）'],
 ['ミストラル',[4.8,45.4],[4.6,43.4],'ローヌ川の谷を地中海へ吹き下ろす、冷たく乾いた北風'],
 ['ボラ',[16.3,45.4],[15,44.2],'冬にアドリア海沿岸へ吹き下ろす、冷たい北東風'],
 ['シロッコ',[12,32.5],[14.5,37.8],'サハラから地中海を越えてイタリアに吹く、高温の南風'],
 ['ハルマッタン',[12,20],[2,9.5],'乾季にサハラからギニア湾岸へ吹く、砂ぼこりを含む乾いた北東風'],
 ['ギブリ',[14,26.5],[14,32],'リビアに吹く、サハラからの熱風'],
 ['カムシン',[29,23.5],[31,30],'春にエジプトへ吹く、砂を含んだ熱風'],
 ['シャマール',[43,34.5],[50,28],'イラクからペルシア湾へ吹く、乾いた北西風'],
 ['ロー',[71,29.5],[80,26.5],'初夏の北インドに吹く、乾いた熱風'],
 ['やませ',[146.5,42],[141.4,39],'初夏に東北地方の太平洋側へ吹く、冷たく湿った北東風（冷害の原因）'],
 ['からっ風',[138.2,37.4],[139.6,36],'冬に関東平野へ吹き下ろす、冷たく乾いた北西風'],
 ['ブラン',[73,55.5],[70,48.5],'シベリアやカザフステップで猛吹雪を伴う冬の強風'],
 ['チヌーク',[-117.5,49.8],[-113,51.2],'ロッキー山脈の東側に吹き下ろす、暖かく乾いた風'],
 ['サンタアナ',[-115.5,35],[-118.8,33.7],'秋冬に内陸から南カリフォルニアへ吹く、高温で乾いた風'],
 ['ノーザー',[-100,37],[-96.5,29],'冬に北からテキサスやメキシコ湾岸へ吹き込む寒風'],
 ['ブリザード',[-104,54],[-99.5,46.5],'北アメリカの平原で吹く、猛吹雪を伴う寒風'],
 ['パンペロ',[-66,-38.5],[-58.6,-34.3],'パンパに吹く、冷たく乾いた南西風'],
 ['ゾンダ',[-71,-32.4],[-68.6,-32.9],'アンデス山脈を越えて吹き下ろす、高温で乾いた風'],
 ['ブリックフィールダー',[136.5,-27],[144.5,-37],'オーストラリア内陸から南東部へ吹く、乾いた熱風']
];
function windAt(lat,m){const sh=5*(-Math.cos(2*Math.PI*m/12)),L=lat-sh,a=Math.abs(L),ns=L>=0?1:-1;
  let u,v,z0,z1;if(a<30){u=-1;v=-0.55*ns;z0=0;z1=30}else if(a<60){u=1;v=0.5*ns;z0=30;z1=60}else{u=-1;v=-0.35*ns;z0=60;z1=90}
  const f=Math.pow(Math.sin(Math.PI*(a-z0)/(z1-z0)),0.6);return[u*f,v*f]}

const MONSOON=[
 [55,100,0,32,[1,0.8],[-1,-0.7]],
 [95,125,-3,25,[0.8,0.8],[-0.8,-0.8]],
 [100,152,-13,-2,[-1,0.6],[1,-0.6]],
 [110,152,-20,-10,[-1,0.6],[1,-0.6]],
 [105,146,22,50,[-0.6,1],[0.8,-1]],
 [-20,15,3,18,[0.6,1],[-0.8,-0.8]],
 [38,60,-5,12,[1,0.8],[-1,-0.8]],
 [-115,-100,20,35,[-0.3,1],[0,0]]
];
const DIR8=['東','北東','北','北西','西','南西','南','南東'];
function fromName(u,v){const ang=Math.atan2(-v,-u),k=((Math.round(ang/(Math.PI/4))%8)+8)%8;return DIR8[k]}
function monsoonAt(lon,lat,m){const s=Math.cos(2*Math.PI*(m-7)/12),mag=Math.min(1,Math.abs(s)*1.25);let u=0,v=0,wt=0;
  MONSOON.forEach(([a,b,c,d,su,wi])=>{const w=sig((lon-a)/1.5)*sig((b-lon)/1.5)*sig((lat-c)/1.5)*sig((d-lat)/1.5);if(w<0.02)return;const dv=s>0?su:wi;u+=w*dv[0];v+=w*dv[1];wt+=w});
  if(wt<0.3)return[0,0];const n=Math.hypot(u,v)||1;const f=Math.min(1,wt)*mag;return[u/n*f,v/n*f]}

const ICON={
wheat:'<path d="M12 22V9" stroke="#8A6A1F" stroke-width="1.6" fill="none"/><g fill="#D9A62E" stroke="#8A6A1F" stroke-width=".5"><ellipse cx="12" cy="4" rx="1.6" ry="2.6"/><ellipse cx="9.6" cy="7.4" rx="1.4" ry="2.4" transform="rotate(-35 9.6 7.4)"/><ellipse cx="14.4" cy="7.4" rx="1.4" ry="2.4" transform="rotate(35 14.4 7.4)"/><ellipse cx="9.6" cy="11.4" rx="1.4" ry="2.4" transform="rotate(-35 9.6 11.4)"/><ellipse cx="14.4" cy="11.4" rx="1.4" ry="2.4" transform="rotate(35 14.4 11.4)"/><ellipse cx="9.8" cy="15.2" rx="1.3" ry="2.2" transform="rotate(-35 9.8 15.2)"/><ellipse cx="14.2" cy="15.2" rx="1.3" ry="2.2" transform="rotate(35 14.2 15.2)"/></g>',
corn:'<path d="M12 3c3 0 4.2 4 4.2 9s-1.5 8-4.2 8-4.2-3-4.2-8S9 3 12 3z" fill="#F2C230" stroke="#B88A10" stroke-width=".6"/><g stroke="#C99A16" stroke-width=".5"><path d="M9 8h6M8.4 11h7.2M8.4 14h7.2M9 17h6M12 4v15"/></g><path d="M12 21c-4-1-7-5-6.5-11 1.5 3 3.5 6 6.5 7.5zM12 21c4-1 7-5 6.5-11-1.5 3-3.5 6-6.5 7.5z" fill="#5FA03A" stroke="#3E7424" stroke-width=".5"/>',
potato:'<path d="M5 13c0-4.5 3.5-7.5 8-7 4.5.4 6.5 3.8 6 7.5-.5 4-4 6-8 5.5S5 16.5 5 13z" fill="#C79A5B" stroke="#8C6633" stroke-width=".8"/><g fill="#8C6633"><circle cx="9.5" cy="11" r=".8"/><circle cx="14" cy="9.5" r=".7"/><circle cx="15.5" cy="14" r=".8"/><circle cx="11" cy="15.5" r=".7"/></g>',
beet:'<path d="M12 9c3.2 0 4.6 2.2 4 5.2-.6 3-2.6 6.2-4 8-1.4-1.8-3.4-5-4-8C7.4 11.2 8.8 9 12 9z" fill="#F4EAD2" stroke="#A8936A" stroke-width=".7"/><path d="M12 9.5C10 6 7.5 4.5 5.5 5c1 2 3 4 6 4.5zM12 9.5c2-3.5 4.5-5 6.5-4.5-1 2-3 4-6 4.5zM12 9.5c0-3 .3-5.5 0-7.5-1 1.8-1.2 4.5 0 7.5z" fill="#4E9A35" stroke="#2F6B1E" stroke-width=".5"/>',
grape:'<path d="M12 4c1.5-1.5 4-2 6-1-1 2-3.5 3-6 2z" fill="#4E9A35"/><path d="M12 5v2.5" stroke="#6B4A2A" stroke-width="1.2"/><g fill="#7B3FA0" stroke="#4E2468" stroke-width=".5"><circle cx="8.5" cy="9.5" r="2.2"/><circle cx="12" cy="9.5" r="2.2"/><circle cx="15.5" cy="9.5" r="2.2"/><circle cx="10.2" cy="13.2" r="2.2"/><circle cx="13.8" cy="13.2" r="2.2"/><circle cx="12" cy="16.8" r="2.2"/><circle cx="12" cy="20.2" r="1.8"/></g>',
olive:'<path d="M3 20C8 15 14 10 21 4" stroke="#6B5A2A" stroke-width="1.2" fill="none"/><g fill="#7C9A3A" stroke="#4F6A1E" stroke-width=".4"><path d="M8 15c-3-1-5 0-6 1 2 1 4 1 6-1z"/><path d="M14 9.5c0-3 1.5-5 3-5.5 0 2-1 4-3 5.5z"/><path d="M17 7c3 .5 4.5 2 5 3-2 0-4-.5-5-3z"/></g><ellipse cx="10.5" cy="15.5" rx="2.2" ry="3" fill="#4A5A20" transform="rotate(30 10.5 15.5)"/><ellipse cx="15" cy="12.5" rx="2" ry="2.8" fill="#6E8A2A" transform="rotate(30 15 12.5)"/>',
citrus:'<circle cx="12" cy="13.5" r="7.5" fill="#F39A1E" stroke="#C46F0A" stroke-width=".7"/><circle cx="12" cy="13.5" r="5.2" fill="#FBBF4A"/><g stroke="#F39A1E" stroke-width=".8"><path d="M12 8.3v10.4M6.8 13.5h10.4M8.3 9.8l7.4 7.4M15.7 9.8l-7.4 7.4"/></g><path d="M12 6c1-2.5 3.5-3.5 5.5-3-1 2.2-3 3.3-5.5 3z" fill="#4E9A35"/>',
sunflower:'<g fill="#F6C31C" stroke="#C99510" stroke-width=".4"><ellipse cx="12" cy="4.3" rx="2" ry="3"/><ellipse cx="12" cy="19.7" rx="2" ry="3"/><ellipse cx="4.3" cy="12" rx="3" ry="2"/><ellipse cx="19.7" cy="12" rx="3" ry="2"/><ellipse cx="6.6" cy="6.6" rx="2" ry="3" transform="rotate(-45 6.6 6.6)"/><ellipse cx="17.4" cy="17.4" rx="2" ry="3" transform="rotate(-45 17.4 17.4)"/><ellipse cx="17.4" cy="6.6" rx="2" ry="3" transform="rotate(45 17.4 6.6)"/><ellipse cx="6.6" cy="17.4" rx="2" ry="3" transform="rotate(45 6.6 17.4)"/></g><circle cx="12" cy="12" r="4.3" fill="#6B3E1A"/><g fill="#3E2410"><circle cx="11" cy="11" r=".6"/><circle cx="13" cy="11.5" r=".6"/><circle cx="12" cy="13.2" r=".6"/></g>',
coffee:'<path d="M3 6c5 1 10 4 18 12" stroke="#6B4A2A" stroke-width="1.2" fill="none"/><path d="M6 5c-1-2.5 1-4 3-3.5 0 2-1 3.2-3 3.5zM16 11c2.5-1 4.5 0 5 1.5-2 .8-4 .5-5-1.5z" fill="#3E8A30"/><g stroke="#7A1010" stroke-width=".5"><ellipse cx="9" cy="10.5" rx="2.4" ry="2.9" fill="#C8222A"/><ellipse cx="13.3" cy="12.8" rx="2.4" ry="2.9" fill="#D9363E"/><ellipse cx="11" cy="16" rx="2.3" ry="2.7" fill="#A8161D"/></g>',
cacao:'<path d="M12 2.5c4 1.5 6 5.5 6 9.5s-2.5 8.5-6 9.5c-3.5-1-6-5.5-6-9.5s2-8 6-9.5z" fill="#C4782A" stroke="#7E4512" stroke-width=".7"/><g stroke="#8E5218" stroke-width=".8" fill="none"><path d="M12 3v18"/><path d="M9 4.5C8 8 8 15 9 19.5"/><path d="M15 4.5c1 3.5 1 10.5 0 15"/></g><path d="M12 2.5V1" stroke="#5E8A2A" stroke-width="1.5"/>',
palm:'<path d="M12 21v-4" stroke="#6B4A2A" stroke-width="1.5"/><g stroke="#7A1E0A" stroke-width=".35"><circle cx="12" cy="9" r="2" fill="#E2531B"/><circle cx="8.6" cy="10.5" r="2" fill="#C8401A"/><circle cx="15.4" cy="10.5" r="2" fill="#D24A1A"/><circle cx="10.2" cy="13.6" r="2" fill="#E8641F"/><circle cx="13.8" cy="13.6" r="2" fill="#B8361A"/><circle cx="12" cy="16.5" r="2" fill="#D9561C"/><circle cx="10.5" cy="6.2" r="1.8" fill="#2B1A12"/><circle cx="13.6" cy="6.4" r="1.8" fill="#C8401A"/></g>',
peanut:'<path d="M9 3.5c3 0 4.5 2.5 4 5-.3 1.6.4 2.7 1.8 3.7 2.4 1.7 3.2 4.6 1.6 6.8-1.6 2.3-5 2.6-7 .6-1.2-1.2-1.4-2.6-1-4 .4-1.4-.2-2.6-1.4-3.5C4.2 10.3 4 7 5.8 5.2 6.6 4.1 7.7 3.5 9 3.5z" fill="#DDB27A" stroke="#9C7140" stroke-width=".7"/><g stroke="#B88B52" stroke-width=".5" fill="none"><path d="M6.5 6.5l4 4M8 5l3 3M12.5 14l3.5 3.5M11.5 16l3 3"/></g>',
tea:'<path d="M12 22v-8" stroke="#3E6B24" stroke-width="1.3"/><path d="M12 14C6 13 3.5 8.5 4 4c4.5.5 8 4 8 10z" fill="#4E9A35" stroke="#2F6B1E" stroke-width=".6"/><path d="M12 14c6-1 8.5-5.5 8-10-4.5.5-8 4-8 10z" fill="#62B048" stroke="#2F6B1E" stroke-width=".6"/><path d="M12 13.5c-1-3-.6-6.5 0-9.5.6 3 1 6.5 0 9.5z" fill="#8FCB6A"/><path d="M7 7l5 6.5M17 7l-5 6.5" stroke="#2F6B1E" stroke-width=".4"/>',
cotton:'<path d="M4 17c2.5 3 5 4 8 4s5.5-1 8-4c-2.5 1-5.5 1.5-8 1.5S6.5 18 4 17z" fill="#7A5230"/><g fill="#FFFFFF" stroke="#B9B2A6" stroke-width=".7"><circle cx="8" cy="12" r="4"/><circle cx="16" cy="12" r="4"/><circle cx="12" cy="8.5" r="4.3"/><circle cx="12" cy="14.5" r="4"/></g>',
date:'<path d="M12 22c-.5-5 0-9 .3-12" stroke="#8A5A2A" stroke-width="1.8" fill="none"/><g fill="#3E8A30"><path d="M12.3 10C9 6 5 6 2.5 8 6 7.5 9 8.5 12.3 10z"/><path d="M12.3 10c3.3-4 7.3-4 9.7-2-3.5-.5-6.5.5-9.7 2z"/><path d="M12.3 10C11 5.5 8 3 5 3c3 1.5 5.5 4 7.3 7z"/><path d="M12.3 10c1.3-4.5 4.3-7 7.3-7-3 1.5-5.5 4-7.3 7z"/></g><g fill="#B5651D"><circle cx="10.2" cy="12" r="1.1"/><circle cx="11.6" cy="13.2" r="1.1"/><circle cx="14" cy="12.2" r="1.1"/><circle cx="13" cy="13.6" r="1.1"/></g>',
cane:'<g stroke="#2F6B1E" stroke-width=".5"><rect x="6" y="5" width="3" height="17" rx="1.2" fill="#7DB84A"/><rect x="10.5" y="3" width="3" height="19" rx="1.2" fill="#93C858"/><rect x="15" y="6" width="3" height="16" rx="1.2" fill="#7DB84A"/></g><g stroke="#2F6B1E" stroke-width=".9"><path d="M6 10h3M6 15h3M10.5 8h3M10.5 13h3M10.5 18h3M15 11h3M15 16h3"/></g><path d="M12 3C10 1 7 1 5 2.5M12 3c2-2 5-2 7 0" stroke="#3E8A30" stroke-width="1.1" fill="none"/>',
vanilla:'<g stroke="#2A160A" stroke-width=".5"><path d="M5 21C7 14 9 8 12.5 3" stroke="#4A2A12" stroke-width="2.2" fill="none"/><path d="M9 21.5C11 15 13 9 16.5 4" stroke="#5A3418" stroke-width="2.2" fill="none"/><path d="M13 21.8C15 16 17 10 20 5.5" stroke="#3E220E" stroke-width="2.2" fill="none"/></g><path d="M12.5 3c1-1.5 2.5-2 3.5-1.5" stroke="#4E9A35" stroke-width="1" fill="none"/>',
dairy:'<path d="M5.5 8C3 7 2 8.5 2.5 9.5 3.5 11 5 10 6 9.5zM18.5 8c2.5-1 3.5.5 3 1.5-1 1.5-2.5.5-3.5 0z" fill="#E8E2D6" stroke="#6B6358" stroke-width=".5"/><path d="M7 5.5c3-2 7-2 10 0 1.5 3 1.5 7 0 10.5-1 2.5-3 4-5 4s-4-1.5-5-4C5.5 12.5 5.5 8.5 7 5.5z" fill="#FFFFFF" stroke="#6B6358" stroke-width=".7"/><path d="M7 5.5c1.5-1 3-1.4 4-1.3-.5 2-2.5 3.5-4.6 3.8z" fill="#2A2A2A"/><path d="M14.5 9c1.5 0 2.5 1 2.5 2.5-1.5.3-3-.6-2.5-2.5z" fill="#2A2A2A"/><ellipse cx="12" cy="16.5" rx="3.6" ry="2.6" fill="#F2B8B0" stroke="#B87A72" stroke-width=".5"/><circle cx="10.6" cy="16.6" r=".6" fill="#7A4A44"/><circle cx="13.4" cy="16.6" r=".6" fill="#7A4A44"/><circle cx="9.3" cy="10.5" r=".9" fill="#222"/><circle cx="14.7" cy="10.5" r=".9" fill="#222"/>',
sheep:'<g fill="#FFFFFF" stroke="#9C968C" stroke-width=".6"><circle cx="9" cy="10" r="3.4"/><circle cx="13.5" cy="9" r="3.4"/><circle cx="16.5" cy="12" r="3"/><circle cx="12" cy="13.5" r="3.6"/><circle cx="7.5" cy="13.5" r="3"/></g><g stroke="#3A3530" stroke-width="1.3"><path d="M9 16v4.5M14.5 16v4.5"/></g><ellipse cx="4.5" cy="11" rx="2.4" ry="2" fill="#3A3530"/><circle cx="3.9" cy="10.5" r=".45" fill="#fff"/>',
reindeer:'<g stroke="#7A5A30" stroke-width="1.3" fill="none" stroke-linecap="round"><path d="M9 9C7 6 6 4 6.5 2M7.2 5.5C5.5 5 4.2 4 3.5 2.5M8 7.3C6.3 7.5 4.8 7 3.5 6"/><path d="M15 9c2-3 3-5 2.5-7M16.8 5.5c1.7-.5 3-1.5 3.7-3M16 7.3c1.7.2 3.2-.3 4.5-1.3"/></g><path d="M9 9.5c1-1 5-1 6 0 .8 2 .4 5-.6 7.5-.6 1.6-1.4 3.5-2.4 4-1-.5-1.8-2.4-2.4-4-1-2.5-1.4-5.5-.6-7.5z" fill="#A87A48" stroke="#6B4A28" stroke-width=".6"/><path d="M8.8 10.5C7 10 6 11 6 12c1.3.3 2.4-.2 3-1zM15.2 10.5c1.8-.5 2.8.5 2.8 1.5-1.3.3-2.4-.2-3-1z" fill="#A87A48"/><circle cx="10.6" cy="12.5" r=".7" fill="#222"/><circle cx="13.4" cy="12.5" r=".7" fill="#222"/><circle cx="12" cy="20.2" r="1.3" fill="#3A2A1A"/>',
forest:'<path d="M8 3l5 8h-2.5l4 6.5H4l3.5-6.5H5z" fill="#2F7A3A" stroke="#1D5426" stroke-width=".5"/><path d="M16 6l4.5 7h-2.2l3.5 6H12l3.2-6H13z" fill="#3E8E46" stroke="#1D5426" stroke-width=".5"/><path d="M8 17.5V21M17 19v2.5" stroke="#6B4A2A" stroke-width="1.5"/>',
rubber:'<path d="M8 2v20M15 2v20" stroke="#6B4A2A" stroke-width="0"/><rect x="7.5" y="2" width="7" height="20" rx="2" fill="#8A6038" stroke="#5E3E1E" stroke-width=".6"/><path d="M7.5 8l7 3M7.5 10.5l7 3" stroke="#3E2610" stroke-width=".8"/><path d="M14.5 13.5c1.5 1 2 2.3 2 3.5" stroke="#F4F1E8" stroke-width="1.2" fill="none"/><path d="M14.5 17.5h5v3.2c0 .8-.6 1.3-1.3 1.3h-2.4c-.7 0-1.3-.5-1.3-1.3z" fill="#D9D2C0" stroke="#7A7262" stroke-width=".5"/><path d="M15 18.3h4" stroke="#FFFFFF" stroke-width="1"/>',
rice:'<path d="M12 22c0-6-1-11-4-15" stroke="#8A7A2A" stroke-width="1.3" fill="none"/><path d="M12 22c.5-6 2-10 5-13" stroke="#6E9A2A" stroke-width="1.1" fill="none"/><g fill="#E8C34A" stroke="#A88A1E" stroke-width=".4"><ellipse cx="8" cy="7" rx="1" ry="1.7" transform="rotate(-20 8 7)"/><ellipse cx="6.6" cy="9.5" rx="1" ry="1.7" transform="rotate(-10 6.6 9.5)"/><ellipse cx="9.4" cy="9.6" rx="1" ry="1.7" transform="rotate(-30 9.4 9.6)"/><ellipse cx="6.4" cy="12.4" rx="1" ry="1.7"/><ellipse cx="9" cy="12.6" rx="1" ry="1.7" transform="rotate(-20 9 12.6)"/><ellipse cx="7" cy="15.3" rx="1" ry="1.6"/><ellipse cx="9.6" cy="15.4" rx="1" ry="1.6" transform="rotate(-15 9.6 15.4)"/><ellipse cx="7.8" cy="4.4" rx=".9" ry="1.5" transform="rotate(-25 7.8 4.4)"/></g><path d="M17 9c1.5-2.5 3.5-3.5 5-3.5-1 2-3 3.5-5 3.5z" fill="#6E9A2A"/>',
soy:'<path d="M12 22V4" stroke="#6B8A2A" stroke-width="1.2"/><g fill="#9CC25A" stroke="#5E7E22" stroke-width=".5"><path d="M12 7c-4 0-6 1.5-6.5 4 3 .3 5.5-1 6.5-4z"/><path d="M12 12c4 0 6 1.5 6.5 4-3 .3-5.5-1-6.5-4z"/></g><g fill="#C9B25A" stroke="#8A7A2A" stroke-width=".5"><path d="M12 5c3-.5 5 .5 6 2.5-1.5 1-4 1-6-1z"/><path d="M12 10c-3-.5-5 .5-6 2.5 1.5 1 4 1 6-1z"/><path d="M12 15c3-.5 5 .5 6 2.5-1.5 1-4 1-6-1z"/><path d="M12 18c-3-.5-5 .5-6 2.5 1.5 1 4 1 6-1z"/></g>',
banana:'<path d="M17 3l1.5 1.5" stroke="#6B4A2A" stroke-width="1.6"/><g stroke="#B8920E" stroke-width=".6"><path d="M17.5 4.5C14 6 9 11 4 12c1 3.5 5 4 9 1.5 3.5-2.2 5.5-6 4.5-9z" fill="#F5CF2A"/><path d="M17.5 4.5C16 8 13 14 7 17c1.5 3 6 2.5 9-1 2.6-3 3-8 1.5-11.5z" fill="#F9DC4A"/><path d="M17.5 4.5c0 4-1 10-5.5 15 2.5 2 6 .5 7.5-3.5 1.4-3.8.5-8.5-2-11.5z" fill="#F2C51C"/></g>',
cattle:'<path d="M5 6C2.5 5 2 3 3 2c1 1.3 2.3 2 3.5 2.2zM19 6c2.5-1 3-3 2-4-1 1.3-2.3 2-3.5 2.2z" fill="#E8E2D6" stroke="#6B6358" stroke-width=".5"/><path d="M5.8 8C3.5 7.5 2.5 9 3 10c1 1.2 2.5.6 3.2 0zM18.2 8c2.3-.5 3.3 1 2.8 2-1 1.2-2.5.6-3.2 0z" fill="#8A4E2A"/><path d="M7 5.5c3-2 7-2 10 0 1.5 3 1.5 7 0 10.5-1 2.5-3 4-5 4s-4-1.5-5-4C5.5 12.5 5.5 8.5 7 5.5z" fill="#9A5A30" stroke="#5E361A" stroke-width=".7"/><path d="M10 6c1-1 3-1 4 0-.3 2-1 3-2 3s-1.7-1-2-3z" fill="#FFFFFF"/><ellipse cx="12" cy="16.5" rx="3.6" ry="2.6" fill="#D9A890" stroke="#8A5A44" stroke-width=".5"/><circle cx="10.6" cy="16.6" r=".6" fill="#5A3020"/><circle cx="13.4" cy="16.6" r=".6" fill="#5A3020"/><circle cx="9.3" cy="10.5" r=".9" fill="#222"/><circle cx="14.7" cy="10.5" r=".9" fill="#222"/>',
jute:'<g stroke="#4E7A2A" stroke-width="1.1"><path d="M7 22V5M10 22V3M13 22V4M16 22V6"/></g><g fill="#6EA03A"><path d="M7 5c-2-1-3.5-1-4.5 0 1.5 1.2 3 1.2 4.5 0zM10 3c2-1 3.5-1 4.5 0-1.5 1.2-3 1.2-4.5 0zM13 4c-2-1-3.5-1-4.5 0 1.5 1.2 3 1.2 4.5 0zM16 6c2-1 3.5-1 4.5 0-1.5 1.2-3 1.2-4.5 0z"/></g><path d="M5 15.5h13.5v3.5H5z" fill="#D9B36A" stroke="#9C7A3A" stroke-width=".6"/><path d="M5 17.2h13.5" stroke="#9C7A3A" stroke-width=".5"/>',
dia:'<path d="M6 4h12l4 5-10 12L2 9z" fill="#BFE6F5" stroke="#3D8FB8" stroke-width=".8"/><path d="M2 9h20M6 4l3 5 3-5 3 5 3-5M9 9l3 12 3-12" stroke="#3D8FB8" stroke-width=".6" fill="none"/><path d="M7 5.5l1.5 2.5" stroke="#FFFFFF" stroke-width="1"/>',
cassava:'<path d="M12 9V3M12 6l-4-3.5M12 6l4-3.5M12 4.5L9.5 1.8M12 4.5l2.5-2.7" stroke="#4E8A2A" stroke-width="1.1" fill="none" stroke-linecap="round"/><g fill="#6EA03A"><ellipse cx="7.3" cy="2.8" rx="1.8" ry=".7" transform="rotate(35 7.3 2.8)"/><ellipse cx="16.7" cy="2.8" rx="1.8" ry=".7" transform="rotate(-35 16.7 2.8)"/></g><g stroke="#6B4320" stroke-width=".6"><path d="M11.5 9c-3 1-6.5 5-7.5 11 2.6-.6 6-4.6 7.5-11z" fill="#A8743E"/><path d="M12 9c.2 4 0 9-1 13 2.3-1.5 3.3-7 1-13z" fill="#B98448"/><path d="M12.5 9c3 1 6.5 5 7.5 10.5-2.6-.4-6-4.3-7.5-10.5z" fill="#9C6A36"/></g><path d="M6 17.5l2-2M17.6 16.5l-1.8-1.6" stroke="#F1E3C8" stroke-width=".6"/>',
pig:'<path d="M6 7.5L4.5 3.5 9 5.5zM18 7.5l1.5-4L15 5.5z" fill="#E58FA6" stroke="#B85A75" stroke-width=".6"/><ellipse cx="12" cy="13" rx="8" ry="7" fill="#F4A9BC" stroke="#B85A75" stroke-width=".8"/><ellipse cx="12" cy="15.6" rx="3.6" ry="2.6" fill="#EB8AA3" stroke="#B85A75" stroke-width=".6"/><ellipse cx="10.6" cy="15.6" rx=".7" ry="1" fill="#8A3550"/><ellipse cx="13.4" cy="15.6" rx=".7" ry="1" fill="#8A3550"/><circle cx="8.8" cy="10.8" r=".9" fill="#2a2a2a"/><circle cx="15.2" cy="10.8" r=".9" fill="#2a2a2a"/>',
coconut:'<path d="M12.5 22c.3-5-.5-10-2-14" stroke="#7A5A30" stroke-width="1.6" fill="none"/><g fill="#3E8E46" stroke="#1D5426" stroke-width=".4"><path d="M10.5 8C8 5 5 4.5 2.5 5.5 5 6 7.5 7 10.5 8z"/><path d="M10.5 8C9 4.5 9.5 2 11 1c0 2.5.3 4.5-.5 7z"/><path d="M10.5 8c2.5-3 6-3.5 9-2.5-3 .5-6 1.3-9 2.5z"/><path d="M10.5 8c3-.5 6.5 1 8.5 4-3-1.2-5.5-2.5-8.5-4z"/><path d="M10.5 8c-2.5 0-5.5 2-6.5 5 2.5-1.5 4.5-3 6.5-5z"/></g><circle cx="9.8" cy="10" r="1.6" fill="#8A5A2A" stroke="#5A3A1A" stroke-width=".4"/><circle cx="12" cy="10.3" r="1.6" fill="#7A4E22" stroke="#5A3A1A" stroke-width=".4"/><circle cx="10.9" cy="12.1" r="1.6" fill="#8A5A2A" stroke="#5A3A1A" stroke-width=".4"/>'
};
function svgIcon(k,size){return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true">${ICON[k]}</svg>`}

const AG_KIND={wheat:'小麦',corn:'とうもろこし',potato:'じゃがいも',beet:'てんさい（砂糖大根）',grape:'ぶどう（ワイン）',olive:'オリーブ',citrus:'オレンジ・柑橘類',sunflower:'ひまわり',coffee:'コーヒー',cacao:'カカオ',palm:'油やし（パーム油）',peanut:'落花生',tea:'茶',cotton:'綿花',date:'なつめやし',cane:'さとうきび',vanilla:'バニラ',dairy:'酪農',sheep:'羊（牧羊）',reindeer:'トナカイの遊牧',forest:'林業（タイガ）',rubber:'天然ゴム',rice:'米',soy:'大豆',banana:'バナナ',cattle:'肉牛（牧牛）',jute:'ジュート',cassava:'キャッサバ',pig:'豚（養豚）',coconut:'ココやし（コプラ）'};
const MN_KIND={oil:['油','石油','#1d1d1f'],gas:['ガ','天然ガス','#5b6470'],coal:['炭','石炭','#3a3330'],fe:['Fe','鉄鉱石','#8a4a25'],cu:['Cu','銅','#c06a1f'],au:['Au','金','#c9a000'],dia:['','ダイヤモンド',''],ni:['Ni','ニッケル','#3d6a8f'],co:['Co','コバルト','#2449a6'],pt:['Pt','白金（プラチナ）','#6f7d8a'],u:['U','ウラン','#2f8a3a'],al:['Al','ボーキサイト','#a3472a'],p:['P','りん鉱石','#7d6532'],mn:['Mn','マンガン','#6a4a8f'],k:['K','カリ塩','#a0365a'],sn:['Sn','すず','#5d7c7a'],ag:['Ag','銀','#8d9aa6'],w:['W','タングステン','#45505c'],ree:['RE','レアアース','#1f7a6e'],li:['Li','リチウム','#2c8fb8'],cr:['Cr','クロム','#6b7d1f']};
const AGRI=[
 ['africa','cacao',-5.5,7],['africa','cacao',-1.5,6.8],['africa','cacao',5,7.3],['africa','cacao',12,4.5],
 ['africa','coffee',38.5,7.5],['africa','coffee',32.5,1],['africa','coffee',37,-3.5],['africa','tea',35.3,-0.4],['africa','tea',34.5,-15.5],
 ['africa','palm',7,5.3],['africa','peanut',-14.8,13.9],['africa','peanut',8,12],['africa','cotton',31,30.6],['africa','cotton',33,14.3],['africa','cotton',-6,12.5],
 ['africa','date',30.5,25.5],['africa','date',5.5,32],['africa','olive',10.2,35],['africa','olive',-5.5,33.8],['africa','citrus',-6.3,34.3],['africa','grape',19,-33.7],
 ['africa','corn',27,-27],['africa','corn',28,-14],['africa','cane',31,-29],['africa','vanilla',49.5,-14.5],['africa','sheep',22,-31.5],['africa','rubber',-9.5,6.5],['africa','wheat',-6.8,34.5],
 ['europe','wheat',2,48.5],['europe','wheat',33,48.5],['europe','wheat',19.5,47],['europe','wheat',-1,52.5],
 ['europe','grape',-0.5,44.8],['europe','grape',4,47.5],['europe','grape',11.2,43.4],['europe','grape',-2.5,42.4],['europe','grape',-7.6,41.2],['europe','grape',7.5,50],
 ['europe','olive',-4,37.7],['europe','olive',16.5,40.8],['europe','olive',22.3,37.5],['europe','citrus',-0.5,39.4],['europe','citrus',14.5,37.5],
 ['europe','potato',11,52.5],['europe','potato',19,52],['europe','potato',27.5,53.5],['europe','beet',3,49.8],['europe','beet',10,51.8],
 ['europe','corn',20.5,45.5],['europe','corn',26,44.5],['europe','corn',0,43.8],['europe','sunflower',35,47.2],['europe','sunflower',27,45],
 ['europe','dairy',9.5,56],['europe','dairy',5.8,52.8],['europe','dairy',8,47],['europe','dairy',-8,52.5],['europe','sheep',-3.8,52.4],['europe','sheep',-4.5,55.8],['europe','cotton',22.5,39.5],['europe','forest',16,63],['europe','forest',26,63],
 ['russia','wheat',40,45.5],['russia','wheat',46,51.5],['russia','wheat',80,53],['russia','sunflower',41,48.5],['russia','beet',37,51],['russia','potato',38,55.5],['russia','dairy',33,58],
 ['russia','tea',39.7,43.7],['russia','reindeer',70,67],['russia','reindeer',130,68],['russia','forest',100,60],['russia','forest',125,58],['russia','forest',50,62],
 ['east-asia','rice',114,29.5],['east-asia','rice',120.5,31],['east-asia','rice',139.2,37.6],['east-asia','rice',127,35.5],['east-asia','wheat',115.5,36.5],['east-asia','wheat',108.5,34.5],['east-asia','soy',126.5,46.5],['east-asia','corn',124.5,43.5],
 ['east-asia','tea',118,28],['east-asia','tea',138.2,34.9],['east-asia','cotton',81,41.2],['east-asia','cotton',116.5,37.8],['east-asia','sheep',105,46],['east-asia','cane',109,23],
 ['southeast-asia','rice',105.5,10],['southeast-asia','rice',100.5,15],['southeast-asia','rice',95.5,17],['southeast-asia','rice',110,-7],['southeast-asia','rice',120.8,15.5],['southeast-asia','rubber',101.5,3.8],['southeast-asia','rubber',100.5,8],['southeast-asia','rubber',103,-1.5],
 ['southeast-asia','palm',102.6,2.6],['southeast-asia','palm',101,0.5],['southeast-asia','palm',113,-1.5],['southeast-asia','coffee',108,12.7],['southeast-asia','banana',125.5,7.5],['southeast-asia','cane',102.5,15.5],
 ['south-asia','rice',88.5,23],['south-asia','rice',80.5,16.5],['south-asia','wheat',75.5,30.5],['south-asia','wheat',72.5,30.5],['south-asia','cotton',76,20],['south-asia','cotton',71,28.5],['south-asia','tea',93.5,26.6],['south-asia','tea',88.3,27],['south-asia','tea',80.8,7],['south-asia','jute',89.5,24],['south-asia','cane',80,27],
 ['central-asia','cotton',66,40.5],['central-asia','cotton',60.5,41.5],['central-asia','cotton',61.5,37.8],['central-asia','wheat',69,53],['central-asia','sheep',67,45],
 ['west-asia','date',44.5,31],['west-asia','date',49.5,25.5],['west-asia','wheat',33,38.5],['west-asia','wheat',49,34],['west-asia','cotton',39,37],['west-asia','olive',36.5,35.5],['west-asia','olive',27.5,38.5],['west-asia','citrus',34.8,32],['west-asia','tea',40.5,41],['west-asia','sheep',40,33],
 ['oceania','wheat',147,-34],['oceania','wheat',117,-31.5],['oceania','sheep',145,-31],['oceania','sheep',171.5,-44],['oceania','cattle',135,-19],['oceania','cattle',145,-23],['oceania','cane',146,-18.5],['oceania','dairy',175.5,-38],['oceania','dairy',145.8,-38.3],['oceania','grape',138.9,-34.5],
 ['anglo-america','wheat',-101,49.5],['anglo-america','wheat',-98.5,38.5],['anglo-america','wheat',-100.5,47.5],['anglo-america','corn',-93.5,42],['anglo-america','soy',-88.5,39.5],['anglo-america','cotton',-101.5,33.6],['anglo-america','cotton',-90.5,33.5],['anglo-america','dairy',-89.5,44.5],['anglo-america','dairy',-76,43],
 ['anglo-america','cattle',-101,41],['anglo-america','cattle',-99,35],['anglo-america','citrus',-81.5,28],['anglo-america','citrus',-119.3,36.3],['anglo-america','grape',-122.4,38.4],['anglo-america','forest',-123,47],['anglo-america','forest',-75,49],
 ['latin-america','coffee',-46.5,-21.5],['latin-america','coffee',-75.6,5],['latin-america','cane',-48,-21.5],['latin-america','cane',-79,22],['latin-america','soy',-55.5,-13],['latin-america','soy',-61,-33],['latin-america','wheat',-61.5,-36],['latin-america','cattle',-59,-37],['latin-america','cattle',-55,-20],
 ['latin-america','banana',-79.9,-1.6],['latin-america','banana',-83.5,10.2],['latin-america','banana',-87.8,15.5],['latin-america','cacao',-39.3,-14.8],['latin-america','cacao',-80.15,-1.2],['latin-america','corn',-101.5,20.5],['latin-america','sheep',-69,-47],['latin-america','grape',-68.8,-33],['latin-america','grape',-71,-34.5],['latin-america','citrus',-49.5,-21],
 ['africa','cassava',7.5,7.6],['africa','cassava',23,-4.5],['africa','cassava',-1.6,7.9],['africa','rubber',-5,5.8],['africa','cattle',39,9.5],
 ['southeast-asia','cassava',102.3,14.8],['southeast-asia','coconut',122.5,13.6],['southeast-asia','coconut',124.8,1.2],['southeast-asia','cacao',120.5,-3.6],['southeast-asia','coffee',104.6,-4.8],['southeast-asia','rubber',106.8,11.6],['southeast-asia','palm',98.9,8.9],['southeast-asia','tea',107.6,-7],['southeast-asia','pig',106.2,20.6],['southeast-asia','cassava',111.6,-7.8],
 ['east-asia','pig',104,30.5],['east-asia','banana',110.6,21.6],['east-asia','grape',89.2,42.9],['east-asia','tea',105.3,21.8],
 ['south-asia','coconut',76.3,10],['south-asia','coconut',79.95,7.6],['south-asia','banana',75.6,21],['south-asia','soy',77,23.3],['south-asia','dairy',72.9,22.6],['south-asia','cane',73.2,31.6],
 ['west-asia','date',58.3,29.1],['west-asia','beet',34,39.8],
 ['europe','pig',1,41.8],['europe','pig',8,52.5],['europe','pig',9.3,55.6],
 ['oceania','cotton',149.6,-29.5],
 ['anglo-america','pig',-95.3,42.9],['anglo-america','beet',-96.8,47.4],
 ['latin-america','cotton',-45.5,-12.4],['latin-america','corn',-53,-24.2],['latin-america','corn',-63.6,-31.5],['latin-america','pig',-51,-27.2],['latin-america','coffee',-88.3,14.6],['latin-america','cane',-96.5,18.8],['latin-america','sunflower',-63,-35],['latin-america','palm',-73.8,7.3],['latin-america','soy',-55.6,-25.6]
];
const MINE=[
 ['africa','oil',6,4.8],['africa','oil',19,28],['africa','oil',6,30.5],['africa','oil',12.5,-7.5],['africa','oil',9,-1],['africa','gas',3.5,32.5],
 ['africa','au',27.5,-26.5],['africa','au',-2,6],['africa','dia',25,-21.5],['africa','dia',23,-6.5],['africa','dia',24.8,-28.7],['africa','cu',28,-12.8],['africa','co',26.5,-10.7],
 ['africa','pt',27.5,-25],['africa','al',-13.5,11],['africa','fe',-12.5,22.7],['africa','fe',23,-27.8],['africa','p',-6.9,32.9],['africa','u',7.4,18.7],['africa','u',15,-22.5],['africa','coal',29.5,-26],['africa','mn',22.9,-27.3],
 ['europe','oil',1.5,57.5],['europe','oil',3,59.5],['europe','gas',6.8,53.2],['europe','gas',4.5,61],['europe','coal',7.2,51.5],['europe','coal',19,50.2],['europe','coal',38,48],
 ['europe','fe',20.2,67.9],['europe','fe',33.4,47.9],['europe','fe',6,49.2],['europe','al',22.5,38.5],['europe','al',17.5,47.2],['europe','cu',16.1,51.4],['europe','k',27.5,52.8],
 ['russia','oil',73,61.5],['russia','oil',53,54.5],['russia','oil',143,52.5],['russia','gas',76.5,66],['russia','gas',55,51.8],['russia','gas',114,61],
 ['russia','coal',87,54],['russia','coal',64,67.5],['russia','coal',124.7,56.7],['russia','fe',37.5,51.3],['russia','dia',114,62.5],['russia','ni',88.2,69.4],['russia','ni',32,68.5],['russia','au',150,62],
 ['east-asia','coal',112.5,37.8],['east-asia','coal',110,39.5],['east-asia','fe',123,41.1],['east-asia','ree',110,41.8],['east-asia','w',114.5,25.8],['east-asia','oil',125,46.6],
 ['southeast-asia','sn',101.1,4.6],['southeast-asia','sn',106,-2.2],['southeast-asia','oil',114.5,4.5],['southeast-asia','oil',101.5,1],['southeast-asia','gas',117.5,0.1],['southeast-asia','coal',116,-1.5],['southeast-asia','ni',121.5,-2.5],['southeast-asia','cu',137.1,-4.05],
 ['south-asia','fe',85.5,22],['south-asia','fe',74.1,15.4],['south-asia','coal',86.5,23.7],['south-asia','oil',71.5,19.5],['south-asia','gas',69.2,28.6],
 ['central-asia','oil',53,46],['central-asia','u',68,44],['central-asia','coal',73.1,49.8],['central-asia','gas',61,37.5],['central-asia','au',64.6,41.5],
 ['west-asia','oil',49.3,25.3],['west-asia','oil',47.9,29.2],['west-asia','oil',44.4,35.5],['west-asia','oil',47.5,30.5],['west-asia','oil',49,31.5],['west-asia','oil',54,24],['west-asia','gas',51.5,25.8],['west-asia','gas',52,27.5],
 ['oceania','fe',118.5,-22.5],['oceania','coal',148.5,-22.5],['oceania','coal',151,-32.5],['oceania','al',141.9,-12.6],['oceania','al',136.8,-12.3],['oceania','au',121.5,-30.8],['oceania','u',136.9,-30.4],['oceania','u',132.9,-12.7],['oceania','ni',165.8,-21.7],['oceania','li',116.1,-33.9],['oceania','gas',116.5,-20],
 ['anglo-america','oil',-102.5,31.8],['anglo-america','oil',-91,28.5],['anglo-america','oil',-148.4,70.2],['anglo-america','oil',-111.5,57],['anglo-america','gas',-78,41],['anglo-america','coal',-81,38],['anglo-america','coal',-105.5,44],['anglo-america','fe',-92.5,47.5],['anglo-america','fe',-66.9,52.9],
 ['anglo-america','cu',-110.7,33],['anglo-america','u',-105.5,58],['anglo-america','ni',-81,46.5],['anglo-america','au',-116.5,40.8],['anglo-america','k',-106,51.5],
 ['latin-america','cu',-68.9,-22.3],['latin-america','cu',-69.1,-24.8],['latin-america','cu',-70.5,-17],['latin-america','ag',-102.6,22.8],['latin-america','ag',-76,-11],['latin-america','sn',-66.6,-18.4],['latin-america','fe',-50.2,-6],['latin-america','fe',-43.2,-19.6],['latin-america','al',-77.3,18.1],['latin-america','al',-56.4,-1.8],
 ['latin-america','oil',-71.5,10],['latin-america','oil',-64,8.5],['latin-america','oil',-92,19.5],['latin-america','oil',-41,-23.5],['latin-america','li',-68.3,-23.5],['latin-america','li',-67.5,-20.2],['latin-america','coal',-72.6,11.1],
 ['africa','cr',29.8,-24.8],['africa','cr',30.6,-19.2],['africa','pt',30.1,-17.8],['africa','dia',20.4,-9.6],['africa','dia',32.3,-19.9],['africa','dia',16.4,-28.4],['africa','mn',13.5,-1.6],['africa','cu',25.5,-10.7],
 ['europe','cr',24.6,65.8],['europe','dia',4.4,51.2,'proc'],['europe','k',10,50.9],
 ['russia','p',33.8,67.6],['russia','k',56.8,59.4],
 ['central-asia','cr',58.3,50.3],['central-asia','u',63.5,40.4],
 ['west-asia','cr',39.3,38.6],['west-asia','dia',34.8,32.1,'proc'],['west-asia','fe',55.3,29.2],['west-asia','k',35.5,31.2],['west-asia','p',36.2,30.6],
 ['south-asia','cr',85.9,21.1],['south-asia','dia',80.3,6.35,'proc'],['south-asia','dia',72.8,21.2,'proc'],['south-asia','al',83,18.9],
 ['east-asia','al',107.6,23.3],['east-asia','cu',117.6,28.9],['east-asia','au',120.3,37.4],['east-asia','p',102.6,24.8],['east-asia','k',95,36.9],['east-asia','li',94,37.8],
 ['southeast-asia','ni',125.5,9.6],['southeast-asia','al',110,0.1],['southeast-asia','w',105.6,21.6],['southeast-asia','sn',98.6,21.6],
 ['oceania','mn',136.6,-13.9],['oceania','ree',122.5,-28.8],
 ['anglo-america','dia',-110.3,64.7],['anglo-america','au',-81.3,48.5],['anglo-america','ree',-115.5,35.5],['anglo-america','p',-82,27.9],
 ['latin-america','ag',-65.75,-19.6],['latin-america','li',-66.9,-24.4],['latin-america','sn',-70.3,-14.2]
];
function segDist(x,y,x1,y1,x2,y2){const dx=x2-x1,dy=y2-y1,L=dx*dx+dy*dy;let t=((x-x1)*dx+(y-y1)*dy)/L;t=Math.max(0,Math.min(1,t));return Math.hypot(x-x1-t*dx,y-y1-t*dy)}
function polyDist(x,y,pl){let d=1e9;for(let k=0;k<pl.length-1;k++)d=Math.min(d,segDist(x,y,pl[k][0],pl[k][1],pl[k+1][0],pl[k+1][1]));return d}
const ALPINE=[[[-9.5,30.5],[-4,32.5],[3,34.8],[9.5,36.5]],[[-1.8,43],[3,42.6]],[[-5.5,36.6],[-2,37.2],[0,38.6]],[[5.5,44.2],[7,46],[10.5,46.5],[13.5,47],[16,47.8]],[[8.5,44.3],[13.2,42.6],[16,40.3],[16,38],[13.5,37.8]],[[14.5,45.5],[19,42.7],[20.5,40.5],[22,38.5],[22.5,37]],[[22.5,43.3],[26.5,42.7]],[[17.5,48.5],[20,49.3],[23,48.8],[25.5,47.5],[26,45.6],[22.5,45.4]],[[23.5,35.3],[26,35.2]]];
const TORNQ=[[57.5,8],[55,14],[52,18],[49.5,24],[47,27],[45.5,28.5]];
function inPoly(x,y,p){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const xi=p[i][0],yi=p[i][1],xj=p[j][0],yj=p[j][1];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c}
const RU_PINK=[[123,73],[128,73.2],[133,78],[200,78],[200,48],[137,48],[134,43],[130,42.5],[131,46],[134,50],[135,54],[141,56],[145,58.5],[142,61],[134,62],[130,65],[126,67.5],[122,70]];
const RU_PURPLE=[
 [[78,50],[81,57],[88,57],[96,56.5],[105,57],[112,58.5],[118,58.5],[122,57.5],[128,56],[134,54],[134,48],[120,49.5],[110,49],[98,50],[90,47.5],[84,47]],
 // タイミル半島北部（ビッランガ山地）とセヴェルナヤゼムリャ：古期造山帯。半島の南側と、その南のプトラナ台地はシベリア卓状地（安定陸塊）
 [[78,74.2],[84,73.9],[92,74.3],[100,74.7],[108,75.2],[115,76],[113,77.4],[106,78],[104,81.5],[92,81.5],[92,78.5],[88,76.4],[82,75.6]]];
// ノヴァヤゼムリャ・ヴァイガチ島・パイホイ丘陵（ウラル山脈の北の延長）：古期造山帯。東のヤマル半島は西シベリア低地なので含めない
const RU_NZ=[[57,68.3],[60.5,68.6],[62.5,69.6],[65,71.5],[67.5,74.5],[70,76.9],[67,77.3],[60,76.6],[54,75],[51.5,72.5],[53.5,70.6],[55.5,70.2]];
const ES_MESETA=[[-7.5,42],[-3,42],[-3,40],[-3.5,38.8],[-6,38.5],[-7.3,40]];
const EU_STABLE=[
 [[-5,48.7],[-1.5,50],[2,51.2],[8,54.8],[8.5,53],[7,51],[6,49.5],[3,47.5],[1.5,46.2],[-0.8,46.5],[-1.5,47.8]],
 [[1.8,45.3],[3.5,45.6],[4.2,44.2],[2.2,43.6]],
 [[21,48],[24.5,48.5],[26.5,47],[25,45.2],[22.5,45.2],[20,45.8]],
 [[20,46.5],[22.2,48]],
 [[5,57.6],[5.3,51.4],[14,50.9],[18,50.4],[25,50.4],[25,57.6]],
];
const AF_ATLAS=[[-9.5,31],[-5,32.5],[-1,34.3],[3,35.7],[8,36.4],[10.5,36.9]];
const AF_MOROCCO=[[-13.8,35],[-6,34.2],[-4.2,32],[-3.2,29.5],[-8.5,27.8],[-13,27.5]];
// ヨーロッパの地体構造：教科書の地図（新期・古期造山帯、安定陸塊）の色を0.25度の格子に読み取ったもの（左上が西経25度・北緯72度）。a=安定陸塊 b=古期造山帯 c=新期造山帯
// 地理資料PDF（地図帳）の内容を要約したデータ。地図の色ではなく文章・分類をここに持つ。
// 色の注意：資料の造山帯の地図は「新期＝オレンジ色、古期＝紫」。アプリの色（新期＝ピンク、古期＝紫、安定陸塊＝黄土色）とは違うので、色ではなく名前で扱う。
const KNOW={
 tect:{
  stable:['安定陸塊','先カンブリア時代に造山運動があったが、古生代以降は安定している陸地。地震や火山活動がほとんど起こらない。プレートの内側の大部分を占め、楯状地と卓状地に分けられる。'],
  shield:['楯状地','先カンブリア時代の非常に古い地層が広い範囲で地表に露出する平坦地。プレート境界から最も離れた場所を中心に広がる。例：カナダ楯状地（ハドソン湾周辺は、最終氷期に大陸氷河が地表を削って古い地層が現れた）。'],
  platform:['卓状地','先カンブリア時代の地層の上に、古生代・中生代の地層がほぼ水平に堆積した広い平原や台地。陸地が海面下に沈んで地層がたまり、その後ゆっくり隆起してできた。'],
  old:['古期造山帯','古生代に造山運動を受けた地域。かつての巨大山脈が長い侵食でなだらかになった場所が多い。石炭の産地が分布する（例：アパラチア炭田）。'],
  young:['新期造山帯','中生代以降に造山運動を受けたさらに新しい地域。陸には急峻な山脈、海洋には島弧や海溝がある。山脈は今も成長し、地震や火山活動が活発。アルプス=ヒマラヤ造山帯と環太平洋造山帯がある。'],
  nonoro:['造山帯ではない地域','アイスランドやハワイは、どちらの区分にも入らないが、火山活動が盛ん。'],
  timeline:[
   ['先カンブリア時代（5億4100万年前以前）','安定陸塊の造山運動。これ以後は安定し、侵食された。'],
   ['古生代（5億4100万〜2億5200万年前）','古期造山帯の造山運動。これ以後は安定し、侵食された。'],
   ['中生代（2億5200万〜6600万年前）以降','新期造山帯の造山運動。新生代（古第三紀・新第三紀・第四紀）を通じて現在も続く。']],
  belts:[
   {n:'アパラチア山脈',k:'old',lon:-80,lat:38,t:'アメリカ合衆国東部。なだらかな尾根が続く。アパラチア炭田があり、五大湖沿岸の重工業を支えた。'},
   {n:'ウラル山脈',k:'old',lon:59.5,lat:60,t:'ヨーロッパとアジアの境。古期造山帯。'},
   {n:'スカンディナヴィア山脈',k:'old',lon:13.5,lat:65,t:'ノルウェーとスウェーデンの境。古期造山帯。ソグネフィヨルドなど氷河地形が発達。'},
   {n:'グレートディヴァイディング山脈',k:'old',lon:148,lat:-30,t:'オーストラリア東部。古期造山帯。石炭が産出し、東側にグレートアーテジアン盆地がある。'},
   {n:'ドラケンスバーグ山脈',k:'old',lon:29.2,lat:-29.5,t:'南アフリカ共和国東部。古期造山帯。'},
   {n:'アルプス山脈',k:'young',lon:9,lat:46.5,t:'アルプス=ヒマラヤ造山帯。ヨーロッパ最大の山脈。最高峰はモンブラン。'},
   {n:'ヒマラヤ山脈',k:'young',lon:85,lat:28,t:'アルプス=ヒマラヤ造山帯。インド・オーストラリアプレートがユーラシアプレートに衝突してできた高く険しい山脈。2015年のネパール地震はこの衝突帯で起きた。'},
   {n:'ロッキー山脈',k:'young',lon:-110,lat:46,t:'環太平洋造山帯。北アメリカ西部。'},
   {n:'アンデス山脈',k:'young',lon:-70,lat:-20,t:'環太平洋造山帯。南アメリカ西部。'},
   {n:'日本列島',k:'young',lon:138,lat:37,t:'環太平洋造山帯。島弧と海溝がみられ、地震・火山が多い。'},
   {n:'千島列島',k:'young',lon:151,lat:47,t:'環太平洋造山帯の島弧。'},
   {n:'フィリピン諸島',k:'young',lon:122,lat:13,t:'環太平洋造山帯の島弧。'}],
  shields:[
   {n:'カナダ楯状地',k:'shield',lon:-85,lat:56},{n:'バルト楯状地',k:'shield',lon:24,lat:63},
   {n:'ロシア卓状地',k:'platform',lon:40,lat:54},{n:'シベリア卓状地',k:'platform',lon:105,lat:62},
   {n:'アラブ楯状地',k:'shield',lon:41,lat:24},{n:'アフリカ楯状地',k:'shield',lon:20,lat:6},
   {n:'ギアナ楯状地',k:'shield',lon:-60,lat:5},{n:'ブラジル楯状地',k:'shield',lon:-48,lat:-13},
   {n:'オーストラリア楯状地',k:'shield',lon:125,lat:-26}],
  quake:'地震の震源地はプレートの境界とほぼ一致して帯状に分布する。沈み込みや衝突が活発な境界で断層がずれ動き、海底で断層が上下に動くと津波が発生する。'
 },
 // 気候区ごとの植生・土壌・人間生活（資料「各気候区の特徴」「まとめ」）
 clim:{
  Af:['熱帯雨林','多種類の常緑広葉樹からなる多層構造の密林（南米ではセルバ、河口にはマングローブ）。チーク・ラワン・マホガニーなどを除いて加工材に不適。','ラトソル','高温多雨で有機物や塩類が流されてできた、赤色でやせた酸性の土壌。林を伐採して乾燥すると固まり、回復は困難。','焼畑農業とプランテーション農業（天然ゴム・油やし・カカオ）。熱帯雨林の乱伐が深刻。',[ 'ラトソル']],
  Am:['熱帯モンスーン林','おもに乾季に落葉する広葉樹林。樹種は熱帯雨林より少なく、下草の茂る密林はジャングルとよばれる。','ラトソル・赤黄色土','赤黄色土は亜熱帯を中心に分布するラトソルに似たやせた土壌。水分量で赤から黄色になり、黄色いほど腐植層が厚い。','アジアでは稲作。さとうきび・バナナ・コーヒー・茶のプランテーション。'],
  Aw:['サバナ','低木の疎林と長草草原（アフリカ：サバナ、オリノコ川流域：リャノ、ブラジル高原：セラード・カンポ）。雨季に葉をつけ、乾季に枯れる。','ラトソル・赤黄色土','','雨季と乾季を生かした綿花・さとうきび・コーヒーのプランテーション。牛・ヤギの放牧や自給的牧畜。'],
  BW:['砂漠（ほぼ無植生）','降水量より蒸発量が大きく、一般に無植生。オアシス周辺には樹木も育ち居住できる。岩石の風化が激しい。','砂漠土・塩性土壌','褐色〜強アルカリ性。灌漑の排水不良や蒸発で塩分が地表に集まった塩性（アルカリ）土壌は白っぽく、植生が貧弱。','オアシスや外来河川の流域で灌漑農業（フォガラ・カナート）。なつめやしが特産。灌漑地では塩害も。'],
  BS:['ステップ・プレーリー','ステップはイネ科やキク科の短草草原、プレーリーは長草草原（プレーリー西縁・乾燥パンパにも）。','半砂漠土・栗色土・黒土','栗色土は砂漠から草原への移行地域に発達する、腐植が増えて栗色の土。降水量の多い所には肥沃な黒土。近年は灌漑して耕地化が進む。','遊牧が盛ん（ゲル・パオ・ユルト）。小麦栽培や牛・羊の牧畜。'],
  Cfa:['混合林（照葉樹・落葉広葉樹と針葉樹）','常緑広葉樹林・落葉広葉樹林と針葉樹林の混合林。','褐色森林土・栗色土（プレーリー土・パンパ土）','','人口密度が高く、アジアやアメリカ合衆国で大農業地域（米・小麦・とうもろこし・大豆）。'],
  Cfb:['混合林（ブナ・コナラ）','ブナ・コナラなどの落葉広葉樹林と常緑針葉樹林の混合林。','褐色森林土〜ポドゾル','褐色森林土は表層に腐植層、下層に酸化鉄が多く褐色。黒土ほどではないが肥沃で、良質の耕地。','人口密度が高い。混合農業・酪農がさかん。'],
  Cs:['硬葉樹（オリーブ・コルクがし）','夏の乾燥に耐える硬葉樹。樹木は散在し、間に丈の短い低木や草が密生する。','栗色土・赤褐色土（テラロッサ）','','オリーブ・ぶどう・柑橘類の栽培、冬の降水を使った小麦。沿岸にはリゾート地。'],
  Cw:['照葉樹','サバナに隣接し、シイ・カシ・クスなどの常緑広葉の照葉樹が茂る。高緯度側では落葉樹・針葉樹もまじる。','黄色土・黒土・栗色土','','アジアでは米・綿花・茶。アフリカ南部やアンデス東側ではとうもろこし・小麦・コーヒー。'],
  Df:['混合林とタイガ','南部はカバなどの落葉広葉樹と針葉樹の混合林、北部はタイガ（マツ・モミ・ツガ・トウヒ・カラマツ。建築・パルプ材に最適）。','ポドゾル（黒土）','湿潤な亜寒帯のタイガに多い。気温が低く腐植の分解が遅く、酸が鉄分や養分を流して灰白色になる（ポドゾル化作用）。強酸性でやせ、農業に不適。','南部は酪農・混合農業・小麦・ライ麦・えん麦・じゃがいも。北部は林業（製材・パルプ）。'],
  Dw:['タイガ','タイガが発達。北部には一部ツンドラや永久凍土。','ポドゾル','強酸性でやせた灰白色の土壌。','林業中心。中国東北部では耐寒性作物の畑作。技術の発達で耕作限界は北進。'],
  ET:['ツンドラ（地衣類・コケ・低木）','短い夏に永久凍土の表面がとけ、地衣類や蘚苔類、低い樹木が育つ。','ツンドラ土','寒冷で落葉落枝の分解が遅く薄く堆積。下層は永久凍土。','イヌイット（北米）・サーミ（スカンディナヴィア北部）が居住し、トナカイの遊牧。'],
  EF:['氷雪原（植生なし）','一年中雪と氷におおわれ、植物はほとんど生育しない。','（土壌なし）','永久氷雪。','無居住地域（アネクメーネ）。南極では学術調査・資源調査。'],
  H:['高山植生（垂直分布）','高度に伴って熱帯から寒帯の植生が垂直に分布。疎林や草原が中心で、一部に礫砂漠。','山地土壌','','アンデスではリャマ・アルパカの飼育やじゃがいも栽培。低緯度には高山都市。']
 },
 azonal:[
  {n:'レグール',kind:'soil',lon:76,lat:19,t:'デカン高原（インド）。玄武岩が半乾燥気候で風化した肥沃な黒色土。綿花の栽培に適する。'},
  {n:'テラロッサ',kind:'soil',lon:14,lat:41.5,t:'地中海沿岸。石灰岩が溶けて残った赤色の酸性土。それほど肥沃ではなく、果樹栽培が行われる。'},
  {n:'テラローシャ',kind:'soil',lon:-51,lat:-24,t:'ブラジル高原。玄武岩・輝緑岩が湿潤気候で風化した紫色の土。比較的肥沃でコーヒーが栽培される。'},
  {n:'チェルノーゼム',kind:'soil',lon:37,lat:49.5,t:'ウクライナ〜ロシア南部の黒土。肥沃で、広大な穀物地帯（小麦）をつくる。'},
  {n:'プレーリー土',kind:'soil',lon:-98,lat:42,t:'北アメリカのプレーリーの黒土。肥沃で小麦・とうもろこし地帯。'},
  {n:'パンパ土',kind:'soil',lon:-62,lat:-34,t:'南アメリカのパンパの黒土。小麦・とうもろこしの栽培と牛の放牧。'},
  {n:'レス（黄土）',kind:'soil',lon:108,lat:35,t:'中国の黄土高原。風で運ばれた微細な砂が堆積。透水性がよく肥沃で小麦に適し、ヤオトン（黄土を掘り込んだ家）がある。ヨーロッパ中部にも分布し、穀倉地帯とほぼ一致。'},
  {n:'レス（ヨーロッパ）',kind:'soil',lon:12,lat:50,t:'大陸氷河の末端でできたモレーンの微細な砂が北風で運ばれ堆積した黄色い地層。小麦やぶどうの畑作に適し、ヨーロッパの主な穀倉地帯とほぼ一致。'}]
 ,
 // 地域ごとの農業・鉱工業の要約
 reg:{
  'east-asia':{
   agri:['中国・朝鮮半島の農業','チンリン山脈=ホワイ川線（年降水量1000mm線）を境に、北は畑作（東北：とうもろこし・大豆、華北：小麦・綿花）、南は稲作（華中：水田と茶畑・裏作の小麦、華南：米の二期作・茶・さとうきび）。西部は乾燥地域でオアシス農業と遊牧、チベット高原ではヤクの遊牧。朝鮮半島は北部が畑作、南部が稲作で、韓国は二毛作とビニールハウス栽培。',['華北：黄河流域で冬小麦、綿花。森林破壊・土壌侵食が問題','東北：傾斜地でとうもろこし・大豆、河川流域で米','華中・華南：長江の水田、チュー川流域の米の二期作、大都市周辺の近郊農業','西部：オアシスで小麦・綿花、ヤク・羊・牛の遊牧','北朝鮮：山がちで寒冷、畑作（とうもろこし・じゃがいも）。農業の不振で食料不足','韓国：稲作中心に二毛作、ビニールハウスの野菜・果実、ノリの養殖']],
   mine:['中国・朝鮮半島の鉱工業','中国は石炭・石油・鉄鉱石に恵まれ、経済特区・経済技術開発区に外国企業が進出して「世界の工場」になった。工業生産額の約7割は東部沿海。韓国は1960年代からの輸出指向型工業で「漢江の奇跡」とよばれる成長をとげ、自動車・造船・鉄鋼・電子機器が発展した。',['東北部：石油・石炭・鉄鉱石、製鉄・自動車・造船などの重工業','東部沿海：中国工業の中心。ターリエン・シャンハイ・シェンチェンなど','中部：石油など。製鉄・金属・自動車・機械','西部：改革開放から取り残され、西部大開発で挽回をめざす','経済特区（5か所）：外国の資本・技術の導入が目的','韓国：半導体・薄型テレビ・スマートフォン、造船（ウルサン）、自動車']]},
  'southeast-asia':{
   agri:['東南アジアの農業','植民地時代から始まったプランテーション農業と、季節風（モンスーン）を利用した沖積平野の稲作が中心。大陸部はメコン川などの大河川流域で、おもにインディカ種の自給的稲作。島嶼部は天然ゴム・油やし・バナナ・コーヒーなどの商品作物のプランテーション。',['タイ：チャオプラヤ川デルタの稲作、世界有数の米輸出国','インドネシア・フィリピン：山がちで棚田（バリ島）','緑の革命：高収量品種（IR8、フィリピンの国際稲研究所）','焼畑農業：熱帯の最も原始的で粗放的な農業。数年耕作して移動','マレー半島・スマトラ・ボルネオ：天然ゴム・油やしのプランテーション']],
   mine:['東南アジアの鉱工業','第二次世界大戦後、モノカルチャー経済から脱するためシンガポールを皮切りに工業化政策。安価な労働力で先進国企業を誘致し、輸出指向型の工業化を進めた。現在はエレクトロニクスなど先端技術に重点を移す国もある。',['輸出加工区：輸入関税などを減免して外国企業を誘致','タイ：ASEAN最大の自動車産業の集積地','マレーシア：ルックイースト政策、半導体などの電気・電子','シンガポール：世界有数の貿易港、アジアNIEs','インドネシア・ブルネイ：石油・天然ガス（日本への輸出が多い）','ベトナム・ミャンマー：衣類などの縫製、日系企業の進出']]},
  'south-asia':{
   agri:['南アジアの農業','季節風とのかかわりが深い。インド半島中央部を縦断する年降水量1000mm線はほぼ東経80度線と一致し、東側の湿潤地域は稲作、西側の乾燥地域は畑作（小麦・綿花）。北東部の多雨地域やスリランカでは茶。大土地所有制が残り零細な経営も多い。',['北西部：インダス川中流のパンジャブで灌漑による小麦・綿花','デカン高原：黒色土レグールで綿花、近年はとうもろこし・大豆','ガンジス川流域：中〜上流で稲作、下流のデルタでジュート','茶：ダージリン・アッサム・スリランカ','緑の革命：穀物の自給達成、90年代以降は穀物輸出国。白い革命（乳製品）・ピンク革命（鶏肉）','主食：北部は小麦のチャパティ、南部は米飯']],
   mine:['南アジアの鉱工業','インドは独立後の政府主導の工業化がうまくいかず、1980年代から外資を導入。現在は情報通信技術（ICT）産業で成長し、BRICSの一国。パキスタン・バングラデシュ・スリランカは繊維工業が中心。',['鉄鋼：ジャムシェドプル（タタ・スチール）','石炭・鉄鉱石：インド東部','ICT：ベンガルール（ソフトウェア）','工業地域：ムンバイ周辺、デリー周辺、コルカタ周辺','バングラデシュ：輸出の約8割が衣類（縫製）','パキスタン：手縫いサッカーボール世界第1位','インド：クロム鉱（オディシャ州）、スーラトはダイヤモンド研磨の世界的な中心','スリランカ：サファイアなど色の付いた宝石の産地（ラトナプラ）。ダイヤモンドは輸入した原石を研磨して輸出（産出はほとんどない）']]},
  'central-asia':{
   agri:['中央アジアの農業','年降水量500mm以下の砂漠・ステップでは羊・ヤギ・らくだの遊牧（移動式テントのユルト）。河川や灌漑でオアシス農業を行い、小麦・大麦・綿花などを栽培。カザフステップは小麦の大産地。',['カザフステップ：小麦・じゃがいもなどと羊の放牧','ウズベキスタン・トルクメニスタン：灌漑による綿花','灌漑農業：河川水・湧水・地下水（カナート・カレーズ）を利用']],
   mine:['中央アジアの鉱工業','カスピ海周辺を中心に原油・天然ガスが豊富。カスピ海は海底油田が中心で、欧米・日本のほか中国の進出もさかん。',['カスピ海油田：カザフスタン・アゼルバイジャン・トルクメニスタン','ウラン・石炭・金など多様な資源','カザフスタン：ウラン鉱は世界1位、クロム鉱も世界3位','パイプラインで欧州・アジアへ輸出']]},
  'west-asia':{
   agri:['西アジア・北アフリカの農業','年降水量500mm以下の乾燥地では羊・ヤギ・らくだの遊牧。オアシスや外来河川の流域、灌漑地域でオアシス農業（小麦・大麦・なつめやし・綿花）。地中海沿岸では、ぶどう・オリーブ・柑橘類の地中海式農業。',['なつめやし：エジプト・アルジェリア・イラン・サウジアラビアなど','エジプトの綿花：細く長い最高級品','地下水路：カナート（イラン）・フォガラ（北アフリカ）・カレーズ（アフガニスタン）','センターピボット灌漑：サウジアラビアで野菜・穀物・乳牛','トルコ：小麦・綿花・ぶどう・茶など']],
   mine:['西アジア・北アフリカの鉱工業','世界最大の原油埋蔵地域。ペルシア湾岸には多数の油田があり、精製した原油を世界中に輸出する。豊かなオイルマネーで脱石油依存を進める国もある。北アフリカ諸国は、パイプラインでイタリアやスペインへ天然ガスを供給。',['ペルシア湾岸：サウジアラビア・イラン・イラク・クウェート・UAE・カタール','OPEC（1960年）：産油国の経済的自立と原油価格の安定。OAPEC（1968年）：アラブ産油国','石油危機（1973年）：第4次中東戦争を契機に原油価格が上昇','日本の原油輸入先：サウジアラビア・UAE・クウェート・カタールで大半','カスピ海油田・北アフリカ（アルジェリア・リビア）','トルコ：クロム鉱は世界2位','イスラエル：ダイヤモンドの研磨・加工が盛ん','モロッコ：りん鉱石（埋蔵量は世界最大）']]},
  'africa':{
   agri:['アフリカの農業','熱帯地域ではキャッサバ・バナナ・とうもろこしなどの自給的農業。ギニア湾岸や熱帯高地ではカカオ豆・コーヒー豆・茶などの商品作物（プランテーション）。北部の乾燥地ではオアシス農業・遊牧、地中海沿岸では地中海式農業。',['カカオ豆：コートジボワール・ガーナ（植民地時代からの生産）','コーヒー豆：エチオピア・ケニアなど。茶：ケニア','綿花：エジプト（高級品）・サヘル','ネリカ米（NERICA）：アフリカ稲とアジア稲を交配','サハラ北縁：なつめやし・オリーブ・柑橘類']],
   mine:['サハラ以南アフリカの鉱工業','ギニア湾岸で石油。コンゴ民主共和国からザンビアにかけては銅の産地帯カッパーベルト。マンガン・クロムなどのレアメタル、南アフリカ共和国は金・ダイヤモンド・プラチナ。一次産品の輸出に依存するモノカルチャー経済の国が多い。',['ナイジェリア：原油（輸出の約8割）','ザンビア：銅（輸出の約7割）','南アフリカ共和国：金・ダイヤモンド・プラチナ・マンガン・クロム、自動車などの工業化','ボツワナ・コンゴ民主共和国・アンゴラ：ダイヤモンド','ジンバブエ：グレートダイクでクロム・白金','コンゴ民主共和国：コバルトは世界の7割以上','ガボン：マンガン鉱（世界2位）','アパルトヘイト（人種隔離政策）は1991年に法律上廃止']]},
  'europe':{
   agri:['ヨーロッパの農業','三圃式農業に起源をもち、農耕と牧畜の結びつきが強い。酪農・園芸農業・混合農業・地中海式農業に大別される。',['酪農：デンマーク・オランダなど穀物に適さない地域','園芸農業：大都市向けの野菜・果実・花卉（オランダのチューリップ）','混合農業：ドイツ・フランスなど。麦・根菜・飼料作物と豚・牛','地中海式農業：夏の乾燥に耐えるオリーブ・ぶどう・柑橘類、冬に小麦、羊・ヤギ','アルプスの移牧（夏は高地の牧場、冬はふもとの畜舎）','レス（黄土）の分布は穀倉地帯と一致']],
   mine:['ヨーロッパの鉱工業','18世紀後半から石炭・鉄鉱石と水運を基礎に世界でいち早く産業革命を遂げた。エネルギー革命や貿易の発達で、工業の中心は石油化学などの臨海部へ。近年はロンドンなどに先端技術産業、東ヨーロッパへの企業進出。',['重工業三角地帯：北フランス・ルール・ザール・ロレーヌ（現在は衰退）','青いバナナ：イギリス南部〜ドイツ西部・フランス東部〜北イタリア','ユーロポート（ロッテルダム）：EU最大の貿易港・石油化学','北海油田：イギリス・ノルウェー','フィンランド：クロム鉱（ケミ）','ベルギー（アントワープ）：ダイヤモンドの取引・研磨の中心','ハイテク産業：ロンドン・ミュンヘンなど']]},
  'russia':{
   agri:['ロシアの農業','寒冷で日照時間・降水量も少なく農業条件は厳しい。モスクワ中心は混合農業、南の黒土地帯（チェルノーゼム）は穀物栽培、シベリア中央部はタイガの林業、北部はトナカイの遊牧。',['黒土地帯（ウクライナ〜ロシア南部）：小麦・てんさい・ひまわり','ダーチャ（菜園つき別荘）：野菜生産','社会主義時代の国営農場から農業組織・住民経営・農民経営へ','ロシアは世界有数の小麦輸出国']],
   mine:['ロシアの鉱工業','ソ連時代は計画経済のもとコンビナート・コンプレックスで重工業を優先。解体後は老朽化で衰退し、現在は豊富な原油・天然ガス・鉱産資源の産出が経済を支える。工業製品の多くは輸入に依存。',['チュメニ油田（西シベリア）：最大の油田。ヴォルガ・ウラル油田','パイプラインでヨーロッパ・アジアへ原油・天然ガスを輸出','輸出の中心：原油・石油製品・天然ガス','ダイヤモンド：サハ共和国、ニッケル：ノリリスク']]},
  'anglo-america':{
   agri:['アングロアメリカの農業','自然環境に応じた適地適作。北東部は酪農、中西部はとうもろこし・大豆、南部は綿花、肥沃なプレーリーは小麦。農民1人あたり耕地が広く機械化された企業的な大規模経営。穀物メジャーが種子から流通まで支配。西経100度より西は放牧が主体（北部の春小麦・西海岸の地中海式農業を除く）。',['酪農地帯：ニューイングランド・五大湖沿岸（氷食でやせた土壌）','コーンベルト：オハイオ〜アイオワ。とうもろこし・大豆・肉牛','春小麦：ノースダコタ・モンタナ、冬小麦：カンザス・オクラホマ','綿花地帯（コットンベルト）：南部。近年は大豆・肉牛に変容','企業的牧畜：グレートプレーンズ（フィードロット）','地中海式農業・園芸：カリフォルニア（セントラルヴァレー）、フロリダ','カナダ：平原3州で春小麦中心の企業的穀物農業']],
   mine:['アングロアメリカの鉱工業','鉱産資源が豊富。五大湖周辺は鉄鋼・自動車・機械の重工業が発達したが、1970年代以降は産業の空洞化で衰退。北緯37度より南のサンベルトで石油化学・航空宇宙・コンピュータなど先端技術産業が発達し、シリコンヴァレーにICT企業が集中。',['五大湖沿岸：メサビ鉄山の鉄＋アパラチア炭田の石炭。ピッツバーグ（鉄鋼）・デトロイト（自動車）・シカゴ','南部：ヒューストン（石油化学・宇宙）、ダラス・アトランタ','太平洋岸：シリコンヴァレー（サンノゼ）、シアトル（航空機）','ニューイングランド：最も古い工業地域。ボストンなど','カナダ：金属精錬・パルプ・製紙・木材','メキシコ湾岸の石油、オイルサンド（カナダ）']]},
  'latin-america':{
   agri:['ラテンアメリカの農業','スペイン・ポルトガルがもち込んだ大土地所有制（エスタンシア・アシエンダ・ファゼンダ）の大農園。熱帯ではプランテーション農業、パンパでは小麦などの穀物栽培と肉牛の放牧。先住民の伝統的な焼畑・高度別農業も残る。',['さとうきび：キューバ・ブラジル','コーヒー：ブラジル・コロンビア。カカオ：エクアドル・ブラジル','バナナ：エクアドル・パナマ・コスタリカ','パンパ：湿潤パンパで小麦・とうもろこしと牛、乾燥パンパで牛・羊','アマゾン：焼畑農業。アンデス：標高に応じた作物（じゃがいも等）','モノカルチャー経済からの脱却：ブラジルはコーヒーから大豆へ']],
   mine:['ラテンアメリカの鉱工業','ブラジルの鉄鉱石、チリの銅鉱石、メキシコの原油など鉱産資源が豊富。20世紀以降は輸入代替型工業と外国資本の導入で工業化が進み、ブラジルはBRICSの一国。',['チリ：チュキカマタ銅山（世界最大級の露天掘り）','ボリビア：ポトシ銀山（かつて世界の半分の銀）、ウユニ塩原（リチウム）','メキシコ：カンタレル油田、自動車・機械','ブラジル：鉄鉱石、航空機（エンブラエル）、自動車','ベネズエラ：原油']]},
  'oceania':{
   agri:['オセアニアの農業','オーストラリアでは乾燥した内陸から同心円状に降水量が増え、非農地（砂漠）→羊・牛の放牧→集約的牧羊と展開する。南部沿岸では小麦栽培と牧羊の混合農業や酪農。',['内陸：掘り抜き井戸（グレートアーテジアン盆地）で牛・羊の放牧','メリノ種：オーストラリアの羊の約4分の3','マリー川流域：山脈にトンネルを掘って灌漑','沿岸部：果樹・野菜・酪農などの集約的農業','クインズランド：さとうきび','ニュージーランド：酪農・牧羊']],
   mine:['オセアニアの鉱工業','ピルバラ地区の鉄鉱石、ボウエン地区の石炭など多種多様な鉱産・エネルギー資源を産出し、日本・中国などアジアへ輸出。ハイテク産業に不可欠なレアメタルも産出。',['ピルバラ地区（マウントホエールバック）：世界有数の鉄鉱山。専用鉄道でポートヘッドランドへ','ボウエン地区：石炭。日本への輸出が多い','ボーキサイトとアルミナ：世界的な生産国（グラッドストンの精錬）','鉄鉱石の輸出先は日本から中国へ','ニュージーランド：乳製品・肉類が輸出の中心']]}
 }
};


// 有名な山脈（全地域）。k: old=古期造山帯 / young=新期造山帯 / ''=区分を色で示さないもの（安定陸塊の縁の山地など）
KNOW.tect.belts.push(
 {n:'ピレネー山脈',k:'young',lon:0.5,lat:42.7,t:'フランスとスペインの国境。アルプス=ヒマラヤ造山帯。'},
 {n:'アペニン山脈',k:'young',lon:13.5,lat:42.3,t:'イタリア半島の背骨。アルプス=ヒマラヤ造山帯。火山・地震が多い。'},
 {n:'カルパティア山脈',k:'young',lon:24.5,lat:47.6,t:'東ヨーロッパを弧状にのびる。アルプス=ヒマラヤ造山帯。'},
 {n:'ディナルアルプス山脈',k:'young',lon:18,lat:43.6,t:'アドリア海東岸。石灰岩が広く、カルスト地形の名の由来（スロベニアのカルスト地方）。'},
 {n:'ペニン山脈',k:'old',lon:-2.2,lat:54.3,t:'イギリス（グレートブリテン島）の背骨。古期造山帯。周辺に炭田があり産業革命を支えた。'},
 {n:'スデーティ山脈',k:'old',lon:16,lat:50.7,t:'チェコとポーランドの境。古期造山帯。'},
 {n:'カフカス山脈',k:'young',lon:44,lat:42.9,t:'黒海とカスピ海の間。アルプス=ヒマラヤ造山帯。ヨーロッパとアジアの境とされることもある。'},
 {n:'アトラス山脈',k:'young',lon:-5,lat:32,t:'アフリカ北西部（モロッコ・アルジェリア）。アルプス=ヒマラヤ造山帯。'},
 {n:'ザグロス山脈',k:'young',lon:50,lat:32,t:'イラン南西部。アルプス=ヒマラヤ造山帯。ふもとにペルシア湾岸の油田が並ぶ。'},
 {n:'エルブールズ山脈',k:'young',lon:52,lat:36.3,t:'カスピ海の南岸。アルプス=ヒマラヤ造山帯。'},
 {n:'トロス山脈',k:'young',lon:33,lat:37.2,t:'トルコ南部（アナトリア高原の南縁）。アルプス=ヒマラヤ造山帯。'},
 {n:'ヒンドゥークシュ山脈',k:'young',lon:70,lat:35.6,t:'アフガニスタン北東部。アルプス=ヒマラヤ造山帯。'},
 {n:'カラコルム山脈',k:'young',lon:76.5,lat:35.8,t:'ヒマラヤの北西。世界第2の高峰K2がある。アルプス=ヒマラヤ造山帯。'},
 {n:'パミール高原',k:'young',lon:73,lat:38.5,t:'「世界の屋根」。ヒマラヤ・カラコルム・テンシャン・ヒンドゥークシュなどの山脈が集まる。'},
 {n:'クンルン山脈',k:'young',lon:85,lat:36,t:'チベット高原の北縁。アルプス=ヒマラヤ造山帯。'},
 {n:'テンシャン山脈',k:'old',lon:80,lat:42.2,t:'中国西部〜キルギス。古期造山帯（新しい時代に再び隆起）。北のジュンガル盆地、南のタリム盆地を分ける。'},
 {n:'アルタイ山脈',k:'old',lon:88,lat:49.5,t:'ロシア・モンゴル・中国・カザフスタンの境。古期造山帯。'},
 {n:'スライマン山脈',k:'young',lon:69.5,lat:30.5,t:'パキスタン西部。アルプス=ヒマラヤ造山帯。'},
 {n:'アラカン山脈',k:'young',lon:94,lat:20,t:'ミャンマー西部。アルプス=ヒマラヤ造山帯。夏の南西モンスーンをさえぎり、西側に大量の雨。'},
 {n:'西ガーツ山脈',k:'',lon:74.5,lat:13,t:'デカン高原の西の縁の山地（安定陸塊）。夏の南西モンスーンで西斜面は多雨、東側は雨陰で乾燥。'},
 {n:'東ガーツ山脈',k:'',lon:80,lat:16,t:'デカン高原の東の縁の山地（安定陸塊）。'},
 {n:'チンリン山脈',k:'',lon:108,lat:33.8,t:'中国の華北と華中を分ける。チンリン山脈とホワイ川を結ぶ線は年降水量約1000mm・1月平均気温0℃の線にほぼ一致し、北の畑作と南の稲作の境。'},
 {n:'大シンアンリン山脈',k:'',lon:121,lat:48,t:'中国東北地方の西側。東のトンペイ平原と西のモンゴル高原を分ける。'},
 {n:'アンナン山脈',k:'',lon:106,lat:17.5,t:'ベトナムとラオスの境。'},
 {n:'日本アルプス',k:'young',lon:137.6,lat:36,t:'飛騨・木曽・赤石山脈。環太平洋造山帯。'},
 {n:'サザンアルプス山脈',k:'young',lon:170.5,lat:-43.5,t:'ニュージーランド南島。環太平洋造山帯。氷河やフィヨルドがある。偏西風で西側は多雨、東側は乾燥。'},
 {n:'シエラネヴァダ山脈',k:'young',lon:-119,lat:37.5,t:'アメリカ合衆国カリフォルニア州の東側。環太平洋造山帯。ヨセミテ渓谷などの氷河地形。'},
 {n:'カスケード山脈',k:'young',lon:-121.7,lat:46,t:'アメリカ北西部。環太平洋造山帯。火山が並ぶ（セントヘレンズ山など）。偏西風で西側は多雨。'},
 {n:'アラスカ山脈',k:'young',lon:-150,lat:63,t:'北アメリカ最高峰デナリがある。環太平洋造山帯。'},
 {n:'シエラマドレ東山脈',k:'young',lon:-100,lat:23.5,t:'メキシコ高原の東の縁。環太平洋造山帯。'},
 {n:'シエラマドレ西山脈',k:'young',lon:-105.5,lat:25,t:'メキシコ高原の西の縁。環太平洋造山帯。'});
const WT_ROWS="a560b238a111b102a120b7a2c42b24a62b8a164,a560b237a112b102a119b8a2c42b24a62b8a164,a560b237a113b100a120b8a2c42b24a62b8a164,a560b237a113b100a120b8a2c42b24a62b8a164,a463b9a88b236a114b100a120b8a2c42b24a62b8a164,a444b28a88b236a114b100a120b8a2c42b24a62b8a164,a425b47a88b236a114b100a119b9a2c42b24a62b8a164,a406b66a88b235a116b98a120b9a2c42b24a62b8a164,a387b85a88b235a116b98a120b9a2c42b24a62b8a164,a368b104a88b235a116b98a120b9a2c42b24a62b8a164,a349b123a88b234a117b98a120b9a2c42b24a62b8a164,a330b142a88b234a118b96a120b10a2c42b24a62b8a164,a320b152a88b234a118b96a120b10a2c42b24a62b8a164,a320b152a88b233a119b96a120b10a2c42b24a62b8a164,a320b152a88b233a119b96a120b10a2c42b24a62b8a164,a320b152a89b232a120b94a121b10a2c42b24a62b8a164,a320b152a89b231a121b94a121b10a2c42b24a62b8a164,a320b152a89b231a121b94a120b11a2c42b24a62b8a164,a320b152a89b231a121b94a120b11a2c42b24a62b8a164,a320b152a89b230a123b92a121b11a2c42b24a62b8a164,a320b152a89b230a123b92a121b11a2c42b24a62b8a164,a320b152a89b230a123b92a120b12a2c42b24a62b8a164,a320b152a90b228a124b92a120b12a2c42b24a62b8a164,a320b152a90b228a125b90a121b12a2c42b24a62b8a164,a320b152a90b228a125b90a121b12a2c42b24a62b8a164,a320b152a90b227a126b90a121b12a2c42b24a62b8a164,a320b152a90b226a127b90a120b13a2c42b24a62b8a164,a320b152a91b225a128b89a120b13a2c42b24a62b8a164,a320b147a96b224a129b88a121b13a2c42b24a62b8a164,a320b138a105b223a130b88a121b13a2c42b24a62b8a164,a320b129a115b221a131b88a121b13a2c42b24a62b8a164,a320b120a124b220a133b86a121b14a2c42b24a62b8a164,a330b101a133b220a133b86a121b14a2c42b24a62b8a164,a350b72a143b218a134b86a121b14a2c42b24a62b8a164,a370b43a152b217a135b86a121b14a2c42b24a62b8a164,a390b14a161b216a137b84a122b14a2c42b24a62b8a164,a566b215a137b84a121b15a2c42b24a62b8a164,a566b214a138b84a121b15a2c42b24a62b8a164,a566b213a139b84a121b15a2c42b24a62b8a164,a567b211a141b82a122b15a2c42b24a62b8a164,a567b210a142b82a121b16a2c42b24a62b8a164,a567b210a142b82a121b16a2c42b24a62b8a164,a566b210a143b82a121b16a2c42b24a62b8a164,a566b209a145b80a122b16a2c42b24a62b8a164,a566b208a146b80a121b17a2c42b24a62b8a164,a566b208a146b80a121b17a2c42b24a62b8a164,a566b207a148b78a122b17a2c42b24a62b8a164,a565b207a149b78a122b17a2c42b24a62b8a164,a565b206a150b78a121b18a2c42b24a62b8a164,a565b205a151b78a121b18a2c42b24a62b8a164,a565b205a152b76a122b18a2c42b24a62b8a164,a565b204a153b76a122b18a2c42b24a62b8a164,a565b203a154b76a122b18a2c42b24a62b8a164,a565b202a156b74a122b19a2c42b24a62b8a164,a564b203a156b74a122b19a2c42b24a62b8a164,a564b202a157b74a122b19a2c42b24a62b8a164,a79c79a406b201a159b72a122b20a2c42b24a62b8a164,a76c87a401b200a160b72a122b20a2c42b24a62b8a164,a74c93a397b199a161b72a122b20a2c42b24a62b8a164,a71c101a392b199a162b70a123b20a2c42b24a62b8a164,a69c107a388b198a163b70a122b21a2c42b24a62b8a164,a66c115a383b197a164b70a122b21a2c42b24a62b8a164,a64c121a379b196a166b69a122b21a2c42b24a62b8a164,a61c129a374b196a166b68a123b21a2c42b24a62b8a164,a59c134a371b195a167b68a122b22a2c42b24a62b8a164,a56c139a369b194a169b66a123b22a2c42b24a62b8a164,a54c142a368b193a170b66a123b22a2c42b24a62b8a164,a51c147a366b192a171b66a123b22a2c42b24a62b8a164,a49c151a364b192a172b64a123b23a2c42b24a62b8a164,a46c156a362b191a173b64a123b23a2c42b24a62b8a164,a44c159a361b190a174b64a123b23a2c42b24a62b8a164,a41c164a359b189a176b62a123b24a2c42b24a62b8a164,c207a357b189a176b62a123b24a2c42b24a62b8a164,c209a356b187a177b62a123b24a2c42b24a62b8a164,c210a355b186a179b60a123b25a2c42b24a62b8a164,c212a353b185a180b60a123b25a2c42b24a62b8a164,c214a351b185a181b58a124b25a2c42b24a62b8a164,c216a349b184a182b58a123b26a2c42b24a62b8a164,c217a348b183a183b58a123b26a2c42b24a62b8a164,c219a346b182a185b56a124b26a2c42b24a62b8a164,c221a345b180a186b56a124b26a2c42b24a62b8a164,c222a344b180a187b54a124b27a2c42b24a62b8a164,c223a343b179a188b54a124b27a2c42b24a62b8a164,c224a342b178a190b53a123b28a2c42b24a62b8a164,c225a341b177a191b52a124b28a2c42b24a62b8a164,c227a340b176a191b52a124b28a2c42b24a62b8a164,c228a339b175a193b50a124b29a2c42b24a62b8a164,c229a338b174a194b50a124b29a2c42b24a62b8a164,c230a338b173a195b48a125b29a2c42b24a62b8a164,c231a337b172a196b48a124b30a2c42b24a62b8a164,c233a335b171a198b46a125b30a2c42b24a62b8a164,c234a334b170a199b46a125b30a2c42b24a62b8a164,c235a334b169a200b44a125b31a2c42b24a62b8a164,c236a333b168a201b44a125b31a2c42b24a62b8a164,c237a332b167a203b42a125b32a2c42b24a62b8a164,c239a331b166a204b41a125b32a2c42b24a62b8a164,c240a330b165a205b40a125b33a2c42b24a62b8a164,c241a329b165a206b38a126b33a2c42b24a62b8a164,c242a329b163a207b38a125b34a2c42b24a62b8a164,c243a328b162a209b36a126b34a2c42b24a62b8a164,c244a328b161a210b34a127b34a2c42b24a62b8a164,c245a327b160a211b34a126b35a2c42b24a62b8a164,c246a327b159a212b32a126b36a2c42b24a62b8a164,c247a326b158a214b30a127b36a2c42b24a62b8a164,c248a325b157a216b28a127b37a2c42b24a62b8a164,c249a325b156a217b27a127b37a2c42b24a62b8a164,c250a324b155a219b25a127b38a2c42b24a62b8a164,c251a324b154a220b23a128b38a2c42b24a62b8a164,c252a323b153a221b22a128b39a2c42b24a62b8a164,c253a323b151a223b20a128b40a2c42b24a62b8a164,c254a322b151a224b18a128b41a2c42b24a62b8a164,c255a322b149a226b16a128b42a2c42b24a62b8a164,c256a321b148a227b15a129b42a2c42b24a62b8a164,c257a321b147a227b14a129b43a2c42b24a62b8a164,c258a321b145a228b14a128b44a2c42b24a62b8a164,c259a320b145a228b14a127b45a2c42b24a62b8a164,c260a320b143a229b14a126b46a2c42b24a62b8a164,c261a319b142a229b15a125b47a2c42b24a62b8a164,c262a319b141a229b15a124b48a2c42b24a62b8a164,c263a319b139a230b15a123b49a2c42b24a62b8a164,c264a318b139a230b14a118b55a2c42b24a62b8a164,c264a319b137a231b14a117b49c2b3a4c43b23a62b9a163,c264a320b135a232b14a67b2a47b47c8a1c1a1c44a2b20a64b9a162,c265a319b135a232b14a54b20a41b46c57a3b19a64b11a160,c265a320b133a142c1a89b15a52b26a37b44c17b2c40a3b18a65b11a160,c265a321b132a142c2a88b15a49b33a31b39c3b3c15b6c39a3b18a63b1a1b14a157,c265a321b131a143c3a87b15a48b37a27b37a4c17b9c39a2b18a62b1a2b18a154,c265a322b129a144c4a86b14a49b42a20b38a5c14b12c39a2b16a50b2a3b2a2b2a1b2a1b25a149,c266a213b3a106b128a145c4a85b14a49b43a15b43a3c14b15c38a2b15a50b44a145,c266a211b9a102b127a146c5a84b14a49b45a10b46a3c12b18c38b14a54b44a143,c266a209b15a99b126a146c6a83b14a48b105c11b19c35b2a1b14a57b41a143,c266a207b21a96b124a147c8a80b15a43b112c8b19c36b1a4b12a59b40a142,c266a205b27a93b122a148c9a79b15a38b120c1b23c35b1a6b12a61b36a143,c267a202b33a90b121a148c9a79b15a33b149c34b1a6b18a57b35a143,c267a200b39a86b120a149c10a78b14a29b154c9b3c21b2a7b19a58b32a143,c267a198b45a83b119a150c10a77b14a24b159c9b5c18b4a6b18a60b31a143,c267a196b49a82b117a151c11a76b14a21b162c8b6c18b5a5b13a1b2a64b29a143,c267a194b51a83b116a151c12a75b14a22b161a1c7b6c18b4a7b12a18b2a50b26a143,c268a191b52a85b114a152c13a74b14a23b162c4b8c18b4a9b10a17b6a48b24a144,c268a189b54a85b113a153c14a74b12a24b174c17b4a11b10a15b8a50b21a144,c269a186b56a86b112a153c14a74b12a25b173c16b5a13b11a13b8a51b17a146,c270a183b58a87b110a154c14a75b10a27b173c14b6a19b7a12b8a51b17a145,c272a179b59a89b109a155c12a78b6a29b107a6b10a5b45c14b5a5b1a16b9a10b8a52b12a147,c273a176b61a90b107a156c12a114b103a9b8a7b17a6b22c13b5a6b3a15b12a5b10a52b12a146,c275a172b63a91b105a157c12a115b101a9b9a7b14a10b22c12b4a8b2a17b28a50b13a144,c276a169b65a92b104a157c12a115b100a10b9a6b14a12b21c13b2a8b4a13c7b25a51b12a143,c278a165b66a94b102a158c12a116b99a8b12a3b15a13b21c9b2c3a9b3a13c11b25a49b12a142,c279a162b68a95b101a159c11a117b98a7b30a13b23c7b3c3a24c15b25a46b12a142,c281a158b70a96b99a160c11a137b79a4b32a13b25a3b7a26c15a2b26a43b13a140,c282a156b71a97b97a161c11a137b115a12b35a29c14a4b26a41b13a139,c284a152b72a99b96a161c11a137b115a12b26a42c10a6b29a37b13a138,c285a149b74a100b94a162c11a137b116a8b28a48c4a9b31a34b12a138,c287a146b73a103b93a163c10a137b87a6b57a53c1a12b38a10c164,c288a143b70a109b91a164c10a146b21a17b38a9b56a68b41a4c165,c290a139b68a114b89a165c10a149b17a27b27a12b54a71b41a1c29b137,c291a137b64a120b88a166c9a151b17a29b21a16b52a73b39c30b137,c292a134b62a125b86a167c9a151b19a30b13a21b37a2b13a25b2a49b35c31b137,c293a131b59a131b85a167c9a137b3a12b23a31b3a26b23a3b7a10b8a24b3a52b31c31b138,c294a129b56a136b83a169c8a137b7a1b35a56b15a1b2a10b3a14b4a25b3a13b1a41b28c31b138,c294a127b53a142b81a171c7a137b56a43b12a17b2a45b1a12b5a42b23c32b138,c295a124b52a146b80a172c6a137b56a44b9a20b2a57b6a46b17c32a139,c296a122b50a150b78a173c12a131b57a43b9a20b2a47b2a7b9a50b10c33a139,c296a120b49a154b77a174c16a126b57a45b6a21b2a47b2c2a5b10a56b2c34a139,c297a117b49a157b75a175c22a120b57a47b4a21b1a47b2c8a1b2a1b1a1b6a52c2a1c34a140,c298a115b47a161b73a177c26a114b58a72b1a42b1a2b4c9a7b6a47c40a140,c298a113b46a165b72a177c32a105b62a113b8c10a9b4a44c42a140,c299a110b46a168b70a156c20a3c36a98b64a68b2a43b7c11a11b4a40c43a141,c300a108b44a173b68a139c80a91b63a72b2a43b7c12a11b1a1b2a38c44a141,c300a106b43a177b66a132c88a89b59a78b2a43b1c18a14b2a44c37a141,c301a103b43a180b64a133c88a86b56a83b3a7b2a34c19a16b2a41c37a142,c302a101b41a184b63a133c88a84b53a35b8a45b3a8b1a34c20a16b3a39c37a142,c302a99b40a188b61a134c88a81b50a39b13a41b5a16b1a25c20a18b2a37c38a142,c303a96b40a192b58a135c88a81b43a42b19a39b5a40c22a19b3a34c38a143,c303a95b39a195b57a135c88a82b35a45b24a37b9a36c23a20b3a32c39a143,c303a94b38a198b55a136c90a82b26a50b27a35b13a33c22a22b4a29c40a143,c303a93b37a201b53a137c93a80b19a53b31a34b14a32c18b1c1a1c1a24b5a25c40a144,c303a91b37a204b52a137c96a78b10a6c3a49b36a32b13a27b3a3c17b4a26b6a23c40a144,c303a90b36a208b49a138c99a77b1a9c8a46b39a31b13a17b4a6b9c14b5a27b6a20c41a144,c303a89b35a211b47a139c102a80c14a2b8a32b41a32b13a13b7a5b13c10a1b6a28b7a2b1a13c41a145,c303a88b34a214b46a139c105a73c20b12a23b48a31b12a13b7a4b16c8a3b5a29b14a6c42a145,c303a86b34a218b43a140c108a66c26b14a15b53a31b10a14b7a2b19c8b1a1b4a1b1a31b16c43a145,c303a85b33a221b41a141c111a60c33b79a54b7a1b25c2b1c1b2a2b1a2b1a33b12c43a146,c303a84b32a224b40a141c114a54c34a63b18a55b39a43b7c43a146,c303a83b31a227b38a142c118a47c38a63b17a56b2a6b32a47c44a146,c303a81b31a231b35a143c123a13c131b16a67b8a7b16a5b1a8c1a2c1a26c44a147,c303a80b31a233b34a143c128a8c132b15a2b4a62b8a13b10a6b1a8c2a1c3a21c45a147,c303a79b30a236b32a144c134a2c133b14a1b6a41b1a20b6a17b9a6b1a6c1a1c9a15c46a147,c303a78b30a239b29a145c270b21a38b5a20b5a18b9a4b4a5c21a2c46a148,c303a77b29a242b27a146c59a10c202b21a37b6a1b2a17b4a20b8a4b6a4c67a148,c303a76b29a245b25a146c45a25c202b21a36b11a16b2a22b1a1b7a3b8a2c66a148,c303a75b28a253b18a147c15a22c8a26c202b21a35b12a16b1a26b7a2b9c1a1c63a149,c303a74b28a260b11a148c5a32c8a27c132a1c69b20a35b12a16b1a27b7a2b11c62a149,c303a73b27a267b5a186c8a28c131a2c69b20a34b12a15b2a29b7a2b11c60a149,c302a36b4a33b27a272b1a186c8a29c130a4c68b19a34b12a14b4a30b8a1b12c56a150,c302a35b6a31b26a461c8a30c129a6c66b20a31b14a11b1a2b4a31b23c53a150,c301a34b9a29b26a462c8a31c81a1c1a3c42a8c64b21a29b14a13b6a33b10a2b12c50a150,c301a33b11a27b25a464c8a32c80a11c19a26c63b22a27b15a13b5a1b1a32b12a4b7c50a151,c300a33b12a26b25a465c8a33c79a16c13a29c61b23a26b14a14b5a36b13a4b3c51a151,c300a32b13a25b24a467c8a34c80a20c4a33c60b23a26b14a14b4a39b9c1b4a3c52a151,c300a30b15a24b24a468c8a35c79a58c59b21a27b15a15b4a41b9c1b3c52a152,c299a30b15a24b23a470c8a35c80a9b7a42c58b20a29b14a15b4a43b10c53a152,c299a29b15a26b19a473c8a36c79a9b9a42c56b14a35b14a16b4a44b9c52a152,c298a29b15a27b17a475c8a36c81a7b10a42c55a49b14a17b2a47b7c51a153,c298a27b16a29b13a478c8a37c81a7b8a45c53a49b15a68b4c51a153,c297a27b16a30b11a480c8a37c82a6b7a47c52a50b14a71b1c51a153,c297a26b15a33b7a483c8a38c82a7b4a49c51a49b16a71c50a154,c297a25b15a34b5a485c8a38c60a5c18a6b4a50c50a49b16a71c50a154,c296a24b16a36b1a488c8a39c59a9c16a5b3a51c49a49b17a33b1a36c50a154,c296a23b16a573c59a9c17a4b3a52c25a4c19a49b18a33b2a34c49a155,c297a21b15a576c58a11b2c15a1b4a54c23a8c15a49b17a70c49a155,c298a19b15a577c58a11b4c13a1b4a59c18a10c13a48b18a70c49a155,c299a17b15a579c57a11b6c12b4a61c16a71b18a70c48a156,c300a15b15a580c58a10b6c13b2a64c13a72b18a101b2a171,c301a14b13a583c57a12b5c12a69c10a72b19a273,c302a13b12a584c57a12b6c10a71c8a73b20a272,c303a12b11a586c56a15b3c8a1c1a152b22a270,c304a12b9a588c55a16b3c6a156b22a3b3a263,c305a12b6a592c53a20c3a157b29a263,c306a12b4a594c52a181b29a262,c307a611c50a1b2a178b30a261,c308a612c47b8a174b31a260,c309a612c45b13a170b32a259,c310a613c42b15a169b33a258,c310a615c38b20a1b6a159b35a256,c311a615c36b28a159b36a255,c312a616c33b30a159b36a254,c313a617c29a1b33a157b37a253,c313a618c27a2b33a157b39a251,c314a619c24a3b35a155b41a249,c315a621c19a5b35a155b42a248,c315a623c16a6b35a155b44a246,c316a624c12a9b33a157b44a245,c317a626c15a4b31a157b46a244,c318a626c14a6b28a125b1a32b47a243,c318a626c14a7b27a124b3a31b48a2c9a231,c318a626c14a8b24a127b2a31b48a2c9a231,c319a625c14a9b22a98b13a18b2a31b48a1c9a231,c319a625c14a9b22a162b39a1b9c9a75b1a155,c319a625c14a11b19a162b39a3b8c9a69b7a18b99a38,c320a624c14a12b19a19b1a142b39a4b6c9a59b18a17b98a39,c320a624c14a12b16a22b2a141b39a5b5c9a56b22a16b97a40,c320a624c14a13b16a20b3a141b38a7b4c9a16b1a37b25a15b96a41,c321a623c14a15b13a22b2a128b1a13b19a3b16a7b3c9a17b3a33b27a12b97a42,c321a59c4a560c14a15b13a152b7a6b21a5b13a8b2c9a14b1a2b6a29b29a8b99a43,c321a59c7a557c14a17b10a153b9a5b17a10b12a8b1c9a13b11a26b137a44,c321a59c11a553c14a17b10a152b12a3b16a1b1a10b10a10c9a8b1a1b17a22b137a45,c76d28c218a58c15a580b8a117c13a25b12a2b17a13b9a9c9a9b19a3b1a16b137a46,c76d28c218a58c18a579b6a117c13a24b5a1b1a1b6a2b15a15b8a9c9a8b24a16b136a47,c76d28c218a58c22a575b5a118c14a23b4a1b1a4b5a1b16a15b7a9c9a8b24a16b135a48,c76d28c219a57c25a572b5a118c13a24b5a7b4a1b15a17b6a11b5a9b25a14b27a6b102a49,c76d28c219a63c23a569b3a119c13a24b5a8b3a1b16a16b5a14b3a8b28a12b23a10b101a50,c76d28c219a69c20a567b2a119c13a24b3a1b1a10b2a1b14a19b4a13b4a8b28a11b23a10b100a51,c76d28c220a52c7a15c18a563b2a120c13a24b2a13b2a1b14a19b3a13b5a5b37a4b23a10b99a52,c76d28c220a53c21a6c15a561b1a121c12a41b16a18b3a13b7a3b40a1b23a10b98a53,c76d28c220a53c46a557b1a122c12a41b16a33b8a2b30a11b23a10b97a54,c76d28c221a53c46a680c11a43b15a32b8a3b28a12b23a10b96a55,c76d28c222a53c45a681c11a43b15a31b9a4b26a12b23a10b95a56,c76d28c223a52c45a682c10a46b13a30b8a6b25a12b23a10b14a137,c76d28c224a52c44a683c10a3c2a41b12a30b8a9b22a13b22a10b12a139,c76d28c225a51c47a681b5c5a2c5a39b11a30b8a10b21a13b22a10b11a140,c76d28c226a51c51a677b5c13a39b9a13c40b16a13b22a10b10a141,c76d28c227a50c55a674b5c3b1c10a40b7a12c40b16a13b22a10b9a142,c332a50c59a670b8c11a41b6a11c40b17a12b22a10b7a144,c333a50c63a666b8c12a41b4a11c40a2b15a12b22a10b6a145,c334a49c67a553b8a101b9c10a39b4a14c40b8a11b21a9b8a4b6a145,c335a49c70a549b8a102b8c12a40b2a13c40b8a11b21a9b9a3b6a145,c337a49c72a544b10a41b1a59b9c11a41b1a13c40b9a10b21a9b10a2b6a145,c340a50c72a540b10a39b5a57b9c12a54c40b9a10b21a9b11a1b6a145,c342a52c72a537b10a37b6a57b9c13a53c40a1b8a11b20a9b18a145,c345a53c72a532b11a37b6a58b8c13a53c40a2b7a11b20a9b6a7b5a145,c347a55c72a528b11a36b7a60b6c13a53c40a2b7a11b20a9b5a9b4a145,c350a56c72a523b13a35b7a63b4c13a52c40a3b7a10b20a9b4a11b3a145,c352a57c71a521b13a34b9a62b4c14a51c40a5b5a10b20a9b3a13b2a145,c355a55c70a521b13a36b7a62b5c13a51c40a4b2a3b1a10b20a9b2a15b1a145,c357a55c68a520b14a36b7a62b5c13a51c40a1b5a14b20a9b1a162,c358a55c67a520b13a38b6a62b5c14a50c40b5a15b20a9b1a162,c360a55c65a519b12a1b1a39b5a64b4c13a50c40b5a15b20a172,c362a54c64a518b14a40b5a65b3c13a50c40b4a17b19a172,c363a55c62a518b12a44b4a65b2c13a50c40b2a20b18a172,c365a54c61a518b10a31b1a16b2a65b3c12a50c40b2a21b17a172,c366a55c59a518b8a32b3a16b1a65b3c13a49c40b1a23b16a172,c368a54c58a517b9a31b5a82b2c13a49c40b1a25b14a172,c370a54c56a517b7a33b5a83b1c13a49c40a28b12a172,c371a54c55a516b6a36b5a82b1c13a49c40a29b11a172,c372a55c53a516b6a36b5a82b1c13a49c40a31b9a172,c373a55c52a515b5a39b4a81b3c4b2c7a48c40a34b6a172,c374a56c50a515b3a125b4c4b2c7a48c40a35b4a173,c375a56c49a514b4a125b3c5b2c7a48c40a37b1a174,c376a58c46a513b4a126b3c5b3c6a48c40a212,c377a62c41a513b2a127b3c6b3c6a48c40a212,c378a66c36a639b6c5b4c6a48c40a212,c379a69c32a637b8c5b3a3c4a48c40a212,c380a73c22a642b8c6b2a3c4a16b2a30c40a212,c381a77c7a651b9c6b1a4c4a16b3a29c40a212,c382a731b11a2c5b1a5c2a17b4a28c40b4a208,c383a729b8a6c5a7c1a18b4a27c40b12a200,c384a726b7a21c1a18b4a27c40b20a192,c385a660b4a53b11a24b1a19b7a24c40b8a1b2a4b1a196,c388a648b12a49b12a28b3a16b11a21c40b3a209,c394a621b1a19b12a45b12a32b5a14b12a21c40a212,c399a616b3a16b12a42b9a39b5a14b14a19c40a212,c404a611b3a16b11a41b2a48b6a12b16a1b1a16c40a212,c409a606b4a15b9a80b3a4b1a5b6a13b17a16c40a212,c410a605b4a21b1a81b5c2a1b2a4b6a13b18a15c40a212,c410a8c16a581b3a104b5c3b2a5b6a13b17a15c40a212,c410a7c17a580b3a101b9c4b1a6b5a14b16a15c40a212,c410a7c17a673b8a2b11c3a1b1a7b3a15b13a17c40a212,c410a6c17a659b11a21b4c4a8b4a17b10a15b2c40a212,c410a5c18a668c2a22b3c4a8b5a17b9a13b4c40a212,c410a5c18a597b1a68c6a21b3c3a8b6a17b8a11b6c40a212,c410a4c18a597b2a38b2a27c8a20b4c3a8b6a20b4a10b7c40a212,c410a3c18a598b1a40b4a23c10a19b4c3a7b8a31b9c40a212,c410a2c19a598b1a39b9a19c11a18b5c2a8b6a2b1a27b11c40a212,c410a1c19a639b13a15c12b6a1b6a1b9a9b5a4b2a24b12c40a212,c429a640b28c13b23a11b1a5b4a23b3a1b7c40a212,c429a640b28c14b18a2b2c1a16b5a21b1a7b4c40a212,c352a57c19a607b1a33b29c14b17a4b1c4a13b6a19b3a4b8a12b1a2b7c5b1c2b3a216,c351a58c18a608b1a33b30c14b12c4a5c6a12b4a20b3a3b8a17b16a217,c350a58c19a642b30c15b8c8a5c8a10b1a21b9c4b1a21b13a217,c349a59c18a647b27c15b7c9a3b1c8a32b6c8a21b13a217,c348a59c19a651b24c14b6c11b5c7a31b5c9a21b13a217,c347a60c19a658b18c14b5c11b6c6a31b5c10a1b2a19b12a216,c346a60c19a678c14a2b1a1c10b8c6a29b5c11b2a20b12a216,c345a61c19a679c14a4c10b7c6a29b5c11b2a20b13a215,c344a62c18a681c14a4c9b8c6a27b5c11b2a21b4c44a180,c343a62c19a682c14a12c4b5c6a25b6c11b2a21b4c44a180,c342a62c19a684c14a10c6a1b4c5a25b5c12a24b3c44a5b1a174,c341a63c19a685c14a6b3c8b6c1b2a23b5c12a25b3c44a5b2a173,c340a63c19a687c14a3b6c8a1b8a23b2c13a9c64a6b4a170,c339a64c19a688c14b7c9a2b9a22c14a9c64a6b6a168,c338a64c19a689c15b3a4c10a1b8a21c15a9c64a6b7a1b1a165,c337a65c19a690c15a7c10b10a17c17a9c64a6b11a163,c336a65c19a692c14a8c10b4a21c17a9b1c64a6b14a160,c335a66c19a693c14a6c12b2a22c17b1a5b4c64a7b16a157,c334a66c20a694c14a5b1c12b3a12b3a5c17b10c64a7b20a153,c333a67c19a696c14a4b1c12b4a6b2a2b6a3c17b4a6c64a6b21a153,c332a67c20a697c14a2b3c12a1b2a7b9a9c10b3c3a5c64a7b20a153,c331a68c19a699c14a6c10a13b7a10c7b2c7a3c64a7b21a152,c330a68c20a700c14a5c11a13b7a9c7b2c9b1c64a7b22a79b1a71,c329a69c20a701c14a5c12a11b6a4b1a5c6b3c8b2c64a6b24a78b1a71,c328a70c19a703c14a5c13a9b4a11c7b3c7b3c64a6b25a76b5a68,c327a71c19a704c14a5c13a8b2a14c5b3c9b2c64a6b26a74b7a67,c326a72c18a706c14a6c12a17b1a6c2b5c10a1c64a5b27a73b10a65,c325a73c18a706c15a6c11a7b5a11c3a4c76a4b27a73b12a64,c324a74c18a707c15a6c10a7b5a9c5a4c76a3b28a73b14a62,c323a75c18a708c14a5c11a6b7a8c4a5c76a3b27a75b14a61,c322a76c18a709c14a4b1c10a6b6a9c4a4b2c75a3b27a54b2a1b2a16b16a59,c321a77c19a709c14a4c10a5b7a10c3a4b4c75b27a55b8a13b18a57,c320a78c19a710c14a4b1c7b1a5b7a9b5a2b8c73b13a4b8a55b9a13b19a56,c319a79c19a711c14a4c6b2a4b2a4b1a10b5a3b9c71b9a9b6a53b15a10b20a55,c318a80c19a712c14a3c5b7a25b10c67a30c2b4a41b19a9b20a55,c317a81c19a713c14a3c1b11a24b12c65a29c4b5a37b21a9b20a55,c316a82c19a714c14a3b11a25b12c64a28c7b3a36b22a10b19a55,c315a84c18a715c14a2b11a25b12c64a28c10a34b24a10b19a55,c314a85c19a715c14b12a25b12c64a5b10a13c11a6b3a23b25a11b18a55,c313a85c20a716c14b10a4c2a21b11c64a7b10a11c15a2b4a22b25a11b18a55,c312a86c20a716c14b9a3c7a18b11c64a10b7a11c17b4a20b11c60a40,c311a88c20a716c14b8a2c10a13b3a6b5c64a12b5a12c17b3a19b12c60a40,c310a89c20a717c13b7a2c11b2a10b5a10c64a29c18b2a18b13c60a40,c309a90c21a717c12b7a1c12b4a7b8a8c64a18b2a10c18b1a6b3a7b15c60a40,c308a91c21a718c42b10a26c44a18b3a9c19a6b4a2b19c60a40,c307a93c20a719c41b12a24c44a18b3a8c20a6b25c60a40,c306a94c21a719c40b13a23c44a18b3a1c1a2c24a4b27c60a40,c305a96c20a719c40b15a21c44a18b3c28a4b27c60a40,c304a97c20a719c40b17a19c44a18b2c30a2b28c60a40,c303a98c21a717b1c40b20a16c44a18b2c31a1b28c60a40,c302a100c21a715b2c40b23a13c44a18b3c29a1b29c60a40,c301a101c21a715b2c40b25a11c44a17b4c30b29c60a40,c300a102c22a713b3c80a2b22a33b4c30b17a1b11c60a40,c299a104c21a713b3c80b24a33b4c16a1c13b6a20b3c60a40,c298a105c22a711b4c80b24a33b4c14a8c9b4a24c60a40,c297a107c21a711b4c80b19a39b4c13a11c8b1a25c60a40,c296a108c21a711b3a3b6a1c2b1c2a1b2a17b6c40b15a9b2a33b4c11a13c7a26c60a40,c295a109c22a709b4a3b9c1a23b5c40b14a10b4a36c9a14c8a25c60a40,c294a110c22a709b2a3b9a28b3c40b10a13b6a34b2c7b2a14c8a24c60a40,c293a111c22a709b2a3b4a33b3c40b2a21b6a34b4c4b4a14c8a23c60a40,c292a113c22a708b1a3b3a35b2a1c40b1a21b7a35b2a8b2a13c8a23c60a40,c291a114c22a708b1a2b4a38c40a22b7a45b2a13c8a23c60a40,c290a115c23a710b3a39c40a22b7a59b1c8b3a20c60a40,c289a117c23a708b3a40c40a22b7a58b8c1b6a18c60a40,c288a118c24a707b3a64b1a8b5a23b8a57b17a17c60a40,c287a119c25a706b3a101b8a56b18a17c60a39b1,c286a121c25a705b3a100b8a56b21a15c60a38b2,c285a122c25a705b3a100b8a57b21a14c60a38b2,c284a124c25a704b3a99b9a58b21a25b17a67b4,c283a125c26a703b3a99b9a58b23a25b14a68b4,c282a126c27a702b3a98b10a58b23a24b13a68b6,c281a127c28a701b3a97b8a62b7a2b13a22b14a70b5,c280a128c30a699b3a97b7a63b6a5b11a22b14a68b7,c279a129c31a698b3a96b7a65b2a11b8a22b14a67b8,c278a130c32a697b3a87b3a6b6a66b1a12b9a19b16a66b9,c277a131c33a696b3a87b7a1b6a66b1a14b9a16b19a64b10,c276a132c34a695b3a87b7a2b4a47b2a14b4a16b8a16b19a18c18a27b11,c275a134c34a694b2a88b7a53b2a4b1a1b1a1b1a2b7a16b10a14b21a16c18a27b11,c274a135c35a693b1a89b8a51b4a1b17a15b12a12b22a15c18a25b13,c273a137c35a782b10a49b22a15b12a12b22a15c18a24b14,c272a139c35a781b11a47b23a15b12a12b21a16c18a23b15,c271a141c35a779b8a1b3a23b3a22b1a1b1a1b20a13b11a15b18a17c18a22b16,c270a143c35a782b3a2b3a22b4a25b22a11b15a12b17a18c18a21b17,c269a144c36a786b3a23b3a24b1a2b21a8b21a8b17a18c18a19b19,c268a146c36a785b2a24b2a26b26a4b25a2b20a18c18a19b5c14,c267a148c36a784b2a52b78a17c18a19b5c14,c266a150c36a837b78a17c18a18b6c14,c265a151c37a835b79a17c18a16b8c14,c264a153c37a834b79a17c18a16b8c14,c263a154c37a834b61a35c18a15b9c14,c262a156c37a763b2a68b41a2b16a37c18a14b10c14,c261a157c37a762b3a67b39a8b12a38c18a14b10c14,c260a159c37a744b1a85b39a11b9a39c18a14b10c14,c259a161c36a745b10a75b38a15b4a41c18a13b11c14,c258a163c35a745b2a1b7a75b37a18b1a42c18a12b12c14,c257a165c34a745b3a2b6a74b36a62c18a11b13c14,c256a167c33a746b4a2b3a75b36a58b1a1b2c18a11b21a6,c255a169c32a747b4a79b35a60b3c18a10b21a6b1,c254a171c32a747b4a78b35a60b3c18a9b22a5b2,c253a173c31a748b4a77b35a60b3c18a8b22a5b3,c252a175c30a706b1a42b3a76b38a57b4c18a7b22a4b5,c251a177c29a708b1a41b1a77b40a31b5a20b3c18a8b20a5b5,c250a179c29a708b2a117b40a26b11a18b4c18a9b18a5b6,c249a181c28a710b2a117b38a27b13a16b3c18a10b15a7b6,c248a182c28a710b4a115b36a31b11a15b4c18a11b13a6b8,c247a183c28a712b6a111b35a33b12a14b3c18a11b12a7b8,c246a185c28a712b7a109b34a32b15a13b3c18a12b9a8b9,c245a186c28a714b7a108b33a33b13a14b3c18a12b8a9b9,c244a187c28a714b9a106b33a33b12a16b17a16b6a10b9,c243a188c28a716b8a105b31a35b13a15b18a15b6a11b8,c242a190c28a716b7a107b29a34b15a14b18a17b3a12b8,c241a191c28a718b4a109b28a34b15a14b19a17b1a12b7a2,c240a192c28a644b51a2b1a7b1a1b1a12b3a108b1a1b26a34b15a15b18a30b6a3,c239a193c28a643b67a123b26a34b15a16b16a31b4a5,c238a195c26a643b70a122b25a33b16a17b15a31b1a8,c237a196c26a642b71a122b26a19b3a10b16a20b11a41,c236a197c26a641b75a70b2a49b24a17b8a8b17a18b11a41,c235a199c24a641b77a70b1a49b25a17b12a3b17a18b10a42,c234a200c24a640b80a118b25a17b17a5b9a17b11a43,c233a200c24a640b80a119b28a14b16a7b7a17b11a16b9a19,c232a201c24a639b79a122b29a12b15a8b6a19b10a15b11a18,c231a202c23a697b21a123b31a11b14a10b3a21b9a14b12a18,c230a203c22a700b19a125b31a11b11a35b10a12b13a17b1,c229a203c22a702b10a1b2a130b31a12b10a34b11a11b15a13b4,c228a204c22a704b2a3b1a136b30a15b6a36b10a10b15a12b6,c227a205c21a847b31a16b4a37b9a9b16a9b9,c226a206c21a849b29a17b2a39b6a10b17a5b13,c225a207c21a849b30a71b37,c224a208c21a849b30a71b37,c223a209c20a804b1a45b30a69b39,c222a210c20a804b3a43b31a68b39,c221a211c20a804b3a43b32a48b2a17b39,c220a213c18a804b4a43b33a47b1a19b38,c219a214c18a804b5a43b32a40b3a8b4a12b38,c218a216c16a804b6a41b32a41b18a10b38,c217a218c14a804b8a40b35a1b1a35b22a7b38,c216a218c14a805b8a40b40a32b20a9b38,c215a219c14a804b10a39b42a30b19a10b6a1b31,c214a220c14a804b10a39b46a26b4a1b11a28b23,c213a221c14a803b9a42b49a22b2a4b9a35b17,c212a222c14a803b8a43b49a28b8a38b15,c211a223c14a802b9a41b53a27b7a41b12,c210a224c14a801b7a44b53a26b8a43b10,c209a225c14a800b7a46b52a26b7a49b4a1,c208a226c13a797b10a47b52a26b7a54,c207a227c13a796b10a48b49a29b7a54,c206a228c13a802b3a47b1a1b48a30b6a55,c205a229c13a716b2a85b1a44b1a4b43a35b7a55,c204a229c14a717b3a127b1a1b43a39b7a55,c203a230c14a718b4a100b4a2b4a15b41a43b6a56,c202a231c14a720b3a97b14a11b1a1b40a43b7a56,c201a232c14a722b2a92b1a1b22a3b1a2b40a43b8a56,c200a233c14a723b1a91b26a1b1a1b1a1b39a44b8a56,c199a234c14a813b70a46b6a58,c198a236c12a742b1a70b70a47b5a59,c197a237c12a739b5a68b71a47b4a60,c196a237c12a738b8a58b2a7b70a48b3a61,c195a238c11a738b8a59b3a1b1a2b72a48b1a35c23a5,c194a239c11a739b8a57b79a84c24a5,c193a240c11a740b7a57b79a84c24a5,c192a240c12a740b6a58b79a83c25a5,c191a241c11a742b5a58b79a82c26a5,c190a242c11a743b4a58b78a83c26a5,c189a243c11a744b1a59b80a81c27a5,c188a243c12a744b1a60b74a5b1a56b3a21c27a5,c187a244c11a806b73a60b5a21c28a5,c186a245c11a807b69a59b9a20c29a5,c185a246c11a806b68a57b13a20c29a5,c184a246c12a806b68a56b14a19c30a5,c183a247c11a806b65a61b13a19c28a7,c182a248c11a806b62a65b12a18c28a8,c181a249c11a805b62a66b11a18c28a9,c180a250c11a804b63a68b8a19c27a10,c179a251c10a805b62a69b8a18c27a11,c178a252c10a804b34a1b28a69b7a4c2a13c25a13,c177a252c11a804b35a3b2a1b21a71b6a3c4a11c25a14,c176a253c11a803b37a4b1a3b20a69b6a2c5a3b1a6c25a15,c175a254c11a802b38a13b16a69b6c6a2b6a1b1c24a16,c174a255c10a803b40a14b13a69b6c6a2b7c24a17,c173a256c10a802b43a23b1a70b6c6a2b7c22a19,c172a257c10a800b46a94b5c6a2b6c22a20,c171a257c11a800b47a93b5c6a3b4c22a21,c171a257c11a799b50a92b3c8a2b4c21a22,c171a257c11a799b50a92b3c8a4b1c21a23,c170a258c10a799b53a90b3c8a5c19a25,c170a258c10a798b46a98b1a1b1c8a4c19a26,c170a258c10a798b46a100b1c8a3c19a27,c170a257c11a796b50a98b1c8a3c18a28,c169a258c11a796b50a98b1c7a3c18a29,c169a258c11a795b53a96b2c6a3c16a31,c169a258c11a794b55a87b3a7c6a2c16a32,c168a259c10a795b55a87b4a7c5a1c16a33,c168a259c10a794b57a87b4a3b1a5c1b1a1c15a34,c168a258c11a792b61a85b9a5b1c15a35,c168a258c11a809b45a84b10a3b2c13a37,c167a259c11a816b39a75b3a5b5c1b8c13a38,c167a259c10a825b32a75b5a2c8b5c13a39,c167a258c11a828b27a77b4a1c11b4c12a40,c166a259c11a831b23a53b7a18b1a3c12b2a1c12a41,c166a259c11a835b19a54b7a13c2b1c4a1c11b1a3c10a43,c166a259c10a839b15a57b7a8c14a1c5a2b1a2c10a44,c166a258c11a845b8a39b2a7b2a10b4a9c14a10c10a45,c165a259c11a849b3a41b11a7c1a1c5a9c13a10c9a46,c165a259c11a897b6a7c14a5c9b2a9c9a47,c165a259c10a900b4a5c17a6c2b8a8c7a49,c164a259c11a901b3a4c20a3b12a7c6a50,c164a259c11a901b5a2c19b17a6c5a51,c164a259c11a901b7a3c4a11b21a3c3a53,c163a260c10a901b9a20b18a3c2a54,c163a259c11a899b11a25b13a3c1a55,c163a259c11a898b12a29b10a58,c162a260c11a895b15a30b9a58,c162a260c10a896b15a30b9a58,c162a260c10a896b15a30b9a58,c161a261c10a896b15a30b9a58,c161a261c10a896b15a30b9a58,c161a261c10a896b15a30b9a58,c160a262c10a896b15a30b9a58,c160a262c10a896b15a30b9a58,c159a263c10a896b15a30b9a58,c159a263c10a896b15a30b9a58,c159a263c10a896b15a30b9a58,c158a264c10a896b15a30b9a58,c158a264c10a896b15a30b9a58,c158a264c10a896b15a30b9a58,c157a265c10a896b15a30b9a58,c157a265c11a895b15a30b9a58,c156a266c12a894b15a30b9a58,c156a266c13a893b15a30b9a58,c156a266c14a892b15a30b9a58,c155a267c15a891b15a30b9a58,c155a268c15a890b15a30b9a58,c154a270c15a889b15a30b9a58,c154a271c15a888b15a30b9a58,c154a272c15a887b15a30b9a58,c153a274c15a886b15a30b9a58,c153a275c14a886b15a30b9a58,c152a277c14a885b15a30b9a58,c152a278c13a885b15a30b9a58,c152a279c12a885b15a30b9a58,c151a281c11a885b15a30b9a58,c151a282c10a885b15a30b9a58,c150a284c8a886b15a30b9a58,c150a285c6a887b15a30b9a58,c149a286c6a887b15a30b9a58,c149a286c6a887b15a30b9a58,c149a286c6a887b15a30b9a58,c148a287c6a887b15a30b9a58,c148a287c6a887b15a30b9a58,c147a288c6a887b15a30b9a58,c147a288c6a887b15a30b9a58,c146a289c6a887b15a30b9a58";
let WT_G=null;
function wTect(lon,lat){if(!WT_G)WT_G=WT_ROWS.split(',').map(r=>{const a=[];r.replace(/([abcd])(\d+)/g,(m,c,n)=>{const v='abcd'.indexOf(c)+1;for(let i=0;i<+n;i++)a.push(v);return ''});return a});
  while(lon>=180)lon-=360;while(lon<-180)lon+=360;const x=Math.max(0,Math.min(1439,Math.floor((lon+180)/0.25))),y=Math.max(0,Math.min(567,Math.floor((84-lat)/0.25)));return WT_G[y][x]||1}
// 楯状地（資料p.1の濃い緑）のおおまかな範囲。それ以外の安定陸塊は卓状地
const SHIELD_POLYS=[
 ['カナダ楯状地',[[-112,64],[-100,69],[-90,70],[-80,66],[-70,62],[-62,56],[-65,50],[-72,48],[-80,46],[-90,47.5],[-94,50],[-100,54],[-106,58]]],
 ['グリーンランド（カナダ楯状地の続き）',[[-55,60],[-44,60],[-20,70],[-12,80],[-30,83],[-60,82],[-70,76],[-55,68]]],
 ['バルト楯状地',[[6,60],[12,58],[18,57],[24,58.5],[31,60],[33,64],[36,67.5],[30,70.5],[22,70],[14,67],[10,63]]],
 ['ウクライナ楯状地',[[27,50.5],[34,51],[38,49],[36,47.2],[29,46.5]]],
 ['アナバル楯状地（シベリア）',[[96,72],[112,73.5],[118,71],[110,68],[100,67]]],
 ['アルダン楯状地（シベリア）',[[116,59],[134,58.5],[136,54],[124,53],[116,55]]],
 ['アラブ楯状地',[[35,29],[41,29],[45,24],[44,17],[39,16.5],[36,22]]],
 ['アフリカ楯状地',[[-17,25],[-6,27],[-1,22],[3,16],[-3,10],[-8,6],[-13,8],[-17,16]]],
 ['アフリカ楯状地',[[8,12],[20,23],[34,22],[38,13],[34,2],[30,-8],[24,-12],[14,-9],[10,-2],[8,4]]],
 ['アフリカ楯状地（南部）',[[18,-18],[34,-17],[33,-26],[26,-31],[18,-28]]],
 ['インド楯状地（デカン高原など）',[[74,24],[84,25],[86,21],[82,15],[78,8.5],[75,12],[73,18]]],
 ['ギアナ楯状地',[[-67,7.5],[-60,8],[-54,6],[-51,2.5],[-56,1],[-64,1.5]]],
 ['ブラジル楯状地',[[-58,-6],[-48,-4.5],[-41,-8],[-39,-14],[-42,-21],[-48,-24],[-54,-21],[-58,-13]]],
 ['オーストラリア楯状地',[[114,-21],[122,-15.5],[134,-14],[138,-20],[137,-27],[134,-32],[124,-34],[116,-33],[114,-27]]]];
const PLATFORM_POLYS=[
 ['アラビアの卓状地',[[34.8,16],[44,12.5],[60,16],[60,32],[36,36],[34.8,30]]],
 ['インドの卓状地',[[60,5],[90,5],[90,36],[60,36]]],
 ['ロシア卓状地（東ヨーロッパ平原）',[[24,48],[56,48],[56,63],[34,64],[24,58]]],
 ['シベリア卓状地',[[84,52],[125,52],[125,74],[84,74]]],
 ['北アメリカの卓状地（中央平原）',[[-112,28],[-82,28],[-82,60],[-112,60]]],
 ['中国・朝鮮の卓状地',[[98,28],[130,28],[130,50],[98,50]]],
 ['アフリカの卓状地',[[-20,-36],[52,-36],[52,36],[-20,36]]],
 ['南アメリカの卓状地',[[-82,-56],[-34,-56],[-34,12],[-82,12]]],
 ['オーストラリアの卓状地',[[112,-45],[155,-45],[155,-10],[112,-10]]],
];
function stableSub(lon,lat){for(const [n,p] of SHIELD_POLYS)if(inPoly(lon,lat,p))return ['shield',n];for(const [n,p] of PLATFORM_POLYS)if(inPoly(lon,lat,p))return ['platform',n];return ['platform','卓状地']}
// 植生・土壌の色（気候区ごと。資料の「気候—植生—土壌」の対応表にもとづく）
const VEG_COL={Af:'#0B6B2E',Am:'#3E9B3B',Aw:'#B9C25A',BW:'#EFE3B8',BS:'#D7C46A',Cfa:'#5FAE6E',Cfb:'#86BE77',Cs:'#A8A04A',Cw:'#7BB57A',Df:'#2F6B5A',Dw:'#4C7F6E',ET:'#B9B3C9',EF:'#F4F7FA',H:'#8E8F6A'};
const SOIL_COL={Af:'#B5442B',Am:'#C8603A',Aw:'#C98A4B',BW:'#E5D5A8',BS:'#7A5233',Cfa:'#A8794A',Cfb:'#8A6B4A',Cs:'#B5533C',Cw:'#C9A04A',Df:'#8E9AA0',Dw:'#A5AEB1',ET:'#7E8E99',EF:'#F4F7FA',H:'#8B7D6B'};
// 帯状でない土壌（岩石や母材で決まる土壌）の範囲：[名前,中心経度,中心緯度,半径経度,半径緯度,色]
const AZ_AREAS=[['レグール',76,19,5,4,'#2B2622'],['テラローシャ',-51,-24,4,3.5,'#6B3B63'],['チェルノーゼム',37,49.5,9,3.2,'#1E1B18'],['プレーリー土',-98,42,6,6,'#2B2622'],['パンパ土',-62,-34,5,4.5,'#2B2622'],['レス（黄土）',108,35,5,3.5,'#D8B24A'],['レス（ヨーロッパ）',15,50.5,8,1.4,'#D8B24A']];
function azAt(lon,lat){for(const a of AZ_AREAS){const dx=(lon-a[1])/a[3],dy=(lat-a[2])/a[4];if(dx*dx+dy*dy<=1)return a}return null}

const EU_TECT_ROWS="b187a93,b189a91,b190a90,b192a88,b193a87,b194a86,b194a86,b194a86,b194a86,b173a7b10a90,b168a112,b167a113,b167a113,b166a114,b166a114,b166a114,b166a114,b165a115,b164a116,b162a118,b160a120,b159a121,b156a124,b155a125,c2b154a124,c5b151a124,c8b149a123,c12b145a123,c14b143a123,c17b139a124,c19b135a126,c21b132a127,c24b128a128,c25b126a129,c27b125a128,c29b123a128,c31b120a129,c32b117a131,c34b113a133,c35b111a134,c36b110a134,c38b107a135,c39b104a137,c40b102a138,c41b100a139,c42b99a139,c43b99a138,c44b97a139,c45b96a139,c46b95a139,c46b96a138,c47b95a138,c48b95a137,c44b99a137,c41b102a137,c38b104a138,c35b107a138,c32b109a139,c29b112a139,c26b23a1b86a144,c23b22a5b79a151,c20b20a10b73a157,c17b18a14b69a162,c16b15a18b66a165,c15b12a21b66a166,c14b9a25b67a165,c14b6a27b68a165,c13b6a28b69a164,c13b5a28b71a163,c12b5a29b72a162,c11b5a29b73a162,c11b4a30b73a162,c10b4a30b74a162,c9b5a30b74a162,c9b4a30b75a162,c8b4a30b76a162,c7b5a29b76a163,c7b4a28b76a165,c6b4a28b76a166,c5b5a27b75a168,c5b4a27b75a59b2a108,c4b4a27b73a61b4a107,c3b5a26b73a57b11a105,c3b4a26b73a54b1a1b18a100,c2b4a26b73a52b23a100,c2b4a25b73a20b2a28b27a7c6a86,c1b4a26b73a19b5a26b28a4c10a2c6a76,b4a26b73a18b10a22b30c22a75,b4a25b75a16b13a20b29c24a74,b3a26b76a12b16a21b26c27a73,b2a26b79a8b18a21b21c33a72,b2a25b82a4b20a21b20c34a72,b1a24b84a4b20a22b18c35a72,a22b84a9b18a22b16c18a4c14a73,a19b85a12b16a25b13c15a9c12a74,a16b86a15b19a24c3b4c16a11c11a75,a13b87a18b20a21c23a12c11a75,a11b89a19b19a16c27a13c12a74,a9b90a20b20a9c32a14c13a73,a7b93a19b21a8c32a15c13a72,a5b95a19b22a4c33a17c12a73,a3b97a19b22c36a18c11a74,a1b99a19b22c36a18c10a75,b99a19b21c37a18c11a75,b94a24b18c41a15c12a76,b90a28b16c43a11c16a76,b88a30b16c44a8c19a75,b89a28b17c46a5c22a73,b89a27b18c48a2c26a8c7a55,b91a24b19c80a2c21a43,b92a22b20c108a38,b93a20b22c112a33,b94c5a13b23c117a28,b94c9a9b24c61b1c59a23,b94c14a3b27c55b5c64a18,b95c19b25c53b6c69a13,b96c20b25c51b6c74a8,b97c21b24c49b8c78a3,b75a3b20c21b24c48b9c80,b74a5b18c23b24c47b9c80,b74a6b17c23b24c48b8c80,b74a6b17c24b24c47b7c81,b74a7b17c23b24c48b6c81,b74a7b18c22b25c48b5c81,b75a7b18c22b25c49b3c81,b75a7b18c23b25c49b1c82,b75a10b16c22b25c59a4c69,b76a10b16c21b26c58a6c67,b76a11b17c19b27c56a9b2c63,b77a10b18c18b27c53b3a8b4c62,b77a10b20c15b29c46b10a3b8c62,b78a8b22c14b29c46b21c62,b79a6b25c12b28c47b21c62,b80a6b27c8b29c47b21c62,b82a6b29c4b28c49b20c62,b81a9b59c49b20c62,b81a11b56c51b19c62,b81a12b54c52b18c63,b81a12b54c52b18c63,b82a12b52c54b17c63,b82a13b51c55b15c64,b83a13b50c55b15c64,b84a13b48c56b14c65,b84a14b47c56b14c65,b85a14b45c57b14c65,b85a15b44c57b14c65,b86a15b43c57b14c65,b86a16b41c58b14c65,b86a17b40c58b14c65,b87a17b39c58b14c65,b87a18b38c58b14c65,b88a18b37c58b13c66".split(',');
let EU_TECT_G=null;
function euTect(lon,lat){if(!EU_TECT_G)EU_TECT_G=EU_TECT_ROWS.map(r=>{const a=[];r.replace(/([abc])(\d+)/g,(m,c,n)=>{const v='abc'.indexOf(c)+1;for(let i=0;i<+n;i++)a.push(v);return ''});return a});
  const x=Math.max(0,Math.min(279,Math.floor((lon+25)/0.25))),y=Math.max(0,Math.min(151,Math.floor((72-lat)/0.25)));return EU_TECT_G[y][x]||2}
const TECT={
 africa(lon,lat){if(polyDist(lon,lat,AF_ATLAS)<2.2||(lat>34.5&&lon<-1&&lon>-6)||(lat>35&&lon>-1&&lon<11.5))return 3;
   if(inPoly(lon,lat,AF_MOROCCO))return 2;
   if(lat<-32.6&&lon<27)return 2;if(polyDist(lon,lat,[[27,-33],[28.5,-31],[29.3,-29.5],[30.5,-27],[31,-24.5]])<1.4)return 2;return 1},
 europe(lon,lat){if(lon<-12&&lat>62)return 4;return euTect(lon,lat)},
 russia(lon,lat){if(lat<45.5&&lon<50)return 3;if(inPoly(lon,lat,RU_PINK))return 3;
   const ural=lat>47&&lat<70?Math.abs(lon-(lat<61?59.3:59+(lat-61)*0.7)):99;if(ural<2.8||inPoly(lon,lat,RU_NZ))return 2;
   for(const p of RU_PURPLE)if(inPoly(lon,lat,p))return 2;
   return 1}
};
['east-asia','southeast-asia','south-asia','central-asia','west-asia','oceania','anglo-america','latin-america'].forEach(k=>TECT[k]=wTect);
// 高緯度の島々の補正。元の地図（教科書の図を読み取った格子）は高緯度ほどゆがんでいて大ざっぱなので、国ごとに直す
const GL_CALEDONIDES=[[-25.5,70],[-24.5,71.5],[-23.5,73],[-21.5,74.5],[-20,76],[-19,77.5],[-18.5,79],[-19.5,80.5],[-23,81.6]];
function tectFix(lon,lat,ck){
  if(ck==='304'){ // グリーンランド：大部分は楯状地（安定陸塊）。東岸はカレドニア造山運動の古期造山帯、北端も古期
    if(lat>=82&&lon>-62)return 2;
    const c=Math.cos(lat*Math.PI/180);let d=1e9;for(let k=0;k<GL_CALEDONIDES.length-1;k++){const [x1,y1]=GL_CALEDONIDES[k],[x2,y2]=GL_CALEDONIDES[k+1];d=Math.min(d,segDist(lon*c,lat,x1*c,y1,x2*c,y2))}
    if(d<1.4||(lon>GL_CALEDONIDES.reduce((m,p)=>Math.abs(p[1]-lat)<Math.abs(m[1]-lat)?p:m)[0]&&lat>69.5&&lat<82))return 2;
    return 1}
  if(ck==='124'&&lat>=75.8&&lon>-125)return 2; // カナダ北極諸島の北部（クイーンエリザベス諸島）：イヌイット造山帯＝古期造山帯
  if(ck==='124'&&lat>=60&&lon>-121)return 1; // それより南の北極諸島・ハドソン湾周辺：カナダ楯状地とその周りの卓状地
  if(ck==='578'&&lat>76)return 2;              // スヴァールバル諸島：古期造山帯
  if(ck==='036'&&lat<-39.5)return 2;           // タスマニア島：グレートディヴァイディング山脈と同じ古期造山帯
  return 0}
const TECT_NAME={1:['安定陸塊','#C9A24A','先カンブリア時代の古い岩盤。平原や台地が多い。鉄鉱石・金・ダイヤモンドなど'],2:['古期造山帯','#9B7BD0','古生代に山脈ができ、長い侵食でなだらかになった地域。石炭が多い'],3:['新期造山帯','#EE7FA8','中生代以降に山脈ができた地域。高く険しい山脈・火山・地震。石油・銅など'],4:['造山帯ではない（火山島）','#6FA8B8','海嶺（プレートが広がる境界）にできた火山島。アイスランドなど。造山帯には入らない']};
const CROP_RULE={
 wheat:[(c)=>(c.Ta>=1&&c.Ta<=18&&c.Pa>=180&&c.Pa<=1000&&c.Tx>=14&&c.Tn<18)||(c.irrig&&c.Tn<17),'冷涼〜温暖で、年降水量500〜1000mmくらいのやや乾燥した地域。ステップ（BS）の湿った側から、Cfb・Dfの平原が適地。インドやパキスタンのパンジャブ地方では、乾燥地でも川の水を引いて（灌漑）冬に作る。'],
 corn:[(c)=>c.Tx>=20&&c.Pa>=500&&c.Pa<=2000,'夏に気温が高く（20℃以上）、雨が降る地域。Cfa・Dfa・Cwのほか、アフリカでは主食としてサバナでも広く作られる。'],
 potato:[(c)=>c.Tx>=13&&c.Tx<=22&&c.Pa>=400&&c.Tn<10,'冷涼な気候を好み、夏が涼しい地域（Cfb・Df）で多い。寒くやせた土地でも育つので、北ヨーロッパやロシアで主食級。'],
 beet:[(c)=>c.Tx>=15&&c.Tx<=22&&c.Pa>=450&&c.Pa<=1000&&c.Tn<6,'冷涼な地域の砂糖の原料（Cfb・Df）。熱帯のさとうきびに対し、ヨーロッパ・ロシアではてんさいで砂糖を作る。'],
 grape:[(c)=>c.K.startsWith('Cs')||(c.irrig&&c.Tx>=20&&c.Tn>0)||(c.Tx>=17&&c.Ta>=9&&c.Pa<=900&&c.Tn>-6&&c.K[0]!=='B'),'夏に乾燥して日照が多い地中海性気候（Cs）が最適。温暖なCfbの南向き斜面（フランス・ドイツのライン川沿い）でも栽培。'],
 olive:[(c)=>c.K.startsWith('Cs'),'地中海性気候（Cs）の代表的な樹木作物。夏の乾燥に強く、冬の雨で育つ。地中海沿岸の分布＝Csの分布と考えてよい。'],
 citrus:[(c)=>c.Tn>=6.5&&c.Tn<18&&c.Ta>=15&&c.Ta<=24&&(c.K[0]==='C'||c.K.startsWith('BS')),'冬も温暖で霜がほとんどない地域。地中海性気候（Cs）の夏の乾燥にも強い（スペインのバレンシアなど）。'],
 sunflower:[(c)=>c.Tx>=19&&c.Pa>=350&&c.Pa<=750&&c.Tn<5,'夏が暑く、やや乾燥した草原（BSとDfaの境目）。ウクライナ・ロシア南部の黒土（チェルノーゼム）地帯で多い。'],
 coffee:[(c)=>c.Ta>=16&&c.Ta<=25&&c.Tn>=12&&c.Pa>=800,'熱帯の高原（標高1000〜2000m）で、雨季と乾季がある地域（Aw・Cwの高地）。暑すぎず霜も降りない。エチオピアが原産地。'],
 cacao:[(c)=>c.Ta>=24&&c.Pa>=1400,'年中高温多雨（年平均24℃以上・年降水量1500mm前後以上）のAf・Amの低地。ギニア湾岸（コートジボワール・ガーナ）に集中。'],
 palm:[(c)=>c.Ta>=24&&c.Pa>=1700,'年中高温多雨のAf・Amの低地。パーム油の原料。西アフリカが原産で、今はマレーシア・インドネシアが大産地。'],
 peanut:[(c)=>c.Ta>=22&&c.Pa>=400&&c.Pa<=1300,'高温で、生育期に適度な雨がある地域（年500〜1200mm）。サバナ（Aw）やステップ（BSh）の湿った側（セネガル・ナイジェリア北部）。'],
 tea:[(c)=>c.Ta>=12.5&&c.Ta<=24&&c.Pa>=1200&&c.Tn>=1&&c.Tx>=21,'高温多雨で水はけのよい斜面。熱帯では涼しい高原で作る（ケニアの高原）。'],
 cotton:[(c)=>(c.nile&&c.Tx>=23)||(c.irrig&&c.Tx>=20)||(c.Tx>=25&&c.Tn>=-5&&c.Pa>=400&&c.Pa<=1300),'生育期に高温で、霜のない期間が長く、収穫期に乾燥する地域。乾燥地でも大河の水で灌漑して作る（ナイル川、インダス川、アムダリア川・シルダリア川、ティグリス・ユーフラテス川）。'],
 date:[(c)=>c.K==='BWh','高温乾燥の砂漠（BWh）のオアシスで栽培。地下水や川の水を使う。'],
 cane:[(c)=>c.Ta>=19&&(c.Pa>=800||c.irrig),'高温多雨（年平均20℃以上）の熱帯〜亜熱帯。冷涼地のてんさいと対になる砂糖作物。'],
 vanilla:[(c)=>c.Ta>=23&&c.Pa>=1800,'年中高温多雨の熱帯（Af）。マダガスカルが世界最大の産地。'],
 dairy:[(c)=>c.Tx>=13&&c.Tx<=23.5&&c.Pa>=600&&c.Tn<5,'冷涼で湿潤、牧草がよく育つ地域（Cfb・Df）。夏が涼しく穀物栽培に不利な土地や、大都市の近く。'],
 sheep:[(c)=>c.K.startsWith('BS')||(c.K.startsWith('BW')&&(c.Pa>=120||c.Ta<10))||((c.K==='Cfb'||c.K==='Cfc')&&c.Tx<17),'乾燥した草原（ステップ・BS）や、冷涼で穀物が育ちにくい丘陵地（イギリスのウェールズ・スコットランドなど）。南アフリカのカルー、オーストラリア内陸も。'],
 reindeer:[(c)=>c.K==='ET'||(c.K[0]==='D'&&c.Tx<14),'ツンドラ（ET）とその周辺で、トナカイを遊牧する。作物はほぼ育たない。'],
 forest:[(c)=>(c.K[0]==='D'&&c.Tx<20.5)||(c.K.startsWith('Cf')&&c.Pa>=850&&c.Tx<22&&c.lon<-115),'亜寒帯（Df・Dw）のタイガ。針葉樹林が広がり、木材やパルプの生産が盛ん。'],
 rubber:[(c)=>c.Ta>=24&&c.Pa>=1500,'年中高温多雨の熱帯（Af）。原産地は南アメリカのアマゾンだが、今はタイ・インドネシア・マレーシアなど東南アジアが大産地。'],
 rice:[(c)=>(c.Tx>=22&&c.Pa>=800&&(c.K[0]==='A'||c.K[0]==='C'))||(c.irrig&&c.Tx>=24),'夏に高温で雨が多い地域（夏の気温22℃以上・年降水量1000mm前後以上）。モンスーンアジアの川沿いの平野やデルタ（三角州）で水田が広がる。雨が少なくても大河の水を引けば作れる。'],
 soy:[(c)=>c.Tx>=21&&c.Pa>=450&&c.Pa<=1800,'夏が高温で適度に雨が降る地域（Cfa・Dfa・Cwなど）。アメリカのコーンベルト、ブラジル中西部、アルゼンチンのパンパ、中国東北部。'],
 banana:[(c)=>c.Tn>=18&&c.Pa>=1200,'年中高温で雨が多く、霜が降りない熱帯（A）。エクアドル・中米・フィリピンで輸出用のプランテーション。'],
 cattle:[(c)=>c.K.startsWith('BS')||c.K==='Aw'||(c.K==='Cfa'&&c.Pa<1100)||(c.K.startsWith('BW')&&c.Pa>=150),'乾燥〜半乾燥の草原やサバナ（BS・Aw）の広い牧場で放牧する。グレートプレーンズ、パンパ、オーストラリア北部など。'],
 cassava:[(c)=>c.Ta>=22&&c.Pa>=900&&c.Tn>=16,'高温の熱帯（Af・Am・Aw）で、やせた土地や乾燥にも強いいも類。南アメリカ原産で、アフリカ（ナイジェリア・コンゴ民主共和国）では主食。タイやインドネシアでは、でんぷん（タピオカ）や飼料に加工して輸出もする。'],
 coconut:[(c)=>c.Ta>=24&&c.Pa>=1300,'年中高温の熱帯の海岸に多いやし。実の胚乳を干したものがコプラで、ココナッツ油や洗剤の原料になる。フィリピン・インドネシアが二大産地。'],
 pig:[null,'豚は気候よりも宗教の影響が大きい家畜。中国が世界の約半分を飼い、アメリカ合衆国・ブラジル・スペイン・ドイツ・ベトナムでも多い。豚肉を食べないイスラーム圏（西アジア・北アフリカ・インドネシアなど）ではほとんど飼われない。'],
 jute:[(c)=>c.Ta>=23&&c.Pa>=1500&&c.Tn<22,'高温多雨の低地で、洪水でたまった肥えた土が向く。ガンジス川下流のデルタ（バングラデシュ・インド西ベンガル）に集中。袋や麻ひもの原料。']
};
const MINE_RULE={
 oil:[0,'地層がたまった大きな堆積盆地や、新期造山帯のまわりの地層が曲がった構造にたまりやすい。ニジェール川河口・北海・西シベリア・ペルシア湾岸など。'],
 gas:[0,'石油と同じく堆積盆地に多い。ロシア（西シベリア）・北海・アルジェリアなど。'],
 coal:[2,'古生代の植物が地層になったもの。古期造山帯のまわりに多い（ルール、シロンスク、ドンバス、クズバス、南アフリカ）。'],
 fe:[1,'先カンブリア時代の古い地層（安定陸塊）に多い。スウェーデンのキルナ、ウクライナのクリヴィーリフ、ロシアのクルスクなど。'],
 au:[1,'安定陸塊の古い地層に多い。南アフリカのウィットウォーターズランドは世界最大級の金鉱地帯。'],
 dia:[1,'安定陸塊にある「キンバーライト」という古い火山岩に含まれる。ロシアのサハ共和国・ボツワナ・カナダ北部・コンゴ民主共和国・南アフリカ・アンゴラ。原石を研磨・加工して輸出する国もあり、インド（スーラト）・ベルギー（アントワープ）・イスラエル・スリランカで盛ん。点線で囲んだ印は研磨・加工地（原石はほとんど取れない）。'],
 cu:[0,'世界的には新期造山帯（チリ・ペルー）が大産地。アフリカではザンビアとコンゴ民主共和国の「カッパーベルト」に集中。'],
 co:[0,'コンゴ民主共和国のカッパーベルトで銅と一緒に取れ、世界の約7割を占める。レアメタルの代表。'],
 pt:[1,'南アフリカのブッシュフェルト（安定陸塊の古い火成岩体）に集中。白金・クロム・マンガンなどのレアメタル大国。'],
 ni:[0,'古い火成岩に伴って取れる。ロシアのノリリスクは世界有数の産地。'],
 u:[1,'古い地層の多い安定陸塊に多い（ニジェール・ナミビア、ほかにカザフスタン・カナダ・オーストラリア）。'],
 al:[0,'高温多雨の熱帯で岩石が風化してできた赤い土（ラテライト）に含まれる。ギニアは世界有数の産地。ギリシャ・ハンガリーのものは昔の熱帯でできたもの。'],
 p:[0,'昔の海の底にたまった堆積物。モロッコ（と西サハラ）は世界最大の埋蔵量。肥料の原料。'],
 mn:[1,'安定陸塊の古い地層に多い。南アフリカ（カラハリ）が最大の産地。'],
 k:[0,'昔の海が干上がってできた岩塩層に含まれる。ベラルーシ・ロシア・カナダが大産地。肥料の原料。'],
 sn:[0,'花こう岩に伴ってでき、川の砂にたまった「漂砂鉱床」で取れることが多い。マレーシア・インドネシア（バンカ島）、ボリビアのアンデス。'],
 ag:[3,'新期造山帯の火山活動に伴ってできる鉱床に多い。メキシコとペルーが世界の二大産地。'],
 w:[0,'花こう岩に伴ってできる。中国が世界の生産の大半を占めるレアメタル。'],
 ree:[0,'中国の内モンゴル（バヤンオボー）が世界最大の産地。ハイテク製品に欠かせないレアメタル。'],
 cr:[0,'かんらん岩などの、マグマが冷え固まった岩石（超塩基性岩）に含まれるレアメタル。南アフリカのブッシュフェルトとジンバブエのグレートダイク（安定陸塊の古い火成岩体）のほか、トルコ・アルバニアなど新期造山帯の山地でも取れる。南アフリカ共和国が世界の4割強、次いでトルコ・カザフスタン・インド。さびにくいのでめっきやステンレス鋼（鉄・ニッケルとの合金）に使う。'],
 li:[0,'アンデス山脈の高地にある乾燥した塩湖（ウユニ塩湖・アタカマ塩湖）の塩水や、オーストラリアの岩石から取れる。電池の原料。']
};
const IRRIG=[[[32.5,15.5],[33,19],[31.5,22],[32.8,25.5],[31.2,30],[31,31.5]],[[73,33.5],[72,30],[70,27.5],[68.3,25],[67.5,24]],[[75,31.8],[76,30.5],[74,29.8],[72.5,29.5]],[[77.5,29.8],[80,27],[83,25.5]],
 [[69,37.2],[65,38.5],[62,40.5],[60.5,42],[59.5,43.5]],[[71.5,40.8],[68.5,41],[66,44],[62,46]],[[67.5,39.6],[64.4,39.8]],[[63,37.5],[61.5,37.8],[58.4,38],[56,38.5]],[[75.9,39.5],[80,41.2],[84,41.6],[88,42.8]],
 [[38.5,37.3],[40.5,36],[42,35],[44,33.3],[46.5,31],[48,30.4]],[[43,36.3],[44.4,33.3]],[[80.6,16.2],[81.8,16.9]],[[-68.8,-33.2],[-68.5,-31.5]],[[-115.5,32.8],[-114.6,33.4]]];
function irrigAt(lon,lat){for(const pl of IRRIG){if(polyDist(lon,lat,pl)<0.9)return true}return false}
