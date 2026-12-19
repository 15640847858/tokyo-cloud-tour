import * as THREE from 'three';
import { M, ANIM, box, cyl, cone, sph, beam, cnv, std, texMat, glowMat, facadeTex, glassTex, signTex, hipRoof, tree, pinkTree, treeMat, people, blink, kawaraTex, paveTex, tor } from './builders.js';

// 第二批景点模块（builders.js 接近部署体积上限后拆分，index/audio 合并 spots+spots2）
export const spots2 = [

{id:'yanaka', name:'谷中银座', x:0, z:0, h:2.6, desc:'东京少有躲过战火的老街：170 米的商店街两旁挤着 60 多家小店，东头一座看日落的台阶「夕やけだんだん」，西头通向满是寺庙与猫的谷根千。先下台阶，再一路吃着メンチカツ慢慢逛。', make:g=>{
const plazaTex=cnv(256,256,(c,w,h)=>{ c.fillStyle='#b3a58d'; c.fillRect(0,0,w,h);
  for(let i=0;i<1600;i++){ c.fillStyle=`rgba(${90+Math.random()*60|0},${80+Math.random()*50|0},${60+Math.random()*40|0},0.12)`; c.fillRect(Math.random()*w, Math.random()*h, 2, 2); }
  c.strokeStyle='rgba(90,78,58,0.35)'; c.lineWidth=2;
  for(let x=0;x<=w;x+=64){ c.beginPath(); c.moveTo(x,0); c.lineTo(x,h); c.stroke(); }
  for(let y=0;y<=h;y+=64){ c.beginPath(); c.moveTo(0,y); c.lineTo(w,y); c.stroke(); } });
plazaTex.wrapS=plazaTex.wrapT=THREE.RepeatWrapping; plazaTex.repeat.set(3,2);
g.add(box(13,0.3,9.5, texMat(plazaTex,{roughness:1}), 0,0.15,0));
g.add(box(9.2,0.34,2.7, std({color:0x8d8578,roughness:1}), -0.6,0.17,0));
// —— 夕やけだんだん（东头台阶 + 观景平台 + 猫）——
const stp=new THREE.Group(); stp.position.set(0,0,-0.2); g.add(stp);
const stepM=std({color:0xa99f8d,roughness:1});
stp.add(box(1.1,1.0,4.3, stepM, 5.55,0.5,0));
for(let k=0;k<6;k++){ const sh=0.98-0.16*k; stp.add(box(0.26,sh,4.0, stepM, 4.86-0.26*k, sh/2, 0)); }
stp.add(beam(5.1,1.32,1.95, 3.55,0.42,1.95, M.steel, 0.035));
stp.add(beam(5.1,1.32,-1.95, 3.55,0.42,-1.95, M.steel, 0.035));
[-2.35,2.35].forEach(pz=>{ stp.add(box(0.7,0.42,0.55, std({color:0x9c4a38,roughness:1}), 5.5,1.2,pz)); stp.add(sph(0.3, M.park, 5.5,1.5,pz, 1,0.75,1)); });
function cat(x,y,z,cm){ const cg=new THREE.Group(); cg.position.set(x,y,z); cg.add(sph(0.11, cm, 0,0.07,0, 1,0.8,1.25)); cg.add(sph(0.075, cm, 0,0.16,0.1)); cg.add(cone(0.03,0.06, cm, -0.045,0.24,0.1, 4)); cg.add(cone(0.03,0.06, cm, 0.045,0.24,0.1, 4)); cg.add(beam(0,0.05,-0.13, 0,0.16,-0.24, cm, 0.02)); return cg; }
stp.add(cat(4.35,0.68,1.2, std({color:0xe8e2d4,roughness:0.9})));
stp.add(cat(5.55,1.0,-1.4, std({color:0x4a4038,roughness:0.9})));
people(stp,3,5.2,5.9,-1.2,1.2,1.0);
// —— 商店街入口牌坊 ——
const gate=new THREE.Group(); gate.position.set(3.35,0,0); g.add(gate);
gate.add(box(0.14,2.0,0.14, M.dark, 0,1.0,-1.55)); gate.add(box(0.14,2.0,0.14, M.dark, 0,1.0,1.55));
gate.add(box(0.1,0.12,3.4, M.dark, 0,2.02,0));
const gb=box(0.08,0.85,1.9, glowMat(signTex('谷中ぎんざ','#f7f1de','#2b2b2b',false)), 0,2.5,0); gate.add(gb);
const gr1=box(0.07,0.09,1.35, M.dark, 0,2.78,-0.5); gr1.rotation.x=0.62; gate.add(gr1);
const gr2=box(0.07,0.09,1.35, M.dark, 0,2.78,0.5); gr2.rotation.x=-0.62; gate.add(gr2);
// —— 两侧下町小店（独立门面 + 雨棚 + 招牌，越往西越旧）——
const shopNames=['肉のサトー','やなかしっぽや','谷中メンチ','ひみつ堂','肉のすずき','かき氷','猫の雑貨','せんべい','そば処','花や','八百屋','甘味処','惣菜や','雑貨みち'];
const awnCols=[0xb8503f,0x3f6d8e,0x4a7a4f,0xc7a23a,0x7a4a6d,0x546e7a];
const wallCols=['#cbb79a','#b09a7d','#d6cbb2','#a8b0ae','#c4a184','#bfae94'];
let sidx=0;
[-1,1].forEach(side=>{
  for(let i=0;i<7;i++){
    const sx=2.75-i*1.14, sz=side*2.15, wdt=0.95+((i*7+side*3)%3)*0.09, dep=1.35, hgt=(i%3===0)?1.28:0.92;
    const shop=new THREE.Group(); shop.position.set(sx,0,sz); shop.rotation.y=side>0?Math.PI:0; g.add(shop);
    shop.add(box(wdt,hgt,dep, texMat(facadeTex(wallCols[(i+ (side>0?3:0))%6])), 0,hgt/2,0));
    shop.add(hipRoof(wdt+0.18,0.3,dep+0.22, std({color:0x5d5648,roughness:1}), 0,hgt,0));
    const awn=box(wdt*0.92,0.05,0.62, std({color:awnCols[(i*2+(side>0?1:0))%6],roughness:0.85}), 0,0.72,dep/2+0.26); awn.rotation.x=0.28; shop.add(awn);
    shop.add(box(wdt*0.8,0.3,0.06, texMat(glassTex('#9fc6d8')), 0,0.36,dep/2+0.02));
    shop.add(box(wdt*0.86,0.34,0.07, glowMat(signTex(shopNames[sidx%shopNames.length],'#2f3a42','#f5eeda',false)), 0,1.02,dep/2+0.03));
    sidx++;
  }
});
// —— 街后老木屋民居 + 小寺 ——
const houseCols=['#8a6f52','#77613f','#93826a'];
[[-3.9,-3.6],[-2.2,-3.7],[-0.4,-3.6],[1.6,-3.7]].forEach((hp,hi2)=>{
  const hs=new THREE.Group(); hs.position.set(hp[0],0,hp[1]); g.add(hs);
  hs.add(box(1.5,0.95,1.3, texMat(facadeTex(houseCols[hi2%3])), 0,0.48,0));
  hs.add(hipRoof(1.7,0.42,1.5, std({color:0x4c463c,roughness:1}), 0,0.95,0));
  hs.add(sph(0.32, M.park, 0.85,0.3,0.5, 1,0.8,1));
});
const tmp=new THREE.Group(); tmp.position.set(4.7,0,-2.75); tmp.rotation.y=-0.25; g.add(tmp);
tmp.add(box(0.16,1.15,0.16, M.dark, -0.55,0.57,0)); tmp.add(box(0.16,1.15,0.16, M.dark, 0.55,0.57,0));
tmp.add(hipRoof(1.7,0.4,0.5, std({color:0x5f8575,roughness:0.7,metalness:0.25}), 0,1.15,0));
tmp.add(box(2.3,1.05,1.6, texMat(facadeTex('#ddd3ba')), 0,0.52,-1.15));
tmp.add(hipRoof(2.6,0.55,1.9, std({color:0x5f8575,roughness:0.7,metalness:0.25}), 0,1.05,-1.15));
g.add(tree(-5.6,-2.6,1.0,treeMat)); g.add(tree(5.9,2.9,0.9,treeMat));
// —— 根津神社千本鸟居小径（西南角）——
const nz=new THREE.Group(); nz.position.set(-4.7,0,3.4); nz.rotation.y=0.5; g.add(nz);
nz.add(sph(1.5, M.park, 0,0.1,0, 1.3,0.42,1.1));
for(let i=0;i<5;i++){ const a=i*0.42, tx=Math.sin(a)*1.15, tz=-Math.cos(a)*1.15+0.4, sc=1-i*0.09;
  const tg2=new THREE.Group(); tg2.position.set(tx,0.28,tz); tg2.rotation.y=a; tg2.scale.setScalar(sc); nz.add(tg2);
  const red=std({color:0xc73e24,roughness:0.6});
  tg2.add(cyl(0.045,0.055,0.8, red, -0.3,0,6)); tg2.add(cyl(0.045,0.055,0.8, red, 0.3,0,6));
  tg2.add(box(0.78,0.09,0.1, red, 0,0.82,0)); tg2.add(box(0.6,0.07,0.08, red, 0,0.62,0)); }
[[0.9,0.9],[-1.1,0.6],[0.2,1.25],[-0.7,-0.9],[1.2,-0.5]].forEach(bp=>{ nz.add(sph(0.2, std({color:[0xe56b9a,0xd94f3d,0xf2f0e6][Math.abs(bp[0]*10|0)%3],roughness:0.8}), bp[0],0.32,bp[1], 1,0.75,1)); });
// —— 谷中灵园一角（西北角，樱花树 + 墓石）——
const cm=new THREE.Group(); cm.position.set(-5.1,0,-3.5); g.add(cm);
for(let r2=0;r2<3;r2++) for(let c2=0;c2<4;c2++) cm.add(box(0.15,0.3+((r2+c2)%2)*0.08,0.09, M.grey, -0.75+c2*0.42, 0.32, -0.5+r2*0.45));
const pnk=tree(-0.2,-1.0,1.15,pinkTree); cm.add(pnk);
people(g,8,-2.8,2.6,-0.9,0.9,0.32);
} },
{id:'fuji', name:'富士山', x:0, z:0, h:6.3, desc:'日本最高峰（3,776 米）。从河口湖畔和新仓山眺望富士山，能看到山脊、雪线与湖面构成的景色。', make:g=>{
// 火山地形由山麓向峰顶收束，保留火口内壁与不规则雪线。
const hash=(x,z)=>{const n=Math.sin(x*127.1+z*311.7)*43758.5453;return n-Math.floor(n);};
const smooth=t=>t*t*(3-2*t);
const noise=(x,z)=>{
 const ix=Math.floor(x),iz=Math.floor(z),u=smooth(x-ix),v=smooth(z-iz);
 const a=hash(ix,iz)*(1-u)+hash(ix+1,iz)*u,b=hash(ix,iz+1)*(1-u)+hash(ix+1,iz+1)*u;
 return a*(1-v)+b*v;
};
const terrainTex=cnv(512,512,(c,w,h)=>{
 c.fillStyle='#70805a';c.fillRect(0,0,w,h);
 for(let i=0;i<18000;i++){
  const x=hash(i,3)*w,z=hash(i,8)*h,v=hash(i,15);
  c.fillStyle=v>.5?'rgba(183,183,131,.23)':'rgba(48,70,43,.23)';
  c.fillRect(x,z,1+v*2,1+v*2);
 }
});
terrainTex.colorSpace=THREE.SRGBColorSpace;
g.add(box(26,0.28,21,texMat(terrainTex,{roughness:1}),0,0.14,-1.5));
// 宽阔的非对称山麓、平缓火口缘与向外延伸的侵蚀沟。
const N=224,R=112,innerRings=10,positions=[],colors=[],indices=[];
const forest=new THREE.Color(0x526b4c),soil=new THREE.Color(0x827767),rock=new THREE.Color(0x77736e);
const darkRock=new THREE.Color(0x514f4d),snow=new THREE.Color(0xe5ebee),ice=new THREE.Color(0xb9cad5),col=new THREE.Color(),snowCol=new THREE.Color();
function rimSize(a){return [1.03+0.045*Math.sin(3*a+0.4),0.72+0.025*Math.sin(5*a)];}
function surface(a,u){
 const cs=Math.cos(a),sn=Math.sin(a),rim=rimSize(a);
 const edgeX=11.8*(1+0.016*Math.sin(3*a+0.8)+0.012*Math.sin(7*a));
 const edgeZ=7.35-0.95*sn;
 const x=cs*(rim[0]+(edgeX-rim[0])*u),z=sn*(rim[1]+(edgeZ-rim[1])*u);
 const fade=Math.sin(Math.PI*u);
 // 沟谷沿坡面延伸，低频变化控制山脊宽度。
 const v1=noise(cs*12+u*0.9+21,sn*12+u*0.7+21);
 const v2=noise(cs*27-u*1.4+51,sn*27+u*1.3+51);
 const ridge=(v1-0.5)*0.32+(v2-0.5)*0.13;
 let y=5.55*Math.pow(1-u,1.58)+ridge*fade;
 y+=(noise(x*1.8,z*1.8)-0.5)*0.055*fade;
 const crater=Math.exp(-((x-3.8)*(x-3.8)/1.8+(z-2.2)*(z-2.2)/1.2));
 y-=0.34*crater*fade;
 return {x,z,y:Math.max(0,y),ridge};
}
for(let j=0;j<=R;j++){
 for(let i=0;i<N;i++){
  const a=i/N*Math.PI*2,cs=Math.cos(a),sn=Math.sin(a);
  let x,z,y,ridge=0;
  if(j<=innerRings){
   const q=j/innerRings,rim=rimSize(a);
   x=cs*rim[0]*q;z=sn*rim[1]*q;
   y=5.22+0.33*smooth(q)+0.025*Math.sin(a*3+0.5)*q;
  }else{
   const u=(j-innerRings)/(R-innerRings),p=surface(a,u);
   x=p.x;z=p.z;y=p.y+0.025*Math.sin(a*3+0.5)*(1-u);ridge=p.ridge;
  }
  positions.push(x,0.30+Math.max(0,y),z-2.8);
  const grain=noise(x*3.2,z*3.2),patch=noise(x*0.7,z*0.7);
  col.copy(forest).lerp(soil,Math.min(1,Math.max(0,(y-0.28)/1.0)));
  col.lerp(rock,Math.min(1,Math.max(0,(y-0.85)/1.8)));
  col.lerp(darkRock,Math.max(0,(patch-0.43)*0.42-ridge*0.25));
  col.multiplyScalar(0.92+grain*0.13);
  // 雪沿背风沟谷下伸，避免环形等高雪帽。
  const snowline=3.62+0.28*Math.sin(a*3+0.7)+ridge*1.8+(patch-0.5)*0.22;
  const cover=smooth(Math.min(1,Math.max(0,(y-snowline)/0.14)));
  snowCol.copy(ice).lerp(snow,0.72+0.23*grain);col.lerp(snowCol,cover);
  if(j<innerRings*0.75) col.lerp(darkRock,0.3);
  colors.push(col.r,col.g,col.b);
  if(j<R){const k=j*N+i,kn=j*N+(i+1)%N;indices.push(k,kn,k+N,kn,kn+N,k+N);}
 }
}
const geo=new THREE.BufferGeometry();geo.setIndex(indices);
geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
geo.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));geo.computeVertexNormals();
const mountain=new THREE.Mesh(geo,std({vertexColors:true,roughness:0.97}));
mountain.castShadow=true;mountain.receiveShadow=true;g.add(mountain);
// 河口湖的浅色岸线与水面。
const shore=cyl(1,1,0.08,std({color:0x96917b,roughness:1}),3.4,6.6,48);
shore.scale.set(5.6,1,2.35);shore.position.y=0.31;g.add(shore);
const waterTex=cnv(512,256,(c,w,h)=>{
 const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#7295a7');gr.addColorStop(0.5,'#557f96');gr.addColorStop(1,'#3e6b82');
 c.fillStyle=gr;c.fillRect(0,0,w,h);
 for(let i=0;i<2400;i++){
  c.fillStyle=i%3?'rgba(202,224,229,.17)':'rgba(31,67,83,.18)';
  c.fillRect(hash(i,29)*w,hash(i,31)*h,2+hash(i,37)*14,1);
 }
});
waterTex.colorSpace=THREE.SRGBColorSpace;
const lake=cyl(1,1,0.06,texMat(waterTex,{roughness:0.22,metalness:0.24}),3.4,6.6,48);
lake.scale.set(5.4,1,2.2);lake.position.y=0.38;g.add(lake);
// 新仓山五重塔的红柱、白墙与翘檐。
const pg=new THREE.Group();pg.position.set(-7.6,0.3,5.4);g.add(pg);
pg.add(cone(2.3,1.1,std({color:0x55703f,roughness:1}),0,0,16,0.55));
const vermilion=std({color:0x9b3828,roughness:0.7}),tile=std({color:0x405260,roughness:0.83});
for(let i=0;i<5;i++){
 const w=1.08-i*0.13,y=1.35+i*0.52;
 pg.add(box(w,0.39,w,M.white,0,y,0));
 for(const x of [-1,1]) for(const z of [-1,1])
  pg.add(box(0.07,0.41,0.07,vermilion,x*w/2,y,z*w/2));
 pg.add(box(w+0.16,0.08,w+0.16,vermilion,0,y+0.19,0));
 pg.add(hipRoof(w+0.4,0.19,w+0.4,tile,0,y+0.22,0));
}
const sp=cyl(0.025,0.045,0.65,M.gold,0,0,8);sp.position.y=4.2;pg.add(sp);
pg.add(tree(1.6,0.8,0.95,pinkTree));pg.add(tree(-1.7,0.5,0.85,pinkTree));pg.add(tree(0.9,-1.2,0.8,pinkTree));
[[-4.5,4.6],[-3.2,5.6],[-5.6,6.2],[-2.2,4.2]].forEach(q=>{
 g.add(box(0.95,0.55,0.8,M.white,q[0],0.6,q[1]));g.add(hipRoof(1.15,0.4,1,tile,q[0],0.88,q[1]));
});
// 山麓林带采用实例化，避免大量独立绘制。
const treeGeo=new THREE.ConeGeometry(1,1,7),trees=new THREE.InstancedMesh(treeGeo,
 std({color:0xffffff,roughness:1}),180);
const dummy=new THREE.Object3D(),forestColors=[0x455f3d,0x536c46,0x62774b,0x465d42];
let count=0;
for(let i=0;i<600&&count<180;i++){
 const a=hash(i,41)*Math.PI*2,u=0.82+hash(i,42)*0.18,p=surface(a,u);
 const x=p.x,z=p.z-2.8;
 // 留出湖岸、五重塔和前景铁路。
 if(z>3.1 || Math.abs(x)>12.5 || z< -11.6) continue;
 const h=0.24+hash(i,43)*0.4;
 dummy.position.set(x,0.30+p.y+h/2,z);dummy.scale.set(h*0.28,h,h*0.28);dummy.updateMatrix();
 trees.setMatrixAt(count,dummy.matrix);trees.setColorAt(count,new THREE.Color(forestColors[i%4]));count++;
}
trees.count=count;g.add(trees);
g.add(box(17,0.07,0.75,M.dark,-0.5,0.32,7.7));
const ft=new THREE.Group();ft.add(box(1.5,0.58,0.6,M.red,-0.8,0.3,0));
ft.add(box(1.5,0.58,0.6,M.white,0.8,0.3,0));ft.add(box(3.1,0.16,0.5,M.grey,0,0.66,0));
ft.position.set(0,0.4,7.7);g.add(ft);ANIM.push(t=>{ft.position.x=Math.sin(t*0.14)*6.2;});
// 透明薄云用柔边贴图，避开山顶。
const cloudTex=cnv(256,64,(c,w,h)=>{
 const gr=c.createRadialGradient(w/2,h/2,2,w/2,h/2,w/2);
 gr.addColorStop(0,'rgba(246,249,252,.75)');gr.addColorStop(1,'rgba(246,249,252,0)');
 c.fillStyle=gr;c.fillRect(0,0,w,h);
});
const cloudMat=new THREE.SpriteMaterial({map:cloudTex,transparent:true,opacity:0.45,depthWrite:false});
for(let i=0;i<3;i++){
 const cloud=new THREE.Sprite(cloudMat);cloud.position.set(-7+i*6,8.7+i*0.22,-4-i*0.5);
 cloud.scale.set(4.8+i,0.55,1);g.add(cloud);
}
} },

{id:'kamakura', name:'镰仓高校前', x:0, z:0, h:5, desc:'《灌篮高手》片头那个面朝大海的铁路道口——县立镰仓高校门前、江之岛电铁镰仓高校前站旁。位于东京西南约 55 公里处，地图上为示意位置。', make:g=>{
  g.add(box(22,0.35,14, std({color:0x8a9a72,roughness:1}), 0,0.17,0));
  g.add(box(22,0.5,3.6, std({color:0x2f6db0,roughness:0.25,metalness:0.15}), 0,0.28,5.2));
  g.add(box(22,0.14,0.5, std({color:0xf4f1e4,roughness:0.6}), 0,0.5,3.3));
  g.add(box(22,0.4,1.4, std({color:0xdcc79c,roughness:1}), 0,0.2,2.6));
  g.add(box(22,0.07,2.2, std({color:0x3c4148,roughness:0.9}), 0,0.4,0.8));
  g.add(box(22,0.02,0.14, std({color:0xf5f5f5}), 0,0.45,0.8));
  g.add(box(22,0.12,1.7, std({color:0x8d8d84,roughness:1}), 0,0.41,-1.1));
  for(let x=-10.5;x<=10.5;x+=1.05) g.add(box(0.32,0.05,1.3, std({color:0x4a3a28,roughness:1}), x,0.49,-1.1));
  const railM=std({color:0xb9c0c7,roughness:0.35,metalness:0.8});
  g.add(box(22,0.09,0.07, railM, 0,0.55,-1.45)); g.add(box(22,0.09,0.07, railM, 0,0.55,-0.75));
  const poleM=std({color:0x3a3f45,roughness:0.7,metalness:0.4});
  [-8,-2.5,3,8.5].forEach(x=>{ const p=cyl(0.05,0.06,2.6, poleM, x,-1.95); p.position.y=0.35+1.3; g.add(p); });
  g.add(beam(-8,3.3,-1.95, 8.5,3.3,-1.95, poleM, 0.015));
  const sg=new THREE.Group(); sg.position.set(0,1.06,-4.35); sg.rotation.x=0.21; g.add(sg);
  sg.add(box(3.0,0.1,5.6, std({color:0x42464e,roughness:0.95}), 0,0,0));
  sg.add(box(0.16,0.11,5.6, std({color:0xf5f5f5}), -1.32,0,0)); sg.add(box(0.16,0.11,5.6, std({color:0xf5f5f5}), 1.32,0,0));
  const wallM=std({color:0x7b7568,roughness:1});
  sg.add(box(0.45,1.0,5.6, wallM, -1.95,-0.25,0)); sg.add(box(0.45,1.0,5.6, wallM, 1.95,-0.25,0));
  g.add(box(3.0,0.1,2.3, std({color:0x42464e,roughness:0.95}), 0,0.47,-0.8));
  const yelM=std({color:0xf7c948,roughness:0.6});
  function xsignal(x,z){
    const p=cyl(0.045,0.05,1.9, poleM, x,z); p.position.y=0.45+0.95; g.add(p);
    const b1=box(0.62,0.11,0.04, yelM, x,2.55,z); b1.rotation.z=0.7; g.add(b1);
    const b2=box(0.62,0.11,0.04, yelM, x,2.55,z); b2.rotation.z=-0.7; g.add(b2);
    const m1=std({color:0xff3333, emissive:0xff2222, emissiveIntensity:1.2, roughness:0.4}); blink(m1);
    g.add(sph(0.075, m1, x,2.2,z+0.06));
    const m2=std({color:0x551111, emissive:0xff2222, emissiveIntensity:0.15, roughness:0.4});
    ANIM.push(t=>{ const on=Math.sin(t*2.4)<=0; m2.color.setHex(on?0xff3333:0x551111); m2.emissiveIntensity=on?1.2:0.15; });
    g.add(sph(0.075, m2, x,2.2,z-0.14));
  }
  xsignal(1.95,-1.8); xsignal(-1.95,-0.35);
  g.add(beam(2.1,1.2,-0.5, 0.7,2.0,-0.5, std({color:0xf0f0f0,roughness:0.5}), 0.05));
  g.add(beam(0.7,2.0,-0.5, 0.35,2.14,-0.5, std({color:0xd23b2e,roughness:0.5}), 0.05));
  g.add(beam(-2.1,1.2,-1.7, -0.7,2.0,-1.7, std({color:0xf0f0f0,roughness:0.5}), 0.05));
  g.add(beam(-0.7,2.0,-1.7, -0.35,2.14,-1.7, std({color:0xd23b2e,roughness:0.5}), 0.05));
  g.add(box(6.5,0.8,4.5, wallM, 6.3,0.4,-4.2));
  g.add(box(5.6,2.4,2.4, std({color:0xf2f0e8,roughness:0.85}), 6.3,2.0,-4.4));
  g.add(box(5.9,0.18,2.7, std({color:0x5b7186,roughness:0.7}), 6.3,3.3,-4.4));
  const winM=std({color:0x33506b,roughness:0.3,metalness:0.3});
  g.add(box(5.0,0.5,0.06, winM, 6.3,1.7,-3.17)); g.add(box(5.0,0.5,0.06, winM, 6.3,2.6,-3.17));
  const gateS=texMat(signTex('鎌倉高校','#1f3a93','#ffffff',false));
  const gp1=cyl(0.05,0.05,1.7, poleM, 2.3,-6.3); gp1.position.y=0.35+0.85; g.add(gp1);
  const gp2=cyl(0.05,0.05,1.7, poleM, 4.1,-6.3); gp2.position.y=0.35+0.85; g.add(gp2);
  const gsign=new THREE.Mesh(new THREE.BoxGeometry(1.9,0.55,0.08), gateS); gsign.position.set(3.2,1.95,-6.3); g.add(gsign);
  g.add(box(5.2,0.45,1.7, std({color:0x9aa0a3,roughness:0.9}), -6.2,0.57,-1.1));
  g.add(box(1.7,1.5,1.5, std({color:0xefe6cf,roughness:0.9}), -8.6,1.1,-1.1));
  g.add(hipRoof(2.0,0.55,1.8, texMat(kawaraTex()), -8.6, 1.85, -1.1));
  [-7.6,-6.2,-4.8].forEach(x=>{ const p=cyl(0.04,0.04,1.6, poleM, x,-1.75); p.position.y=0.8+0.8; g.add(p); });
  g.add(box(3.6,0.1,1.6, std({color:0x5b7186,roughness:0.7}), -6.2,2.45,-1.4));
  const staS=texMat(signTex('鎌倉高校前','#0d7a4f','#ffffff',false));
  const ssign=new THREE.Mesh(new THREE.BoxGeometry(1.6,0.5,0.07), staS); ssign.position.set(-6.2,1.95,-0.35); g.add(ssign);
  const eno=new THREE.Group(); g.add(eno);
  [-1.85,1.85].forEach(cx=>{
    const car=new THREE.Group(); car.position.set(cx,0,-1.1); eno.add(car);
    car.add(box(0.9,0.3,1.1, std({color:0x22262a}), -1.1,0.68,0)); car.add(box(0.9,0.3,1.1, std({color:0x22262a}), 1.1,0.68,0));
    car.add(box(3.52,0.5,1.47, std({color:0x2e7d4f,roughness:0.5}), 0,0.85,0));
    car.add(box(3.5,0.95,1.45, std({color:0xe9e2c4,roughness:0.5}), 0,1.55,0));
    car.add(box(3.54,0.42,1.49, std({color:0x2c4256,roughness:0.25,metalness:0.4}), 0,1.66,0));
    car.add(box(3.3,0.14,1.3, std({color:0x8f979e,roughness:0.6}), 0,2.12,0));
  });
  ANIM.push(t=>{ eno.position.x=-15+((t*0.85)%32); });
  const carW=new THREE.Group(); carW.position.set(0,0,0.45); g.add(carW);
  carW.add(box(1.5,0.42,0.75, std({color:0xf5f5f5,roughness:0.4}), 0,0.68,0));
  carW.add(box(0.85,0.34,0.7, std({color:0xdfe9f2,roughness:0.3}), -0.05,1.05,0));
  ANIM.push(t=>{ carW.position.x=12.5-((t*0.7)%27); });
  const isl=cone(1.7,0.9, std({color:0x5d7d4a,roughness:1}), -7.6,5.4, 12, 0.95); g.add(isl);
  const tw=cyl(0.05,0.09,1.5, std({color:0xf0f0f0,roughness:0.5}), -7.6,5.4); tw.position.y=1.35; g.add(tw);
  g.add(sph(0.15, std({color:0xfff2c8, emissive:0xffdf8a, emissiveIntensity:0.7}), -7.6,2.2,5.4));
  people(g,5, 1.7,2.7, -0.1,0.6, 0.5);
  people(g,3, -2.7,-1.9, -0.1,0.5, 0.5);
  people(g,2, 0.7,1.3, -3.6,-2.8, 1.25);
  g.add(tree(9.4,-6.3,1.1)); g.add(tree(-9.8,-5.4,1.0)); g.add(tree(-4.6,-6.5,0.9));
 } },
{id:'ghibli', name:'三鹰之森吉卜力美术馆', x:0, z:0, h:3.2, desc:'宫崎骏亲自设计的美术馆，藏在井之头公园的绿荫里：彩色拼布外墙、旋转楼梯、屋顶花园里站着天空之城的机器人兵。完全预约制，现场买不到票。', make:g=>{
g.add(box(11.5,0.3,10, std({color:0x7aa763,roughness:1}), 0,0.15,0));
const pond=sph(1.5, M.water, -4.2,0.3,3.4, 1.25,0.1,0.9); g.add(pond);
g.add(box(4.5,0.06,1.1, std({color:0xd8cbb2,roughness:1}), 0.6,0.32,2.6));
const cream=texMat(facadeTex('#f3e5cf'));
const mus=new THREE.Group(); mus.position.set(0.5,0.3,-1.0); g.add(mus);
mus.add(box(4.6,1.5,3.2, cream, 0,0.75,0));
mus.add(box(3.9,1.25,2.7, cream, -0.2,2.1,0));
const patchC=['#e8a2b4','#f2d38a','#a8c8a0','#9db8d6'];
patchC.forEach((c,i)=>mus.add(box(0.85,1.0,0.06, std({color:c,roughness:0.85}), -1.7+i*1.05,0.8,1.63)));
[[2.0,0.9],[-1.2,2.15],[0.6,2.15]].forEach(w=>mus.add(box(0.5,0.62,0.06, std({color:0xffca7a,emissive:0xcf8a2e,emissiveIntensity:0.55,roughness:0.4}), w[0],w[1],1.38)));
const twr=cyl(0.85,0.95,2.7, cream, -2.6,0,14); mus.add(twr);
mus.add(cone(1.15,0.8, texMat(kawaraTex()), -2.6,0,12,3.1));
const st=cyl(0.55,0.62,3.6, std({color:0xe6d7bd,roughness:0.9}), 2.65,0,12); mus.add(st);
for(let k=0;k<5;k++){ const sb=box(0.5,0.09,0.34, M.dark, 2.65+Math.cos(k*1.15)*0.72, 0.6+k*0.55, Math.sin(k*1.15)*0.72); sb.rotation.y=-k*1.15; mus.add(sb); }
mus.add(cone(0.8,0.6, texMat(kawaraTex()), 2.65,0,10,3.9));
mus.add(hipRoof(4.9,0.75,3.5, texMat(kawaraTex()), 0,1.5,0));
mus.add(box(3.4,0.14,2.2, std({color:0x6f9a58,roughness:1}), -0.2,2.8,0));
const botM=std({color:0x59614f,roughness:0.55,metalness:0.45});
const bot=new THREE.Group(); bot.position.set(-0.7,2.87,-0.3); mus.add(bot);
bot.add(box(0.16,0.62,0.2, botM, -0.16,0.31,0)); bot.add(box(0.16,0.62,0.2, botM, 0.16,0.31,0));
bot.add(box(0.56,0.78,0.34, botM, 0,0.98,0));
const armL=box(0.13,1.05,0.16, botM, -0.48,0.85,0); armL.rotation.z=0.16; bot.add(armL);
const armR=box(0.13,1.05,0.16, botM, 0.48,0.85,0); armR.rotation.z=-0.16; bot.add(armR);
bot.add(box(0.36,0.34,0.32, botM, 0,1.56,0));
bot.add(box(0.6,0.3,0.1, glowMat(signTex('ジブリ美術館','#5b4636','#ffe9b0',false)), 0,2.05,1.78));
const booth=new THREE.Group(); booth.position.set(2.2,0.3,2.4); g.add(booth);
booth.add(box(1.15,1.15,0.9, std({color:0xe9dcc0,roughness:0.9}), 0,0.57,0));
booth.add(box(0.7,0.6,0.06, M.dark, 0,0.68,0.47));
const toto=sph(0.26, std({color:0x5d707e,roughness:0.8}), 0,0.66,0.44, 1,1.1,0.4); booth.add(toto);
booth.add(hipRoof(1.4,0.4,1.1, texMat(kawaraTex()), 0,1.15,0));
const cafe=new THREE.Group(); cafe.position.set(-3.4,0.3,0.9); g.add(cafe);
cafe.add(box(2.3,1.1,1.9, M.white, 0,0.55,0));
cafe.add(hipRoof(2.6,0.6,2.2, std({color:0xd97c2e,roughness:0.8}), 0,1.1,0));
cafe.add(box(1.5,0.34,0.08, glowMat(signTex('麦わらぼうし','#7c2d12','#fff7e0',false)), 0,0.95,0.97));
[-1.9,1.9].forEach(x=>mus.add(box(0.28,0.8,0.1, std({color:0x4d7c43,roughness:1}), x,1.1,1.64)));
g.add(tree(-4.6,-3.4,1.15)); g.add(tree(4.9,-3.8,1.05)); g.add(tree(4.4,3.6,0.95,pinkTree)); g.add(tree(-5.0,0.4,1.0)); g.add(tree(2.8,-4.3,0.9));
people(g,7,-2.5,3.5,1.8,3.2,0.32);
} },
{id:'kasukabe', name:'春日部', x:0, z:0, h:3.4, desc:'《蜡笔小新》的故乡：春日部站东口有野原一家铜像，站前的伊藤洋华堂就是动画里「佐藤九日堂」的原型，还有一座能参观的「地下神殿」防洪设施。', make:g=>{
g.add(box(11.5,0.3,10, texMat(paveTex(),{roughness:1}), 0,0.15,0));
const store=new THREE.Group(); store.position.set(-1.4,0.3,-2.4); g.add(store);
store.add(box(6.6,3.3,3.4, texMat(facadeTex('#eef0f2')), 0,1.65,0));
store.add(box(6.7,0.5,3.5, std({color:0x2456a6,roughness:0.6}), 0,3.5,0));
store.add(box(6.7,0.16,3.5, std({color:0xd23b3b,roughness:0.6}), 0,3.2,0));
store.add(box(3.6,0.62,0.1, glowMat(signTex('イトーヨーカドー','#ffffff','#d23b3b',false)), 0,2.6,1.73));
store.add(box(2.6,0.9,0.08, M.glass, 0,0.5,1.73));
const stn=new THREE.Group(); stn.position.set(1.6,0.3,3.1); g.add(stn);
stn.add(box(5.8,1.35,1.7, texMat(facadeTex('#e8e2d4')), 0,0.67,0));
stn.add(box(2.2,0.55,0.1, glowMat(signTex('春日部駅','#1f3a5f','#ffffff',false)), 0,1.05,0.87));
stn.add(box(8.6,0.22,1.15, M.grey, 0,1.62,-0.4));
[-3.6,-1.2,1.2,3.6].forEach(x=>stn.add(box(0.18,1.5,0.18, M.grey, x,0.75,-0.4)));
const train=new THREE.Group(); train.position.set(-3.2,1.78,2.7); g.add(train);
for(let cix=0;cix<3;cix++){ const car=new THREE.Group(); car.position.x=cix*1.55; train.add(car);
  car.add(box(1.45,0.62,0.85, M.white, 0,0.31,0));
  car.add(box(1.45,0.14,0.87, std({color:0x2456a6,roughness:0.5}), 0,0.5,0));
  car.add(box(1.45,0.1,0.87, std({color:0xd23b3b,roughness:0.5}), 0,0.13,0)); }
ANIM.push(t=>{ train.position.x=-3.4+((t*0.55)%7.4); });
const bz=std({color:0x8a6b34,roughness:0.38,metalness:0.65});
const stat=new THREE.Group(); stat.position.set(2.9,0.3,0.7); g.add(stat);
stat.add(box(0.95,0.42,0.6, M.grey, 0,0.21,0));
stat.add(sph(0.17, bz, -0.2,0.78,0, 1,1.15,1)); stat.add(box(0.3,0.4,0.2, bz, -0.2,0.5,0));
stat.add(sph(0.13, bz, 0.22,0.68,0, 1,1.1,1)); stat.add(box(0.22,0.28,0.16, bz, 0.22,0.44,0));
const house=new THREE.Group(); house.position.set(-4.5,0.3,2.6); g.add(house);
house.add(box(2.0,1.25,1.7, texMat(facadeTex('#f6e8d8')), 0,0.62,0));
house.add(hipRoof(2.3,0.6,2.0, std({color:0xb34a3a,roughness:0.85}), 0,1.25,0));
house.add(box(0.6,0.85,0.06, std({color:0x7a5230,roughness:0.9}), 0.3,0.42,0.87));
[[-3.4,0.9],[0.4,0.9],[4.3,-0.9]].forEach((sp2,ix)=>{ g.add(box(1.15,0.95+ix*0.14,1.0, texMat(facadeTex(['#e9eef2','#f3e9d2','#e6f0e6'][ix])), sp2[0],0.62,sp2[1])); g.add(hipRoof(1.35,0.32,1.2, texMat(kawaraTex()), sp2[0],1.12+ix*0.14,sp2[1])); });
g.add(tree(5.0,-3.6,0.95)); g.add(tree(-5.2,-0.6,1.0)); g.add(tree(4.8,1.8,0.9,pinkTree));
people(g,9,-3.5,4.2,-0.6,1.6,0.32);
} },
{id:'kichijoji', name:'吉祥寺', x:0, z:0, h:2.8, desc:'东京人最想住的街区：井之头公园的天鹅船、SUNROAD 商店街、口琴横丁的小酒馆巷，也是去吉卜力美术馆的门户站。', make:g=>{
g.add(box(11.5,0.3,10, std({color:0x74a75e,roughness:1}), 0,0.15,0));
const pond=sph(2.3, M.water, -1.8,0.3,2.6, 1.35,0.09,0.95); g.add(pond);
function swan(x,z,ry){ const sw=new THREE.Group(); sw.position.set(x,0.42,z); sw.rotation.y=ry; g.add(sw);
  sw.add(sph(0.34, M.white, 0,0,0, 1.35,0.55,0.85));
  const n1=cyl(0.045,0.05,0.42, M.white, 0.3,0,8); n1.position.y=0.28; n1.rotation.z=-0.5; sw.add(n1);
  sw.add(sph(0.1, M.white, 0.44,0.5,0, 1,0.9,0.9));
  const bk=cone(0.05,0.14, std({color:0xe8862e,roughness:0.7}), 0.55,0,6); bk.rotation.z=-1.5; bk.position.y=0.48; sw.add(bk); }
swan(-2.4,2.2,0.6); swan(-0.9,3.3,-0.9);
const stn=new THREE.Group(); stn.position.set(0.8,0.3,-4.1); g.add(stn);
stn.add(box(6.2,1.5,1.5, texMat(facadeTex('#e9e2d2')), 0,0.75,0));
stn.add(box(2.4,0.55,0.1, glowMat(signTex('吉祥寺駅','#14532d','#ffffff',false)), 0,1.1,0.77));
const sun=new THREE.Group(); sun.position.set(-2.9,0.3,-1.5); sun.rotation.y=0.12; g.add(sun);
[-1,1].forEach(sd=>{ for(let i=0;i<4;i++) sun.add(box(0.95,0.95,0.9, texMat(facadeTex(['#f2e3c8','#dce9f2','#f6d9d2','#e6f0da'][i])), sd*0.85,0.47,-1.5+i*1.0)); });
sun.add(box(0.14,0.1,4.2, std({color:0x9fd8e8,roughness:0.25,metalness:0.3}), 0,1.32,0));
sun.add(box(1.9,0.5,0.1, glowMat(signTex('サンロード','#7c2d12','#ffe9b0',false)), 0,0.95,2.16));
const yok=new THREE.Group(); yok.position.set(3.3,0.3,-0.9); yok.rotation.y=-0.35; g.add(yok);
for(let i=0;i<4;i++){ yok.add(box(0.8,0.85+((i*7)%3)*0.1,0.75, texMat(facadeTex(['#e8dcc4','#d8e2ea','#efe0cc','#e2d8ea'][i])), -1.2+i*0.82,0.42,0.5)); yok.add(box(0.8,0.85,0.75, texMat(facadeTex('#e5ddcf')), -1.2+i*0.82,0.42,-0.55)); }
[[-0.8,0],[0.1,0],[1.0,0]].forEach(l=>{ const lt=sph(0.11, std({color:0xd23b3b,emissive:0xa01818,emissiveIntensity:0.8,roughness:0.5}), l[0],1.15,0, 1,1.25,1); yok.add(lt); });
yok.add(box(1.6,0.4,0.08, glowMat(signTex('ハーモニカ横丁','#5b2100','#ffd9a0',false)), 0,0.9,0.95));
g.add(tree(-4.9,3.9,1.1)); g.add(tree(3.4,4.2,1.0,pinkTree)); g.add(tree(5.1,2.4,0.95)); g.add(tree(-5.2,-0.4,1.0)); g.add(tree(1.8,-3.0,0.85));
people(g,8,-3.8,4.0,-2.6,1.4,0.32);
} },
{id:'teamlab', name:'teamLab Planets', x:0, z:0, h:3.5, desc:'把身体浸进光影与水面之中，体验沉浸式数字艺术。', make:g=>{
// 浅石墨色金属外墙，保留展馆的暗色工业外观。
const wallTex=cnv(512,256,(c,w,h)=>{
  c.fillStyle='#40515e';c.fillRect(0,0,w,h);
  for(let x=0;x<w;x+=32){
    c.fillStyle=x%64?'#394a57':'#435560';c.fillRect(x+2,0,29,h);
    c.fillStyle='rgba(172,198,212,.22)';c.fillRect(x+2,0,2,h);
    c.fillStyle='rgba(16,28,39,.42)';c.fillRect(x+30,0,2,h);
  }
  c.fillStyle='rgba(180,198,205,.16)';c.fillRect(0,120,w,2);
});
wallTex.colorSpace=THREE.SRGBColorSpace;
const cladding=texMat(wallTex,{roughness:0.72,metalness:0.18});
const trim=std({color:0x667984,roughness:0.56,metalness:0.32});
const roof=std({color:0x344752,roughness:0.8,metalness:0.12});
const glass=std({color:0x527888,roughness:0.22,metalness:0.3,emissive:0x234857,emissiveIntensity:0.22});
const led=std({color:0x8ad8df,emissive:0x58aebb,emissiveIntensity:0.38,roughness:0.4});
g.add(box(11.5,0.3,10,std({color:0x61707a,roughness:0.92}),0,0.15,0));
const pool=box(7.6,0.10,4.6,std({color:0x367b89,roughness:0.19,metalness:0.28}),0.4,0.33,1.9);g.add(pool);
for(const x of [-3.45,4.25]) g.add(box(0.09,0.08,4.65,trim,x,0.37,1.9));
for(const z of [-0.42,4.22]) g.add(box(7.75,0.08,0.09,trim,0.4,0.37,z));
const rippleMats=[0x63c5ce,0x799cdc,0xbd83c9].map(color=>new THREE.MeshBasicMaterial({color,transparent:true,opacity:0.5,depthWrite:false}));
[[-2.1,1.2],[0.1,2.6],[2.6,1.1]].forEach(([x,z],i)=>{
  for(let r=1;r<=3;r++) g.add(tor(r*0.17,0.009,rippleMats[i],x,0.39,z,Math.PI/2));
});
const hall=new THREE.Group();hall.position.set(0.3,0.3,-2.6);g.add(hall);
// 后墙、侧墙和屋顶形成真实进深，入口留出可见开口。
hall.add(box(7,2.7,0.2,cladding,0,1.35,-1.9));
for(const x of [-3.4,3.4]) hall.add(box(0.2,2.7,4,cladding,x,1.35,0));
hall.add(box(7,0.18,4,roof,0,2.65,0));
hall.add(box(7.18,0.12,4.16,trim,0,2.78,0));
hall.add(box(6.9,0.08,3.9,roof,0,2.86,0));
for(const z of [-1.95,1.95]) hall.add(box(7.2,0.16,0.12,trim,0,2.88,z));
for(const x of [-3.52,3.52]) hall.add(box(0.12,0.16,4.1,trim,x,2.88,0));
for(const x of [-2.9,2.9]) hall.add(box(1.0,2.55,0.22,cladding,x,1.28,1.9));
hall.add(box(5.1,0.62,0.25,cladding,0,2.37,1.9));
hall.add(box(4.9,0.45,0.08,glowMat(signTex('teamLab Planets','#31434e','#d1f5ff',false)),0,2.4,2.06));
hall.add(box(5.4,0.11,0.75,trim,0,2.02,2.18));
hall.add(box(5.0,0.035,0.48,led,0,1.96,2.21));
for(const x of [-1.6,0,1.6]){
  hall.add(box(1.48,1.82,0.06,glass,x,0.94,0.75));
  hall.add(box(0.045,1.86,0.10,trim,x-0.75,0.94,0.79));
  hall.add(box(0.035,0.33,0.08,trim,x+0.53,0.92,0.81));
}
for(const x of [-2.4,0,2.4]){
  hall.add(box(1.15,0.22,0.85,trim,x,3.0,-0.65));
  for(let j=0;j<4;j++) hall.add(box(0.92,0.025,0.055,roof,x,3.12,-0.94+j*0.18));
}
for(const side of [-1,1]){
  for(let i=0;i<9;i++) hall.add(box(0.035,2.52,0.045,trim,side*3.51,1.3,-1.75+i*0.43));
}
people(g,5,-2.6,2.8,1.2,3.4,0.4);
const trk=new THREE.Group();trk.position.set(-0.5,0.3,4.55);g.add(trk);
trk.add(box(9.5,0.2,1,M.grey,0,1.35,0));
[-4,-1.4,1.4,4].forEach(x=>trk.add(box(0.16,1.3,0.16,M.grey,x,0.65,0)));
const yt=new THREE.Group();yt.position.set(-1.5,1.62,4.55);g.add(yt);
yt.add(box(2.3,0.55,0.8,M.white,0,0.27,0));
yt.add(box(2.3,0.13,0.82,std({color:0x7fc4c9,roughness:0.5}),0,0.42,0));
g.add(tree(5.2,-4.2,0.9));g.add(tree(-5.3,-4.0,0.95));g.add(tree(5.3,3.4,0.85));
} },
{id:'kawagoe', name:'川越', x:0, z:0, h:3.6, desc:'「小江户」川越：藏造老街、时之钟和菓子屋横丁把江户到昭和的街景叠在一起，从池袋坐电车约 30 分钟的一日游小城。', make:g=>{
g.add(box(11.5,0.3,10, texMat(paveTex(),{roughness:1}), 0,0.15,0));
g.add(box(2.2,0.08,9.0, std({color:0x8f8a80,roughness:1}), 0,0.33,0));
function kura(x,z,w,h,c){ const k=new THREE.Group(); k.position.set(x,0.3,z); g.add(k);
  k.add(box(w,h,w*0.82, texMat(facadeTex(c)), 0,h/2,0));
  k.add(hipRoof(w+0.35,h*0.34,w*0.82+0.3, texMat(kawaraTex()), 0,h,0));
  k.add(box(w*0.34,h*0.4,0.08, M.dark, 0,h*0.52,w*0.42));
  k.add(box(w*0.5,0.14,0.06, M.dark, 0,h*0.94,w*0.42));
  return k; }
kura(-2.2,-2.9,2.1,1.9,'#f0ead8'); kura(0.6,-3.0,1.8,1.7,'#e9e2cc'); kura(3.1,-2.9,2.0,2.0,'#f2ecdc');
const ksign=kura(-3.9,0.6,1.7,1.55,'#eee6d0'); ksign.rotation.y=0.5;
ksign.add(box(1.1,0.4,0.08, glowMat(signTex('龜屋','#1c1917','#f5eeda',false)), 0,1.05,0.72));
kura(2.9,1.1,1.8,1.65,'#ece4ce').rotation.y=-0.4;
const bell=new THREE.Group(); bell.position.set(1.7,0.3,-0.7); g.add(bell);
bell.add(box(1.5,0.35,1.5, M.grey, 0,0.17,0));
[[1.05,0.95],[0.85,0.9],[0.62,1.0]].forEach((t,ix)=>{ const y0=0.35+ix*0.92;
  bell.add(box(t[0],t[1],t[0], std({color:0x4a3826,roughness:0.9}), 0,y0+t[1]/2,0));
  bell.add(hipRoof(t[0]+0.42,0.3,t[0]+0.42, texMat(kawaraTex()), 0,y0+t[1],0)); });
bell.add(box(0.34,0.4,0.06, M.dark, 0,2.62,0.32));
bell.add(sph(0.11, std({color:0x8a6b34,metalness:0.6,roughness:0.4}), 0,2.6,0.3, 1,1.2,1));
const candy=new THREE.Group(); candy.position.set(-3.3,0.3,3.3); candy.rotation.y=0.3; g.add(candy);
for(let i=0;i<3;i++){ candy.add(box(1.05,0.9,0.95, texMat(facadeTex(['#f6e3c2','#dcebd8','#f2d5d5'][i])), -1.15+i*1.15,0.45,0));
  const aw=box(1.1,0.06,0.5, std({color:[0xd23b3b,0x3f7fbf,0xe8a13a][i],roughness:0.8}), -1.15+i*1.15,0.98,0.55); aw.rotation.x=0.35; candy.add(aw); }
const stick=cyl(0.07,0.07,1.1, std({color:0xd2691e,roughness:0.6}), -0.2,0.95,8); stick.position.y=0.85; stick.rotation.z=0.25; candy.add(stick);
g.add(tree(5.2,-3.4,0.95)); g.add(tree(-5.3,-3.2,1.0)); g.add(tree(5.0,3.6,0.9));
people(g,9,-1.0,1.0,-3.6,3.8,0.36);
} },
{id:'inagi', name:'稻城·读卖乐园', x:0, z:0, h:3.4, desc:'关东老牌游乐园读卖乐园（宝石灯饰名满关东）和 2026 年新开的宝可梦乐园 PokePark KANTO 所在的稻城市，稻城长沼站前还立着高达与 Scopedog 的等身雕像。', make:g=>{
g.add(box(11.5,0.3,10, std({color:0x6f9a58,roughness:1}), 0,0.15,0));
const wheel=new THREE.Group(); wheel.position.set(-3.1,0.3,-2.2); g.add(wheel);
[-0.5,0.5].forEach(dx=>{ const leg=box(0.14,2.3,0.14, M.grey, dx,1.15,0); leg.rotation.z=dx*0.35; wheel.add(leg); });
const wring=new THREE.Group(); wring.position.set(0,2.35,0); wheel.add(wring);
for(let i=0;i<12;i++){ const a=i/12*Math.PI*2, sg=box(0.34,0.1,0.12, std({color:0xe8b4c8,roughness:0.5}), Math.cos(a)*1.25,Math.sin(a)*1.25,0); sg.rotation.z=a; wring.add(sg);
  if(i%2===0) wring.add(box(0.2,0.24,0.18, std({color:[0x7fc4e8,0xf2d38a,0xa8d8a0][(i/2)%3],roughness:0.6}), Math.cos(a)*1.25,Math.sin(a)*1.25,0.12)); }
wring.add(sph(0.16, std({color:0xffd76a,emissive:0xcf9a2e,emissiveIntensity:0.7}), 0,0,0.1, 1,1,0.6));
ANIM.push(t=>{ wring.rotation.z=t*0.12; });
const coaster=new THREE.Group(); coaster.position.set(2.2,0.3,-2.6); g.add(coaster);
const up=box(3.4,0.12,0.3, M.white, -0.6,1.0,0); up.rotation.z=0.5; coaster.add(up);
const dn=box(2.8,0.12,0.3, M.white, 1.8,0.7,0); dn.rotation.z=-0.42; coaster.add(dn);
[-1.9,-0.4,1.1,2.6].forEach(x=>coaster.add(box(0.12,1.3,0.12, M.grey, x,0.65,0)));
coaster.add(box(0.62,0.22,0.34, std({color:0xd23b3b,roughness:0.5}), -1.5,1.72,0));
const hana=new THREE.Group(); hana.position.set(3.4,0.3,1.9); g.add(hana);
hana.add(cyl(1.25,1.35,0.5, M.white, 0,0,18));
hana.add(sph(1.22, M.glass, 0,0.5,0, 1,0.62,1));
hana.add(box(1.5,0.36,0.08, glowMat(signTex('HANA・BIYORI','#14532d','#eaffea',false)), 0,0.42,1.3));
const scope=new THREE.Group(); scope.position.set(-4.3,0.3,2.6); scope.rotation.y=0.5; g.add(scope);
const olv=std({color:0x6b7248,roughness:0.6,metalness:0.3});
scope.add(box(0.2,0.55,0.24, olv, -0.17,0.27,0)); scope.add(box(0.2,0.55,0.24, olv, 0.17,0.27,0));
scope.add(box(0.62,0.6,0.42, olv, 0,0.85,0));
scope.add(box(0.3,0.3,0.3, olv, 0,1.3,0));
scope.add(sph(0.09, std({color:0xd23b3b,emissive:0xa01818,emissiveIntensity:0.9}), 0,1.32,0.16, 1,1,0.5));
scope.add(box(0.24,0.44,0.14, olv, 0.42,0.95,-0.1));
[[-1.2,2.8,0xffd76a],[0.8,3.6,0x7fe8dc],[4.9,-0.6,0xff9fd0]].forEach(tp=>{ g.add(tree(tp[0],tp[1],0.95));
  for(let i2=0;i2<4;i2++) g.add(sph(0.05, std({color:tp[2],emissive:tp[2],emissiveIntensity:1.5}), tp[0]+Math.cos(i2*1.7)*0.4, 1.15+((i2*29)%40)/100, tp[1]+Math.sin(i2*1.7)*0.4, 1,1,1)); });
g.add(tree(-5.2,-3.6,1.05,pinkTree)); g.add(tree(0.2,-4.3,0.9));
people(g,8,-2.2,3.0,0.6,3.4,0.32);
} }

];
