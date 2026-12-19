import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {box,cyl,cone,sph,beam,hipRoof,ring,std,texMat,kawaraTex,facadeTex,glassTex,signTex,glowMat,tree,treeMat,pinkTree} from './builders.js';

// Each setting is a compact, walkable architectural vignette in local coordinates.
const stone=std({color:0xa9a18e,roughness:0.95});
const tile=texMat(kawaraTex(),{roughness:0.85});
const timber=std({color:0x745039,roughness:0.9});
const dark=std({color:0x44372c,roughness:0.9});
const vermilion=std({color:0xa93625,roughness:0.85});
const plaster=std({color:0xe3dcc8,roughness:0.9});
const brass=std({color:0xb29756,roughness:0.45,metalness:0.35});
const steel=std({color:0x788d99,roughness:0.45,metalness:0.35});
const glazing=std({color:0x6795ad,roughness:0.22,metalness:0.28});
const lawn=std({color:0x73965d,roughness:1});
const paving=std({color:0xc3bba6,roughness:1});
function base(g,w=12,d=10,mat=lawn){g.add(box(w,0.28,d,mat,0,0.14,0));}
function sign(g,text,x,y,z,w=1.7,c='#35434a'){
  g.add(box(w,0.43,0.09,glowMat(signTex(text,c,'#fff0cb',false)),x,y,z));
}
function beamTo(g,a,b,m,r=0.045){g.add(beam(...a,...b,m,r));}
function roof(g,x,y,z,w,d,h,mat=tile){g.add(hipRoof(w,h,d,mat,x,y,z));}
function posts(g,xs,y,z,h,mat,r=0.11){
  xs.forEach(x=>{const p=cyl(r,r*1.12,h,mat,x,z,8);p.position.y=y+h/2;g.add(p);});
}
function oval(g,x,y,z,rx,rz,width,mat){
  const m=new THREE.Mesh(new THREE.RingGeometry(1-width,1,64),mat);
  m.rotation.x=-Math.PI/2;m.scale.set(rx,rz,1);m.position.set(x,y,z);g.add(m);
}
function temple(g,x,z,w,d){
  g.add(box(w+0.5,0.28,d+0.5,stone,x,0.42,z));
  g.add(box(w,1.55,d,plaster,x,1.32,z));
  g.add(box(w+0.08,0.18,d+0.08,timber,x,0.75,z));
  const xs=Array.from({length:6},(_,i)=>x-w/2+i*w/5);
  posts(g,xs,0.58,z+d/2+0.06,1.58,timber,0.085);
  for(let i=0;i<5;i++){
    const xx=x-w/2+(i+0.5)*w/5;
    g.add(box(w/5*0.69,0.9,0.055,dark,xx,1.38,z+d/2+0.025));
    for(let j=-1;j<=1;j++)g.add(box(0.035,0.85,0.065,timber,xx+j*w/15,1.38,z+d/2+0.06));
  }
  g.add(box(w+0.25,0.19,d+0.2,timber,x,2.08,z));
  roof(g,x,2.17,z,w+0.9,d+0.9,1.0);
  g.add(box(1.8,0.15,0.6,stone,x,0.36,z+d/2+0.45));
}
function gate(g,x,z,w=3.4,mat=timber){
  posts(g,[x-w/2+0.2,x+w/2-0.2],0.3,z,2.1,mat,0.16);
  g.add(box(w,0.23,0.46,mat,x,2.12,z));
  roof(g,x,2.35,z,w+0.6,1.35,0.62);
}
function lanternStone(g,x,z){
  g.add(box(0.46,0.15,0.46,stone,x,0.35,z));
  const p=cyl(0.09,0.13,0.64,stone,x,z,8);p.position.y=0.7;g.add(p);
  g.add(box(0.35,0.32,0.35,stone,x,1.12,z));
  g.add(box(0.18,0.17,0.37,dark,x,1.13,z));
  g.add(cone(0.34,0.25,stone,x,z,4,1.4));
}
export const extraGeo={
  gotokuji:[139.647,35.648],jindaiji:[139.550,35.665],
  shibamata:[139.879,35.758],edotokyo:[139.517,35.713],
  nakano:[139.665,35.708],kasai:[139.861,35.642],racecourse:[139.485,35.664],
  ndl:[139.74434,35.67863],diet:[139.7452,35.6759],
  shugiin:[139.7452,35.6759],sangiin:[139.7452,35.6759]
};
export const spots3=[

{id:'ndl',name:'国立国会图书馆',h:4.7,names:{ja:'国立国会図書館',en:'National Diet Library',ko:'국립국회도서관',hi:'राष्ट्रीय डाइट पुस्तकालय'},desc:'永田町的国立国会图书馆，以连续水平阳台和方形书库为特色。',make:g=>{
  base(g,12,9,paving);
  const concrete=std({color:0xbcbcb4,roughness:0.9});
  const recess=std({color:0x657078,roughness:0.55,metalness:0.12});
  const x=-1.1,z=-0.6,w=6.2,d=5.2;
  g.add(box(w+0.6,0.35,d+0.6,stone,x,0.46,z));
  g.add(box(w-0.48,3.55,d-0.48,recess,x,2.35,z));
  for(let f=0;f<=6;f++){
    const y=0.68+f*0.57;
    g.add(box(w+0.18,0.16,d+0.18,concrete,x,y,z));
    if(f<6){
      for(const side of [-1,1]){
        g.add(box(w,0.16,0.12,concrete,x,y+0.22,z+side*d/2));
        g.add(box(0.12,0.16,d,concrete,x+side*w/2,y+0.22,z));
        for(let k=0;k<9;k++)
          g.add(box(0.055,0.4,0.07,steel,x-w/2+0.35+k*(w-0.7)/8,y+0.29,z+side*(d/2-0.2)));
      }
    }
  }
  g.add(box(3.2,0.38,2.7,concrete,x,4.28,z));
  g.add(box(2.3,0.18,1.9,recess,x,4.53,z));
  // Annex wraps the main building along its north and east sides.
  g.add(box(2.1,2.65,6.6,concrete,3.15,1.6,-0.8));
  g.add(box(5.5,2.65,1.6,concrete,-0.5,1.6,-3.9));
  for(let f=0;f<4;f++){
    const y=0.7+f*0.64;
    g.add(box(2.25,0.12,6.75,plaster,3.15,y,-0.8));
    g.add(box(1.85,0.22,0.06,glazing,3.15,y+0.27,2.53));
  }
  g.add(box(3.0,0.16,1.1,concrete,x,1.37,2.35));
  posts(g,[x-1.25,x+1.25],0.3,2.8,1.0,concrete,0.09);
  sign(g,'国立国会図書館',x,1.17,2.13,2.5);
  for(let i=0;i<3;i++)g.add(box(3.2,0.09,0.4,stone,x,0.34+i*0.08,3.2-i*0.35));
}},
{id:'diet',name:'国会议事堂',h:7.3,names:{ja:'国会議事堂',en:'National Diet Building',ko:'국회의사당',hi:'राष्ट्रीय आहार भवन'},desc:'中央塔楼连接众议院与参议院，形成左右对称的国会议事堂。',make:g=>{
  const assembly=new THREE.Group();assembly.rotation.y=Math.PI/2;g.add(assembly);
  const dietWindow=std({color:0x53616a,roughness:0.45,metalness:0.15});
  const limestone=std({color:0xc5b9a1,roughness:0.9});
  const trim=std({color:0xd9ceb7,roughness:0.85});
  const copper=std({color:0x648578,roughness:0.7,metalness:0.2});
  assembly.add(box(14.5,0.28,7.2,paving,0,0.14,0));
  assembly.add(box(12.9,0.38,5.1,stone,0,0.47,-0.3));
  for(const [side,id] of [[-1,'shugiin'],[1,'sangiin']]){
    const wing=new THREE.Group();assembly.add(wing);
    const x=side*4.2;
    wing.add(box(4.8,2.45,4.3,limestone,x,1.85,-0.35));
    wing.add(box(4.95,0.18,4.45,trim,x,3.14,-0.35));
    wing.add(box(3.7,0.28,2.8,copper,x,3.34,-0.35));
    for(const z of [-2.53,1.83])for(let j=0;j<7;j++){
      const xx=x-2.0+j*0.66;
      wing.add(box(0.34,1.48,0.055,dietWindow,xx,1.95,z));
      wing.add(box(0.48,0.1,0.12,trim,xx,1.19,z));
    }
    for(let j=0;j<7;j++)wing.add(box(0.12,2.0,0.14,trim,x-2.25+j*0.75,1.85,1.88));
    wing.add(box(4.2,0.14,0.85,trim,x,1.3,2.08));
    wing.traverse(o=>{o.userData.chamber=id;});
  }
  assembly.add(box(4.0,2.85,4.7,limestone,0,1.99,-0.3));
  assembly.add(box(3.1,1.5,3.2,limestone,0,3.95,-0.3));
  assembly.add(box(3.3,0.18,3.4,trim,0,4.7,-0.3));
  const cap=new THREE.Mesh(new THREE.CylinderGeometry(1.12,1.85,1.75,4),limestone);
  cap.rotation.y=Math.PI/4;cap.position.set(0,5.65,-0.3);assembly.add(cap);
  const top=new THREE.Mesh(new THREE.CylinderGeometry(0.62,1.12,0.65,4),copper);
  top.rotation.y=Math.PI/4;top.position.set(0,6.85,-0.3);assembly.add(top);
  for(let j=-2;j<=2;j++){
    assembly.add(box(0.2,1.3,0.08,steel,j*0.53,4.0,1.33));
    assembly.add(box(0.2,0.68,0.08,steel,j*0.53,2.65,2.08));
  }
  posts(assembly,[-1.55,-0.8,0.8,1.55],0.65,2.35,1.85,trim,0.14);
  assembly.add(box(3.7,0.23,1.05,trim,0,2.6,2.3));
  for(let i=0;i<4;i++)assembly.add(box(4.0+i*0.25,0.12,0.45,stone,0,0.68-i*0.12,2.8+i*0.38));
  sign(assembly,'国会議事堂',0,1.35,2.72,1.7);
}},
{id:'shugiin',aliasOf:'diet',name:'众议院',h:3.5,names:{ja:'衆議院',en:'House of Representatives',ko:'중의원',hi:'प्रतिनिधि सभा'},desc:'国会议事堂正面左翼的众议院。'},
{id:'sangiin',aliasOf:'diet',name:'参议院',h:3.5,names:{ja:'参議院',en:'House of Councillors',ko:'참의원',hi:'परिषद सभा'},desc:'国会议事堂正面右翼的参议院。'},
{id:'gotokuji',name:'豪德寺',h:4.4,names:{ja:'豪徳寺',en:'Gotokuji Temple',ko:'고토쿠지',hi:'गोतोकुजी मंदिर'},desc:'绿树环绕的寺院，以成排的招财猫和三重塔闻名。',make:g=>{
  base(g);g.add(box(2.0,0.06,9,paving,0,0.31,0));
  temple(g,-1.2,-2.4,5.7,3.1);gate(g,0,3.7,2.8);
  const x=3.6,z=-1.6;
  g.add(box(1.9,0.3,1.9,stone,x,0.43,z));
  for(let i=0;i<3;i++){const w=1.48-i*0.23,y=0.58+i*0.91;
    g.add(box(w,0.63,w,timber,x,y+0.315,z));roof(g,x,y+0.62,z,w+0.56,w+0.56,0.38);}
  const sp=cyl(0.035,0.045,0.85,brass,x,z,8);sp.position.y=3.8;g.add(sp);
  for(let i=0;i<12;i++){
    const xx=1.6+(i%4)*0.49,zz=1.2+Math.floor(i/4)*0.52;
    g.add(sph(0.16,plaster,xx,0.48,zz,1,1.25,0.85));
    g.add(sph(0.13,plaster,xx,0.69,zz));
    for(const dx of [-0.075,0.075])g.add(cone(0.055,0.14,plaster,xx+dx,zz,4,0.79));
    g.add(sph(0.045,brass,xx,0.56,zz+0.12));
  }
  [-4.8,-3.8,4.9].forEach((x,i)=>g.add(tree(x,1.6-i*2.8,1.0,i===1?pinkTree:treeMat)));
}},
{id:'jindaiji',name:'深大寺',h:4.1,names:{ja:'深大寺',en:'Jindaiji Temple',ko:'진다이지',hi:'जिंदाइजी मंदिर'},desc:'林间古寺与门前荞麦面小街，屋顶和溪水形成安静的山门景色。',make:g=>{
  base(g);g.add(box(2.0,0.06,9,paving,0,0.31,0));
  temple(g,0,-2.8,6.2,3.2);gate(g,0,1.0,3.2);
  for(const side of [-1,1])for(let i=0;i<3;i++){
    const x=side*2.8,z=0.3+i*1.45;
    g.add(box(1.65,0.95,1.2,plaster,x,0.78,z));
    roof(g,x,1.25,z,1.95,1.5,0.48);
    g.add(box(1.12,0.45,0.07,dark,x,0.92,z+0.61));
    g.add(box(1.4,0.1,0.32,timber,x,0.67,z+0.7));
  }
  g.add(box(0.7,0.03,6,glazing,-5.2,0.3,0.5));
  [-5.2,5.1].forEach(x=>[-3.8,-1.6,3.6].forEach(z=>g.add(tree(x,z,1.15))));
}},
{id:'shibamata',name:'柴又帝释天',h:4.6,names:{ja:'柴又帝釈天',en:'Shibamata Taishakuten',ko:'시바마타 다이샤쿠텐',hi:'शिबामाता ताइशाकुतेन'},desc:'雕刻精美的木门连接着怀旧参道和寺院，门前排列着传统小店。',make:g=>{
  base(g,12,10,paving);temple(g,0,-3.0,6.8,2.8);gate(g,0,-0.2,4.1);
  for(const x of [-1.8,1.8]){
    g.add(box(0.3,0.45,0.45,stone,x,0.5,-0.2));
    g.add(box(0.3,0.4,0.64,brass,x,2.0,-0.2));
  }
  for(const side of [-1,1])for(let i=0;i<3;i++){
    const x=side*3.7,z=0.7+i*1.55;
    g.add(box(2.1,1.3,1.4,plaster,x,0.93,z));roof(g,x,1.57,z,2.4,1.65,0.55);
    g.add(box(1.55,0.75,0.07,timber,x,0.87,z+0.72));
    for(let j=-2;j<=2;j++)g.add(box(0.055,0.68,0.08,dark,x+j*0.27,0.88,z+0.76));
    g.add(box(1.85,0.09,0.43,vermilion,x,1.43,z+0.8));
  }
  lanternStone(g,-2.35,-1.2);lanternStone(g,2.35,-1.2);
  g.add(tree(-5.3,-3.8,1.1));g.add(tree(5.2,-3.8,1.0));
}},
{id:'edotokyo',name:'江户东京建筑园',h:3.8,names:{ja:'江戸東京たてもの園',en:'Edo-Tokyo Open Air Architectural Museum',ko:'에도 도쿄 건축 박물관',hi:'एदो टोक्यो वास्तु संग्रहालय'},desc:'小金井公园内的露天建筑博物馆，复原历史住宅、商铺与公共建筑。',make:g=>{
  base(g);g.add(box(2.1,0.06,9.3,paving,0,0.31,0));
  g.add(box(4.7,1.65,2.5,plaster,0,1.12,-3.0));roof(g,0,1.96,-3,5.1,2.9,0.8);
  g.add(box(2.4,0.15,0.65,timber,0,1.8,-1.65));
  sign(g,'たてもの園',0,1.45,-1.69,2.1);
  for(const side of [-1,1])for(let i=0;i<2;i++){
    const x=side*3.7,z=0.2+i*2.5,m=i?timber:plaster;
    g.add(box(2.25,1.55,1.9,m,x,1.05,z));roof(g,x,1.83,z,2.65,2.25,0.72);
    g.add(box(1.7,1.0,0.06,dark,x,0.95,z+0.97));
    for(let j=-3;j<=3;j++)g.add(box(0.055,1.05,0.08,timber,x+j*0.23,0.98,z+1.01));
    g.add(box(2.1,0.13,0.5,timber,x,1.53,z+1.05));
  }
  g.add(tree(-5.2,-3.5,1.1,pinkTree));g.add(tree(5.2,-3.5,1.1));
}},
{id:'nakano',name:'中野百老汇',h:4.6,names:{ja:'中野ブロードウェイ',en:'Nakano Broadway',ko:'나카노 브로드웨이',hi:'नाकानो ब्रॉडवे'},desc:'从拱廊商店街走向层层叠叠的百老汇商场，汇集动漫与收藏小店。',make:g=>{
  base(g,11.8,10,paving);const wall=texMat(facadeTex('#c6c1b4'));
  g.add(box(7.2,4.1,3.3,wall,0,2.05,-2.3));
  for(let y=0.85;y<4.05;y+=0.72){
    g.add(box(7.35,0.12,3.4,plaster,0,y,-2.3));
    for(let x=-3.1;x<=3.2;x+=0.63)g.add(box(0.43,0.39,0.07,glazing,x,y+0.32,-0.61));
  }
  sign(g,'中野ブロードウェイ',0,1.15,-0.52,3.4,'#34597b');
  for(const x of [-1.6,1.6]){
    g.add(box(0.9,0.98,5.1,wall,x,0.78,2.0));
    for(let z=-0.2;z<4.6;z+=0.8)g.add(box(0.08,0.56,0.59,glazing,x-Math.sign(x)*0.46,0.8,z));
  }
  const canopy=std({color:0x94bdc8,roughness:0.38,metalness:0.18});
  const arc=new THREE.Mesh(new THREE.CylinderGeometry(1.65,1.65,5.4,18,1,true,Math.PI/2,Math.PI),canopy);
  arc.rotation.x=Math.PI/2;arc.position.set(0,1.46,2.0);g.add(arc);
  for(let z=-0.5;z<4.8;z+=0.75){
    for(let j=0;j<8;j++){const a=j*Math.PI/8,b=(j+1)*Math.PI/8;
      beamTo(g,[1.65*Math.cos(a),1.46+1.65*Math.sin(a),z],[1.65*Math.cos(b),1.46+1.65*Math.sin(b),z],steel,0.025);}
  }
}},
{id:'kasai',name:'葛西临海水族园',h:3.8,names:{ja:'葛西臨海水族園',en:'Kasai Rinkai Aquarium',ko:'가사이 임해수족원',hi:'कसाई समुद्री एक्वेरियम'},desc:'临海公园中的玻璃穹顶、水池与海湾步道，展现现代水族馆的轻盈轮廓。',make:g=>{
  base(g,13,10);g.add(box(12.5,0.05,3.0,glazing,0,0.3,3.5));
  g.add(box(8.5,0.48,5.0,plaster,0,0.51,-0.8));
  g.add(box(6.8,0.08,3.8,glazing,0,0.78,-0.8));
  const dome=new THREE.Mesh(new THREE.SphereGeometry(2.1,24,12,0,Math.PI*2,0,Math.PI/2),
    std({color:0x8fbac9,roughness:0.25,metalness:0.32}));
  dome.position.set(0,0.82,-0.8);dome.scale.y=0.8;g.add(dome);
  for(let i=0;i<12;i++){const a=i*Math.PI/6;
    for(let j=0;j<6;j++){const t=j*Math.PI/12,u=(j+1)*Math.PI/12;
      const p=v=>[2.12*Math.sin(v)*Math.cos(a),0.82+1.7*Math.cos(v),-0.8+2.12*Math.sin(v)*Math.sin(a)];
      beamTo(g,p(t),p(u),steel,0.025);
    }
  }
  [0.65,1.2,1.8].forEach(r=>{const q=ring(r,0.82+1.7*Math.sqrt(1-r*r/(2.12*2.12)),steel,0,-0.8);g.add(q);});
  g.add(box(1.5,0.13,4.8,paving,0,0.62,2.2));
  [-5.2,5.2].forEach(x=>[-3.8,-1.5,0.8].forEach(z=>g.add(tree(x,z,0.85))));
}},
{id:'racecourse',name:'东京赛马场',h:3.6,names:{ja:'東京競馬場',en:'Tokyo Racecourse',ko:'도쿄 경마장',hi:'टोक्यो रेसकोर्स'},desc:'宽阔的草地赛道与层叠看台构成东京赛马场的鲜明轮廓。',make:g=>{
  base(g,15,10);oval(g,0,0.31,1.0,7.1,3.55,0.23,paving);
  oval(g,0,0.33,1.0,6.7,3.22,0.05,plaster);
  oval(g,0,0.33,1.0,5.6,2.65,0.08,timber);
  for(let i=0;i<3;i++)g.add(box(11.6,0.38,1.9-i*0.38,plaster,0,0.48+i*0.37,-3.3-i*0.18));
  g.add(box(11.8,0.18,2.0,steel,0,1.8,-3.4));
  for(let x=-5.5;x<=5.5;x+=0.8){
    beamTo(g,[x,0.65,-4.15],[x,1.77,-4.15],steel,0.045);
    g.add(box(0.55,0.07,0.28,glazing,x,1.05,-2.8));
  }
  for(let i=0;i<3;i++)g.add(box(11.9,0.1,0.32,glazing,0,1.93+i*0.22,-3.9+i*0.4));
  for(let i=0;i<32;i++){const a=i*Math.PI/16;
    const x=7.08*Math.cos(a),z=1+3.53*Math.sin(a);
    beamTo(g,[x,0.33,z],[x,0.66,z],plaster,0.025);
  }
  sign(g,'東京競馬場',0,1.43,-2.27,2.2,'#3d6955');
}}
];

// Merge static pieces by material after construction to reduce draw calls.
for(const spot of spots3){
  const make=spot.make;
  spot.make=root=>{
    make(root);
    root.updateMatrixWorld(true);
    const inv=root.matrixWorld.clone().invert(), byMat=new Map();
    root.traverse(o=>{
      if(!o.isMesh)return;
      let geo=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();
      for(const key of Object.keys(geo.attributes))
        if(!['position','normal','uv'].includes(key))geo.deleteAttribute(key);
      if(!geo.attributes.normal)geo.computeVertexNormals();
      if(!geo.attributes.uv)geo.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(geo.attributes.position.count*2),2));
      geo.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv,o.matrixWorld));
      const chamber=o.userData.chamber||'';
      const key=o.material.uuid+':'+chamber;
      if(!byMat.has(key))byMat.set(key,{mat:o.material,chamber,parts:[]});
      byMat.get(key).parts.push(geo);
    });
    root.clear();
    for(const {mat,chamber,parts} of byMat.values()){
      const geo=mergeGeometries(parts,false);
      parts.forEach(p=>p.dispose());
      if(!geo)continue;
      const mesh=new THREE.Mesh(geo,mat);
      mesh.castShadow=true;mesh.receiveShadow=true;
      if(chamber)mesh.userData.chamber=chamber;
      root.add(mesh);
    }
  };
}

// Short local guides remain available even when the remote guide files fail.
const guideRows={
 ndl:[
 ['国家图书馆 · 东京本馆','东京本馆位于永田町，主楼以连续的水平阳台和中央书库为特色。','馆内主要提供阅览与资料检索服务。入馆条件和开放安排请查阅官网。','永田町站 / 国会议事堂前站','约 1–2 小时'],
 ['国立図書館・東京本館','東京本館は永田町にあり、水平に連なるバルコニーが特徴です。','資料の閲覧や検索に利用できます。利用条件は公式サイトをご確認ください。','永田町駅 / 国会議事堂前駅','約1～2時間'],
 ['National library · Tokyo Main Library','The Tokyo Main Library in Nagatacho has continuous horizontal balconies around its central stacks.','Check the official website for access requirements and opening days before visiting.','Nagatacho / Kokkai-gijidomae Station','About 1–2 hours'],
 ['국립도서관 · 도쿄 본관','도쿄 본관은 나가타초에 있으며 수평으로 이어진 발코니가 특징입니다.','방문 전 공식 사이트에서 이용 조건과 개관일을 확인하세요.','나가타초역 / 콧카이기지도마에역','약 1~2시간'],
 ['राष्ट्रीय पुस्तकालय · टोक्यो','नागाताचो के मुख्य पुस्तकालय में लगातार क्षैतिज बालकनियाँ हैं।','जाने से पहले आधिकारिक वेबसाइट पर प्रवेश और समय देखें।','नागाताचो / कोक्काइ-गिजिदोमाए स्टेशन','लगभग 1–2 घंटे']],
 diet:[
 ['国会议事堂 · 中央塔 · 两院','国会议事堂由中央塔和两侧议院组成，正面左侧为众议院，右侧为参议院。','点击两翼可分别查看议院。参观安排请查询两院官网。','国会议事堂前站 / 永田町站','约 1 小时'],
 ['国会議事堂・中央塔・両院','正面から見て左が衆議院、右が参議院です。','両翼を選ぶと各院の案内を表示します。見学は公式サイトをご確認ください。','国会議事堂前駅 / 永田町駅','約1時間'],
 ['National Diet · Central tower · Two houses','Viewed from the front, the House of Representatives is on the left and the House of Councillors on the right.','Select either wing for its guide. Check the houses’ official websites for visitor arrangements.','Kokkai-gijidomae / Nagatacho Station','About 1 hour'],
 ['국회의사당 · 중앙탑 · 양원','정면에서 왼쪽은 중의원, 오른쪽은 참의원입니다.','각 건물을 선택해 안내를 보고 공식 사이트에서 견학 일정을 확인하세요.','콧카이기지도마에역 / 나가타초역','약 1시간'],
 ['राष्ट्रीय डाइट भवन · केंद्रीय मीनार','सामने से प्रतिनिधि सभा बाईं ओर और परिषद सभा दाईं ओर है।','दोनों भाग चुनकर जानकारी देखें और आधिकारिक वेबसाइट पर भ्रमण की व्यवस्था जाँचें।','कोक्काइ-गिजिदोमाए / नागाताचो स्टेशन','लगभग 1 घंटा']],
 shugiin:[
 ['众议院 · 国会议事堂左翼','从正面看，众议院位于国会议事堂中央塔的左侧。','观察石材立面和议院入口，参观须查询众议院官方安排。','国会议事堂前站 / 永田町站','约 1 小时'],
 ['衆議院・正面左側','衆議院は国会議事堂の中央塔に向かって左側です。','見学の案内は衆議院の公式サイトで確認してください。','国会議事堂前駅 / 永田町駅','約1時間'],
 ['House of Representatives · Left wing','The House of Representatives occupies the left wing when viewed from the front.','Check the House of Representatives website for tour arrangements.','Kokkai-gijidomae / Nagatacho Station','About 1 hour'],
 ['중의원 · 왼쪽 건물','정면에서 중앙탑 왼쪽이 중의원입니다.','견학은 중의원 공식 사이트에서 확인하세요.','콧카이기지도마에역 / 나가타초역','약 1시간'],
 ['प्रतिनिधि सभा · बायाँ भाग','सामने से केंद्रीय मीनार के बाईं ओर प्रतिनिधि सभा है।','भ्रमण के लिए सभा की आधिकारिक वेबसाइट देखें।','कोक्काइ-गिजिदोमाए / नागाताचो स्टेशन','लगभग 1 घंटा']],
 sangiin:[
 ['参议院 · 国会议事堂右翼','从正面看，参议院位于国会议事堂中央塔的右侧。','观察议院入口和对称的石材立面，参观安排请查询参议院官网。','国会议事堂前站 / 永田町站','约 1 小时'],
 ['参議院・正面右側','参議院は国会議事堂の中央塔に向かって右側です。','見学の案内は参議院の公式サイトで確認してください。','国会議事堂前駅 / 永田町駅','約1時間'],
 ['House of Councillors · Right wing','The House of Councillors occupies the right wing when viewed from the front.','Check the House of Councillors website for tour arrangements.','Kokkai-gijidomae / Nagatacho Station','About 1 hour'],
 ['참의원 · 오른쪽 건물','정면에서 중앙탑 오른쪽이 참의원입니다.','견학은 참의원 공식 사이트에서 확인하세요.','콧카이기지도마에역 / 나가타초역','약 1시간'],
 ['परिषद सभा · दायाँ भाग','सामने से केंद्रीय मीनार के दाईं ओर परिषद सभा है।','भ्रमण के लिए सभा की आधिकारिक वेबसाइट देखें।','कोक्काइ-गिजिदोमाए / नागाताचो स्टेशन','लगभग 1 घंटा']],
 gotokuji:[
 ['招财猫 · 三重塔 · 寺院','豪德寺是世田谷的禅寺，寺内供奉着许多招财猫。','沿林间参道走到佛殿，寻找猫像与三重塔。','宫之坂站','约 1 小时'],
 ['招き猫・三重塔・寺院','世田谷にある禅寺で、招き猫が並ぶ風景で知られています。','参道を歩き、招き猫と三重塔を見学しましょう。','宮の坂駅','約1時間'],
 ['Maneki-neko · Three-storey pagoda','A Zen temple in Setagaya known for its many beckoning cat figures.','Walk the wooded approach and look for the cats and pagoda.','Miyanosaka Station','About 1 hour'],
 ['마네키네코 · 삼층탑','세타가야의 선종 사찰로 고양이 장식으로 알려져 있습니다.','숲길을 따라 고양이와 삼층탑을 둘러보세요.','미야노사카역','약 1시간'],
 ['मानेकी-नेको · तीन मंज़िला पगोडा','सेतागाया का ज़ेन मंदिर अपनी बिल्ली की मूर्तियों के लिए जाना जाता है।','पेड़ों से घिरे रास्ते पर बिल्ली की मूर्तियाँ और पगोडा देखें।','मियानोसाका स्टेशन','लगभग 1 घंटा']],
 jindaiji:[
 ['古寺 · 荞麦面 · 林泉','深大寺坐落在调布的林地中，寺院周边有荞麦面店。','先参观山门与本堂，再到门前品尝荞麦面。','调布站 / 吉祥寺站乘巴士','约 2 小时'],
 ['古寺・そば・湧水','深大寺は調布の緑豊かな場所にある寺院です。','山門と本堂を巡り、門前でそばを味わいましょう。','調布駅 / 吉祥寺駅からバス','約2時間'],
 ['Historic temple · Soba · Woodland','Jindaiji stands in a wooded area of Chofu, surrounded by soba shops.','Visit the gate and main hall, then try soba on the approach.','Bus from Chofu or Kichijoji Station','About 2 hours'],
 ['고찰 · 소바 · 숲','진다이지는 조후의 숲에 자리한 사찰입니다.','산문과 본당을 둘러본 뒤 참배길에서 소바를 맛보세요.','조후역 / 기치조지역에서 버스','약 2시간'],
 ['प्राचीन मंदिर · सोबा · वन','जिंदाइजी चोफू के जंगल में स्थित है।','मुख्य भवन और द्वार देखें, फिर सोबा का स्वाद लें।','चोफू या किचिजोजी से बस','लगभग 2 घंटे']],
 shibamata:[
 ['雕刻山门 · 怀旧参道','柴又帝释天以木雕与传统门前街景闻名。','从柴又站沿商店街步行至寺门，细看木雕。','柴又站','约 1.5 小时'],
 ['木彫刻・門前町','柴又帝釈天は木彫刻と門前町で知られています。','柴又駅から参道を歩き、山門の彫刻を見学しましょう。','柴又駅','約1.5時間'],
 ['Wood carvings · Old shopping street','Shibamata Taishakuten is known for its carved wooden architecture and nostalgic approach.','Walk from Shibamata Station through the shops to the temple gate.','Shibamata Station','About 1.5 hours'],
 ['목조각 · 옛 상점가','시바마타 다이샤쿠텐은 목조각과 옛 참배길로 유명합니다.','역에서 상점가를 지나 사찰 문까지 걸어보세요.','시바마타역','약 1.5시간'],
 ['लकड़ी की नक्काशी · पुरानी गली','शिबामाता ताइशाकुतेन अपनी नक्काशी के लिए प्रसिद्ध है।','स्टेशन से दुकानों के बीच मंदिर के द्वार तक चलें।','शिबामाता स्टेशन','लगभग 1.5 घंटे']],
 edotokyo:[
 ['历史建筑 · 露天博物馆','建筑园保存和复原了东京历史上的住宅与商铺。','沿街区比较不同年代的屋顶、店面与住宅。','武藏小金井站转巴士','约半天'],
 ['歴史的建造物・野外博物館','江戸東京たてもの園では歴史的な建物を見学できます。','商家や住宅を巡り、時代ごとの建築を比べましょう。','武蔵小金井駅からバス','約半日'],
 ['Historic buildings · Open-air museum','The museum preserves and reconstructs historic buildings from Tokyo.','Explore the streets and compare the roofs, shops and homes.','Bus from Musashi-Koganei Station','About half a day'],
 ['역사 건축 · 야외 박물관','도쿄의 역사적 주택과 상점을 복원한 박물관입니다.','거리에서 시대별 지붕과 건물을 비교해 보세요.','무사시코가네이역에서 버스','약 반나절'],
 ['ऐतिहासिक भवन · खुला संग्रहालय','यहाँ टोक्यो के ऐतिहासिक घर और दुकानें पुनर्निर्मित हैं।','गलियों में अलग-अलग छतें और घर देखें।','मुसाशी-कोगानेई स्टेशन से बस','लगभग आधा दिन']],
 nakano:[
 ['动漫商场 · 拱廊','中野百老汇位于中野站北侧，是收藏品与动漫商店聚集的商场。','从太阳广场商店街走入百老汇，逐层逛小店。','中野站','约 2 小时'],
 ['サブカル・商店街','中野ブロードウェイは中野駅北側の商業施設です。','サンモール商店街から入り、各階の店を巡りましょう。','中野駅','約2時間'],
 ['Collectibles · Shopping arcade','Nakano Broadway is a shopping complex known for collectibles and anime stores.','Walk through Sun Mall and explore the shops on each floor.','Nakano Station','About 2 hours'],
 ['수집품 · 아케이드','나카노 브로드웨이는 애니메이션과 수집품 상점이 모인 상가입니다.','선몰 상점가를 지나 각 층을 둘러보세요.','나카노역','약 2시간'],
 ['संग्रहणीय वस्तुएँ · बाज़ार','नाकानो ब्रॉडवे में एनीमे और संग्रह की दुकानें हैं।','सन मॉल से होकर अलग-अलग मंज़िलों की दुकानें देखें।','नाकानो स्टेशन','लगभग 2 घंटे']],
 kasai:[
 ['玻璃穹顶 · 水族园','葛西临海水族园位于临海公园，以玻璃穹顶入口闻名。','参观水族展区，再沿公园步道眺望海湾。','葛西临海公园站','约 2–3 小时'],
 ['ガラスドーム・水族園','葛西臨海水族園はガラスのドームが目印です。','水族園を見学した後、公園から湾を眺めましょう。','葛西臨海公園駅','約2～3時間'],
 ['Glass dome · Aquarium','Kasai Rinkai Aquarium is distinguished by its glass dome in the seaside park.','Explore the exhibits, then walk toward the bay.','Kasai-Rinkai-Koen Station','About 2–3 hours'],
 ['유리 돔 · 수족원','가사이 임해 수족원은 공원의 유리 돔이 특징입니다.','전시를 본 뒤 공원에서 바다를 바라보세요.','가사이린카이코엔역','약 2~3시간'],
 ['काँच का गुंबद · एक्वेरियम','कसाई रिंकाई एक्वेरियम अपने काँच के गुंबद के लिए जाना जाता है।','प्रदर्शनी के बाद खाड़ी की ओर टहलें।','कसाई-रिंकाई-कोएन स्टेशन','लगभग 2–3 घंटे']],
 racecourse:[
 ['草地赛道 · 大看台','东京赛马场位于府中，拥有宽阔的赛道与看台。','从看台观察赛道弧线，出行前查询比赛日安排。','府中竞马正门前站','约 2 小时'],
 ['芝コース・スタンド','東京競馬場は府中にある競馬場です。','スタンドからコースを眺め、開催日程を確認しましょう。','府中競馬正門前駅','約2時間'],
 ['Turf course · Grandstand','Tokyo Racecourse is a large racing venue in Fuchu.','View the course from the grandstand and check the event calendar before visiting.','Fuchukeiba-seimommae Station','About 2 hours'],
 ['잔디 코스 · 관람석','도쿄 경마장은 후추에 있는 경마 시설입니다.','관람석에서 코스를 보고 방문 전 일정을 확인하세요.','후추케이바세이몬마에역','약 2시간'],
 ['घास का ट्रैक · दर्शक दीर्घा','टोक्यो रेसकोर्स फुचू में स्थित है।','दर्शक दीर्घा से ट्रैक देखें और पहले आयोजन का कार्यक्रम जाँचें।','फुचूकेइबा-सेइमोनमाए स्टेशन','लगभग 2 घंटे']]
};
export const extraInfo={zh:{},ja:{},en:{},ko:{},hi:{}};
export const extraMeta={zh:{},ja:{},en:{},ko:{},hi:{}};
for(const [id,rows] of Object.entries(guideRows)){
  ['zh','ja','en','ko','hi'].forEach((lang,i)=>{
    const [facts,hist,now,station,duration]=rows[i];
    extraInfo[lang][id]={facts,hist,now};
    extraMeta[lang][id]=[station, i===0?'建议停留 '+duration:duration];
  });
}
