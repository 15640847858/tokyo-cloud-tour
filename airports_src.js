import * as THREE from 'three';
import { M, label, box, cyl, cone, sph, std, texMat, glowMat, facadeTex, glassTex, signTex, tor } from './builders.js';
function airportTex(labelTxt){ const cv=document.createElement('canvas'); cv.width=1024; cv.height=648; const g=cv.getContext('2d'); const SX=1024/30, SZ=648/19; const X=v=>(v+15)*SX, Z=v=>(v+9.5)*SZ;
  g.fillStyle='#6f8563'; g.fillRect(0,0,1024,648);
  for(let i=0;i<2000;i++){ g.fillStyle=Math.random()>0.5?'rgba(255,255,255,0.04)':'rgba(0,0,0,0.05)'; g.fillRect(Math.random()*1024, Math.random()*648, 3, 3); }
  g.fillStyle='#939ba2'; g.fillRect(0, Z(-4.4), 1024, Z(4.4)-Z(-4.4));
  for(let i=0;i<1500;i++){ g.fillStyle=Math.random()>0.5?'rgba(255,255,255,0.05)':'rgba(30,34,40,0.06)'; g.fillRect(Math.random()*1024, Z(-4.4)+Math.random()*(Z(4.4)-Z(-4.4)), 3, 3); }
  g.strokeStyle='rgba(60,66,72,0.35)'; g.lineWidth=1; for(let x=-12;x<=12;x+=3){ g.beginPath(); g.moveTo(X(x),Z(-4.4)); g.lineTo(X(x),Z(4.4)); g.stroke(); } for(let z=-3;z<=3;z+=3){ g.beginPath(); g.moveTo(0,Z(z)); g.lineTo(1024,Z(z)); g.stroke(); }
  g.fillStyle='#33373b'; g.fillRect(0, Z(-8.8), 1024, Z(-5.6)-Z(-8.8));
  g.fillStyle='rgba(255,255,255,0.85)'; g.fillRect(0, Z(-8.75), 1024, 2); g.fillRect(0, Z(-5.75), 1024, 2);
  for(let x=-14;x<14;x+=2.2) g.fillRect(X(x), Z(-7.28), 26, 4);
  for(let i=0;i<8;i++) g.fillRect(X(-14.6)+i*7, Z(-8.55), 4, Z(-5.85)-Z(-8.55));
  g.save(); g.translate(X(13.4), Z(-7.2)); g.rotate(-Math.PI/2); g.fillStyle='rgba(255,255,255,0.9)'; g.font='bold 44px sans-serif'; g.textAlign='center'; g.fillText(labelTxt, 0, 14); g.restore();
  g.fillStyle='#3d4147'; g.fillRect(0, Z(-5.2), 1024, Z(-4.4)-Z(-5.2));
  g.fillStyle='#e8b93b'; for(let x=-15;x<15;x+=1.6) g.fillRect(X(x), Z(-4.85), 18, 3);
  g.strokeStyle='#e8b93b'; g.lineWidth=3;
  [-11.5,-9,-6.5,-1.5,1.2,7.2,9.8].forEach(gx=>{ g.beginPath(); g.moveTo(X(gx), Z(3.5)); g.lineTo(X(gx), Z(1.9)); g.stroke(); g.fillStyle='#e8b93b'; g.fillRect(X(gx)-9, Z(1.82), 18, 4); });
  g.fillStyle='#3a3f45'; g.fillRect(0, Z(7.6), 1024, Z(8.9)-Z(7.6));
  g.fillStyle='rgba(255,255,255,0.6)'; for(let x=-14;x<14;x+=2.4) g.fillRect(X(x), Z(8.2), 22, 3);
  const t=new THREE.CanvasTexture(cv); t.anisotropy=8; t.colorSpace=THREE.SRGBColorSpace; return t; }
// 自建宽体客机模型。机身、翼型与涂装均在本地生成。
const aircraftMaterials=new Map();
function aircraftPaint(jal){
  const key=jal?'JAL':'ANA';
  if(aircraftMaterials.has(key)) return aircraftMaterials.get(key);
  const c=document.createElement('canvas'); c.width=1024; c.height=512;
  const g=c.getContext('2d'); g.fillStyle='#f3f5f6'; g.fillRect(0,0,1024,512);
  // UV 的上下边缘位于机背，侧面位于画布的四分之一处。
  for(const side of [1,-1]){
    g.save();
    if(side<0){ g.translate(1024,512); g.rotate(Math.PI); }
    const mid=128;
    if(!jal){
      g.fillStyle='#123c84'; g.fillRect(55,mid+23,900,8);
      g.fillStyle='#27a6d7'; g.fillRect(55,mid+32,900,4);
      g.beginPath(); g.moveTo(70,mid+25); g.lineTo(8,mid+67); g.lineTo(100,mid+48); g.lineTo(220,mid+30); g.fill();
    }else{
      g.fillStyle='#d5dce2'; g.fillRect(80,mid+36,870,3);
    }
    for(let i=0;i<35;i++){
      const x=190+i*19;
      g.fillStyle='#a6b2bd'; g.beginPath(); g.roundRect(x-1,mid-8,11,16,5); g.fill();
      g.fillStyle='#304657'; g.beginPath(); g.roundRect(x,mid-7,9,13,4); g.fill();
      g.fillStyle='rgba(194,217,231,.6)'; g.fillRect(x+2,mid-5,5,2);
    }
    for(const x of [165,328,538,797]){
      g.strokeStyle='#82929f'; g.lineWidth=2; g.beginPath(); g.roundRect(x,mid-17,14,42,3); g.stroke();
      g.fillStyle='#566c7a'; g.fillRect(x+8,mid+5,3,2);
    }
    g.fillStyle='#273b4c';
    g.beginPath(); g.moveTo(903,mid-20); g.lineTo(955,mid-14); g.lineTo(968,mid+1); g.lineTo(912,mid+2); g.closePath(); g.fill();
    g.strokeStyle='#d2dce4'; g.lineWidth=3; g.beginPath(); g.moveTo(931,mid-18); g.lineTo(937,mid+2); g.stroke();
    g.font='bold 20px Arial'; g.fillStyle=jal?'#b8222c':'#154a91'; g.textAlign='center';
    g.fillText(jal?'JAPAN AIRLINES':'ANA',745,mid-19);
    g.restore();
  }
  const t=new THREE.CanvasTexture(c); t.colorSpace=THREE.SRGBColorSpace; t.anisotropy=8;
  const m=new THREE.MeshStandardMaterial({map:t,roughness:0.34,metalness:0.08});
  aircraftMaterials.set(key,m); return m;
}
function fuselageGeometry(){
  const profile=new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.42,0.035,0.89),new THREE.Vector3(-2.13,0.12,0.81),
    new THREE.Vector3(-1.72,0.25,0.72),new THREE.Vector3(-1.32,0.31,0.68),
    new THREE.Vector3(0.95,0.31,0.68),new THREE.Vector3(1.52,0.29,0.68),
    new THREE.Vector3(1.84,0.20,0.66),new THREE.Vector3(2.02,0.025,0.64)
  ],false,'catmullrom',0.25);
  const p=[],uv=[],idx=[],N=48,S=24;
  for(let i=0;i<=N;i++){
    const v=profile.getPoint(i/N),r=Math.max(0.012,v.y);
    for(let j=0;j<=S;j++){
      const a=j/S*Math.PI*2;
      p.push(v.x,v.z+Math.cos(a)*r,Math.sin(a)*r*0.97);
      uv.push((v.x+2.42)/4.44,j/S);
      if(i<N&&j<S){ const k=i*(S+1)+j; idx.push(k,k+1,k+S+1,k+1,k+S+2,k+S+1); }
    }
  }
  const geo=new THREE.BufferGeometry(); geo.setIndex(idx);
  geo.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
  geo.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2)); geo.computeVertexNormals(); return geo;
}
const fuselageGeo=fuselageGeometry();
function airfoil(span,rootChord,tipChord,sweep,rise){
  const p=[],idx=[],N=8,S=16;
  for(const sign of [-1,1]){
    const offset=p.length/3;
    for(let i=0;i<=N;i++){
      const t=i/N,chord=rootChord+(tipChord-rootChord)*t, center=-sweep*t*t;
      for(let j=0;j<=S;j++){
        const a=j/S*Math.PI*2;
        p.push(center+Math.cos(a)*chord/2, rise*t*t+Math.sin(a)*chord*0.065,sign*span*t/2);
        if(i<N&&j<S){const k=offset+i*(S+1)+j; idx.push(k,k+1,k+S+1,k+1,k+S+2,k+S+1);}
      }
    }
  }
  const geo=new THREE.BufferGeometry(); geo.setIndex(idx); geo.setAttribute('position',new THREE.Float32BufferAttribute(p,3)); geo.computeVertexNormals(); return geo;
}
const mainWingGeo=airfoil(3.95,0.88,0.25,0.77,0.19);
const tailWingGeo=airfoil(1.55,0.46,0.19,0.31,0.06);
const wingFinish=new THREE.MeshStandardMaterial({color:0xcbd2d8,roughness:0.43,metalness:0.28,side:THREE.DoubleSide});
const engineMetal=new THREE.MeshStandardMaterial({color:0x87949e,roughness:0.27,metalness:0.72});
const fanMetal=new THREE.MeshStandardMaterial({color:0x39434a,roughness:0.35,metalness:0.7,side:THREE.DoubleSide});
function tailBadge(jal){
  const c=document.createElement('canvas'); c.width=128;c.height=128;
  const g=c.getContext('2d');g.fillStyle=jal?'#bd192b':'#154891';g.fillRect(0,0,128,128);
  if(jal){
    g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.arc(64,55,31,0,Math.PI*2);g.stroke();
    g.beginPath();g.moveTo(38,53);g.lineTo(60,64);g.lineTo(69,45);g.lineTo(89,38);g.moveTo(60,64);g.lineTo(80,67);g.lineTo(90,56);g.stroke();
    g.fillStyle='#fff';g.font='bold 21px Arial';g.textAlign='center';g.fillText('JAL',64,108);
  }else{
    g.fillStyle='#28a8d8';g.beginPath();g.moveTo(0,20);g.lineTo(128,0);g.lineTo(128,24);g.lineTo(0,57);g.fill();
    g.fillStyle='#fff';g.font='italic bold 31px Arial';g.textAlign='center';g.fillText('ANA',66,91);
  }
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;
  return new THREE.MeshStandardMaterial({map:t,roughness:0.4,side:THREE.DoubleSide});
}
const badges=[tailBadge(false),tailBadge(true)];
function makePlane2(stripe,tail){
  const jal=stripe===0xdc2626, g=new THREE.Group();
  const tailMat=new THREE.MeshStandardMaterial({color:jal?0xbd192b:0x154891,roughness:0.4});
  g.add(new THREE.Mesh(fuselageGeo,aircraftPaint(jal)));
  const wing=new THREE.Mesh(mainWingGeo,wingFinish);wing.position.y=0.48;g.add(wing);
  const stab=new THREE.Mesh(tailWingGeo,wingFinish);stab.position.set(-2.05,0.83,0);g.add(stab);
  const sh=new THREE.Shape();sh.moveTo(0.3,0);sh.lineTo(-0.04,0.76);sh.quadraticCurveTo(-0.12,0.9,-0.25,0.9);sh.lineTo(-0.53,0.9);sh.lineTo(-0.55,0);sh.closePath();
  const fg=new THREE.ExtrudeGeometry(sh,{depth:0.055,bevelEnabled:true,bevelThickness:0.012,bevelSize:0.012,bevelSegments:2});
  fg.translate(0,0,-0.0275);
  const fin=new THREE.Mesh(fg,tailMat);fin.position.set(-1.84,0.84,0);g.add(fin);
  for(const side of [-1,1]){
    const badge=new THREE.Mesh(new THREE.PlaneGeometry(0.34,0.36),badges[jal?1:0]);
    badge.position.set(-2.09,1.45,side*0.043);if(side<0)badge.rotation.y=Math.PI;g.add(badge);
    const nac=cyl(0.145,0.13,0.43,M.white,0,0,20);nac.rotation.z=-Math.PI/2;nac.position.set(0.12,0.29,side*0.85);g.add(nac);
    g.add(box(0.27,0.15,0.055,wingFinish,0.06,0.42,side*0.85));
    const rim=tor(0.127,0.018,engineMetal,0.34,0.29,side*0.85,0,Math.PI/2);g.add(rim);
    const disk=cyl(0.112,0.112,0.015,fanMetal,0,0,20);disk.rotation.z=Math.PI/2;disk.position.set(0.337,0.29,side*0.85);g.add(disk);
    for(let j=0;j<8;j++){
      const a=j*Math.PI/4,blade=box(0.012,0.082,0.018,engineMetal,0.35,0.29+Math.cos(a)*0.058,side*0.85+Math.sin(a)*0.058);
      blade.rotation.x=a+0.36;g.add(blade);
    }
    g.add(sph(0.032,engineMetal,0.36,0.29,side*0.85));
    const nav=sph(0.032,new THREE.MeshBasicMaterial({color:side>0?0x39be79:0xe53535}),-0.76,0.67,side*1.97);g.add(nav);
  }
  for(const [x,z] of [[1.32,0],[-0.35,0.26],[-0.35,-0.26]]){
    const leg=cyl(0.018,0.022,0.26,engineMetal,0,0,8);leg.position.set(x,0.2,z);g.add(leg);
    for(const dz of [-0.035,0.035]){
      const wheel=cyl(0.064,0.064,0.035,M.dark,0,0,12);wheel.rotation.x=Math.PI/2;wheel.position.set(x,0.07,z+dz);g.add(wheel);
    }
  }
  return g;
}
function jetBridge(gx, gz, ang){ const gr=new THREE.Group(); gr.position.set(gx,0.3,gz); gr.rotation.y=ang||0;
  gr.add(box(0.3,1.05,0.3, M.grey, 0,0.52,0)); const arm=box(0.36,0.44,1.7, M.white, 0,1.18,-0.8); gr.add(arm); gr.add(box(0.44,0.5,0.3, M.dark, 0,1.18,-1.6)); return gr; }
function airportHND(x,z,scene,pickables){
  const g=new THREE.Group(); g.position.set(x,0,z); g.scale.setScalar(0.85);
  g.add(box(30,0.3,19, texMat(airportTex('34R'),{roughness:0.95}), 0,0.15,0));
  const t3=new THREE.Group(); t3.position.set(-8.2,0.3,5.6); g.add(t3);
  const t3g=glassTex('#b9d2e4'); t3g.repeat.set(6,2);
  t3.add(box(10.6,2.5,3.1, texMat(t3g), 0,1.25,0));
  const roofM=std({color:0xd8dde2,roughness:0.35,metalness:0.55});
  const r1=box(10.9,0.09,2.05, roofM, 0,2.98,-0.88); r1.rotation.x=0.36; t3.add(r1);
  const r2=box(10.9,0.09,2.05, roofM, 0,2.98,0.88); r2.rotation.x=-0.36; t3.add(r2);
  t3.add(box(10.7,0.35,0.5, texMat(glassTex('#cfe2f2')), 0,3.28,0));
  t3.add(box(8.2,0.12,1.1, M.dark, 0,1.55,-2.05));
  t3.add(box(3.4,0.62,0.14, glowMat(signTex('羽田空港 HND','#0c4a6e','#ffffff',false)), 0,2.1,-1.62));
  const t1=new THREE.Group(); t1.position.set(0.6,0.3,5.7); g.add(t1);
  t1.add(box(8.6,2.3,3.0, texMat(facadeTex('#d5dbe1')), 0,1.15,0));
  const t1r1=box(8.8,0.08,1.9, roofM, 0,2.62,-0.8); t1r1.rotation.x=0.3; t1.add(t1r1);
  const t1r2=box(8.8,0.08,1.9, roofM, 0,2.62,0.8); t1r2.rotation.x=-0.3; t1.add(t1r2);
  t1.add(box(8.7,0.4,2.6, texMat(glassTex('#c3d5e4')), 0,0.5,0));
  t1.add(box(2.8,0.55,0.14, glowMat(signTex('第1ターミナル','#7c2d12','#ffffff',false)), 0,1.8,-1.57));
  const t2=new THREE.Group(); t2.position.set(9.3,0.3,5.7); g.add(t2);
  t2.add(box(6.2,2.5,3.0, texMat(facadeTex('#e3e7ec')), 0,1.25,0));
  t2.add(box(6.4,0.35,3.2, M.dark, 0,2.68,0));
  t2.add(box(6.3,0.3,0.1, std({color:0x2563eb,roughness:0.5}), 0,1.55,-1.53));
  t2.add(box(6.3,0.3,0.1, std({color:0x2563eb,roughness:0.5}), 0,0.75,-1.53));
  t2.add(box(2.8,0.55,0.14, glowMat(signTex('第2ターミナル','#1e3a5f','#ffffff',false)), 0,2.0,-1.57));
  const twr=new THREE.Group(); twr.position.set(4.6,0.3,3.9); g.add(twr);
  twr.add(cyl(0.15,0.32,5.4, M.white, 0,0,10));
  const cab=cyl(0.54,0.4,0.68, M.glass, 0,0,12); cab.position.y=5.72; twr.add(cab);
  const tr2=cyl(0.6,0.6,0.12, M.dark, 0,0,12); tr2.position.y=6.12; twr.add(tr2);
  twr.add(cyl(0.025,0.025,0.95, M.dark, 0,0,6));
  const bc=sph(0.07, new THREE.MeshBasicMaterial({color:0xff3333}), 4.6,6.85,3.9); g.add(bc);
  const gates=[[-11.5,0x2563eb,0x1e40af,1.12],[-9,0xdc2626,0xdc2626,1.0],[-6.5,0x2563eb,0x1e40af,1.05],[-1.5,0xdc2626,0xdc2626,0.95],[1.2,0x2563eb,0x1e40af,1.0],[7.2,0x2563eb,0x1e40af,0.95],[9.8,0x0ea5e9,0x0369a1,0.9]];
  gates.forEach(([gx,stripe,tail,sc],i)=>{ g.add(jetBridge(gx, 3.55, (i%2? -0.12:0.12))); if(i!==3){ const pl=makePlane2(stripe,tail); pl.position.set(gx+0.4,0.3,1.15); pl.rotation.y=-Math.PI/2+(i%2?0.05:-0.05); pl.scale.setScalar(sc); g.add(pl); } });
  g.add(box(3.4,2.9,2.6, texMat(facadeTex('#c9d1d9')), 13.4,1.45,5.9));
  const bus=new THREE.Group(); bus.add(box(1.9,0.66,0.75,std({color:0x0891b2,roughness:0.5}),0,0.12,0)); bus.add(box(1.7,0.32,0.77, M.glass, 0,0.56,0)); bus.position.set(-3.5,0.32,8.2); g.add(bus);
  const lb=label('羽田 HND', 1.15, '#7c2d12'); lb.position.y=8.6; g.add(lb);
  g.userData.spot={id:'hnd', x:x, z:z, name:'羽田机场', desc:'位于东京湾边，距市中心约 15 公里。京急线或单轨电车 15 分钟左右就能进城，是离市区最近的机场。'};
  g.traverse(o=>{o.userData.spot=g.userData.spot;}); scene.add(g); pickables.push(g); return g;
}
function airportNRT(x,z,scene,pickables){
  const g=new THREE.Group(); g.position.set(x,0,z); g.scale.setScalar(0.85);
  g.add(box(30,0.3,19, texMat(airportTex('16R'),{roughness:0.95}), 0,0.15,0));
  const roofW=std({color:0xe8eaed,roughness:0.4,metalness:0.4});
  const t1=new THREE.Group(); t1.position.set(-5.8,0.3,5.5); g.add(t1);
  const t1g=glassTex('#aec6da'); t1g.repeat.set(6,2);
  t1.add(box(10.5,2.8,3.4, texMat(t1g), 0,1.4,0));
  const a1=box(11.0,0.09,2.4, roofW, 0,3.2,-1.05); a1.rotation.x=0.33; t1.add(a1);
  const a2=box(11.0,0.09,2.4, roofW, 0,3.2,1.05); a2.rotation.x=-0.33; t1.add(a2);
  [-6.9,6.9].forEach((wx,i)=>{ const w=box(4.0,2.1,2.5, texMat(facadeTex('#ccd3da')), wx,1.05,0.3); w.rotation.y=(i? -1:1)*0.32; t1.add(w); });
  t1.add(box(3.6,0.62,0.14, glowMat(signTex('成田空港 NRT','#7c2d12','#ffffff',false)), 0,2.3,-1.78));
  t1.add(box(7.6,0.12,1.1, M.dark, 0,1.5,-2.15));
  t1.add(box(9.8,0.42,0.3, texMat(glassTex('#cfe2f2')), 0,0.45,-1.85));
  const pier1=box(1.8,1.8,4.6, texMat(glassTex('#b9d2e4')), -5.8,1.2,1.4); g.add(pier1);
  const t2=new THREE.Group(); t2.position.set(7.6,0.3,5.5); g.add(t2);
  t2.add(box(8.4,2.4,3.0, texMat(facadeTex('#d8dde3')), 0,1.2,0));
  const b1=box(8.7,0.08,2.1, roofW, 0,2.72,-0.85); b1.rotation.x=0.24; t2.add(b1);
  const b2=box(8.7,0.08,2.1, roofW, 0,2.72,0.85); b2.rotation.x=-0.24; t2.add(b2);
  t2.add(box(2.8,0.55,0.14, glowMat(signTex('第2ターミナル','#1e3a5f','#ffffff',false)), 0,1.9,-1.57));
  t2.add(box(6.4,0.12,1.0, M.dark, 0,1.35,-2.05));
  const pier2=box(1.7,1.7,4.4, texMat(glassTex('#b9d2e4')), 7.6,1.15,1.4); g.add(pier2);
  const t3=new THREE.Group(); t3.position.set(13.2,0.3,5.6); g.add(t3);
  t3.add(box(3.0,1.5,2.4, M.white, 0,0.75,0));
  t3.add(box(3.1,0.34,2.5, std({color:0x2563eb,roughness:0.5}), 0,1.32,0));
  t3.add(box(1.9,0.5,0.12, glowMat(signTex('第3ターミナル','#1d4ed8','#ffffff',false)), 0,0.85,-1.26));
  const twr=new THREE.Group(); twr.position.set(3.2,0.3,3.4); g.add(twr);
  twr.add(cyl(0.12,0.27,6.6, M.white, 0,0,10));
  const cab=cyl(0.5,0.37,0.7, M.glass, 0,0,12); cab.position.y=6.9; twr.add(cab);
  const tr2=cyl(0.56,0.56,0.12, M.dark, 0,0,12); tr2.position.y=7.3; twr.add(tr2);
  const ant=cyl(0.02,0.02,1.1, M.dark, 0,0,6); ant.position.y=7.85; twr.add(ant);
  const twr2=new THREE.Group(); twr2.position.set(-0.6,0.3,3.8); g.add(twr2);
  twr2.add(cyl(0.14,0.26,3.4, M.white, 0,0,10));
  const cab2=cyl(0.44,0.34,0.55, M.dark, 0,0,12); cab2.position.y=3.6; twr2.add(cab2);
  const spotsP=[[-8.3,1.3,-Math.PI/2,0x2563eb,0x1e40af,1.1],[-3.3,1.3,Math.PI/2,0xdc2626,0xdc2626,1.05],[-8.6,4.1,-Math.PI/2,0x0ea5e9,0x0369a1,1.0],[5.2,1.3,-Math.PI/2,0x2563eb,0x1e40af,1.05],[10.2,1.5,Math.PI/2,0xdc2626,0xdc2626,1.0],[12.6,3.4,-Math.PI/2,0xf59e0b,0xec4899,0.85]];
  spotsP.forEach(([px,pz,ry,stripe,tail,sc],i)=>{ const pl=makePlane2(stripe,tail); pl.position.set(px,0.3,pz); pl.rotation.y=ry; pl.scale.setScalar(sc); g.add(pl); });
  [[-11.5,3.55],[1.2,3.55],[6.2,3.55],[9.6,3.55],[-7.4,3.55],[11.8,3.55]].forEach(([gx],i)=>g.add(jetBridge(gx, 3.55, (i%2? -0.12:0.12))));
  [[-12.6,2.2,0x2563eb],[-12.6,3.1,0xdc2626],[-11.7,2.65,0x0ea5e9]].forEach(([cx,cz,cc])=>g.add(box(1.1,0.55,0.5, std({color:cc,roughness:0.6}), cx,0.58,cz)));
  g.add(box(3.2,2.6,2.4, texMat(facadeTex('#c9d1d9')), -13.6,1.3,5.9));
  const bus2=new THREE.Group(); bus2.add(box(1.9,0.66,0.75,std({color:0x1d4ed8,roughness:0.5}),0,0.12,0)); bus2.add(box(1.7,0.32,0.77, M.glass, 0,0.56,0)); bus2.position.set(2.5,0.62,8.2); g.add(bus2);
  [[-7.6,2.9],[5.9,2.9],[11.9,4.3]].forEach(([vx,vz])=>{ const sv=new THREE.Group(); sv.add(box(0.85,0.4,0.45, M.white, 0,0.2,0)); sv.add(box(0.1,0.08,0.1, new THREE.MeshBasicMaterial({color:0xffb020}), 0.1,0.44,0)); sv.position.set(vx,0.3,vz); g.add(sv); });
  const lb=label('成田 NRT', 1.15, '#7c2d12'); lb.position.y=9.6; g.add(lb);
  g.userData.spot={id:'nrt', x:x, z:z, name:'成田机场', desc:'位于千叶县成田市，距市中心约 60 公里（地图已压缩）。进城首选 Skyliner、成田特快 NEX 或 Access 特快。'};
  g.traverse(o=>{o.userData.spot=g.userData.spot;}); scene.add(g); pickables.push(g); return g;
}

export { airportHND, airportNRT };
