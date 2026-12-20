// Small, purpose-built 3D illustrations for the chapter headers.
const area=document.querySelector(".model-area[data-art]");
if(area&&window.THREE){
 const T=window.THREE,canvas=area.querySelector("canvas");
 let renderer;
 try{renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true});}catch{area.hidden=true;}
 if(renderer){
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
  renderer.outputColorSpace=T.SRGBColorSpace;
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(36,1,.1,100);
  camera.position.set(3.2,2.4,7.5);camera.lookAt(0,0,0);
  scene.add(new T.HemisphereLight(0xcceaff,0x273044,2.4));
  const light=new T.DirectionalLight(0xffe1b6,3.2);light.position.set(3,5,4);scene.add(light);
  const rim=new T.PointLight(0x63dfff,35,14);rim.position.set(-3,2,-2);scene.add(rim);
  const group=new T.Group();scene.add(group);
  const dark=new T.MeshStandardMaterial({color:0x193843,metalness:.45,roughness:.3});
  const steel=new T.MeshStandardMaterial({color:0x80b9c5,metalness:.55,roughness:.27});
  const glow=new T.MeshStandardMaterial({color:0x90ebed,emissive:0x168c9a,emissiveIntensity:.8,metalness:.2,roughness:.25});
  const gold=new T.MeshStandardMaterial({color:0xffc381,emissive:0x64310c,emissiveIntensity:.45,metalness:.4,roughness:.3});
  const mesh=(geo,mat,parent=group)=>{const m=new T.Mesh(geo,mat);parent.add(m);return m;};
  const ring=(radius,tube,mat,rotation=[Math.PI/2,0,0],parent=group)=>{
   const m=mesh(new T.TorusGeometry(radius,tube,12,96),mat,parent);m.rotation.set(...rotation);return m;
  };
  const sphere=(pos,r,mat,parent=group)=>{const m=mesh(new T.SphereGeometry(r,32,24),mat,parent);m.position.set(...pos);return m;};
  const link=(a,b,r,mat)=>{
   const start=new T.Vector3(...a),end=new T.Vector3(...b),dir=end.clone().sub(start);
   const m=mesh(new T.CylinderGeometry(r,r,dir.length(),12),mat);
   m.position.copy(start).addScaledVector(dir,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize());return m;
  };
  function plate(w,d,h){
   const s=new T.Shape(),r=.19,x=-w/2,y=-d/2;
   s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);
   s.lineTo(x+w,y+d-r);s.quadraticCurveTo(x+w,y+d,x+w-r,y+d);
   s.lineTo(x+r,y+d);s.quadraticCurveTo(x,y+d,x,y+d-r);
   s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);
   const g=new T.ExtrudeGeometry(s,{depth:h,bevelEnabled:true,bevelSize:.045,bevelThickness:.045,bevelSegments:3,curveSegments:12});
   g.rotateX(-Math.PI/2);return g;
  }
  switch(area.dataset.art){
   case "experience":
    for(let i=0;i<4;i++){
     const y=-1.12+i*.67;
     const p=mesh(plate(2.75,1.85,.15),dark);p.position.y=y;
     const edge=mesh(plate(2.55,1.67,.025),i===3?gold:glow);edge.position.y=y+.18;
     for(let j=0;j<5;j++){const led=mesh(new T.BoxGeometry(.14,.055,.025),j===0?gold:glow);led.position.set(-.92+j*.32,y+.08,.955);}
    }
    for(const x of [-1.04,1.04])for(const z of [-.64,.64])link([x,-1.1,z],[x,1.03,z],.045,steel);
    break;
   case "freelance":{
    const core=mesh(new T.IcosahedronGeometry(.57,1),steel);
    ring(.78,.027,glow,[1.1,.3,0]);
    const points=[];
    for(let i=0;i<6;i++){
     const a=i*Math.PI/3,p=[1.55*Math.cos(a),.32*Math.sin(a*2),1.55*Math.sin(a)];
     points.push(p);link([0,0,0],p,.025,glow);
     const node=mesh(new T.OctahedronGeometry(.22,1),i===0?gold:steel);node.position.set(...p);
    }
    break;
   }
   case "skills":
    mesh(new T.IcosahedronGeometry(.7,2),steel);
    ring(1.08,.045,glow,[.5,.4,0]);ring(1.42,.035,steel,[1.15,-.35,.7]);
    ring(1.7,.025,gold,[.7,.8,-.5]);
    sphere([1.1,.3,.6],.13,gold);
    break;
   case "contact":
    sphere([0,0,0],.38,glow);
    for(let i=0;i<3;i++)ring(.75+i*.4,.025,i===2?gold:steel,[Math.PI/2,.15,0]);
    ring(1.05,.035,glow,[.5,.2,.6]);
    break;
  }
  group.rotation.y=-.18;
  let x=0,y=0,rx=0,ry=0,drag=false,last=0,visible=true,frame=0;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const resize=()=>{
   const w=area.clientWidth,h=area.clientHeight;if(!w||!h)return;
   renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();renderer.render(scene,camera);
  };
  new ResizeObserver(resize).observe(area);
  new IntersectionObserver(e=>{visible=e[0].isIntersecting;if(visible)start();}).observe(area);
  area.addEventListener("pointermove",e=>{
   const b=area.getBoundingClientRect();x=(e.clientX-b.left)/b.width-.5;y=(e.clientY-b.top)/b.height-.5;
   if(drag){ry+=(e.clientX-last)*.009;last=e.clientX;}
  });
  area.addEventListener("pointerleave",()=>{x=0;y=0;});
  area.addEventListener("pointerdown",e=>{drag=true;last=e.clientX;area.setPointerCapture(e.pointerId);});
  for(const name of ["pointerup","pointercancel","lostpointercapture"])area.addEventListener(name,()=>drag=false);
  function start(){
   if(frame||!visible||document.hidden)return;
   frame=requestAnimationFrame(()=>{
    frame=0;rx+=(y*.28-rx)*.08;
    group.rotation.x=reduced.matches?0:rx;
    group.rotation.y=-.18+ry+(reduced.matches?0:x*.35);
    renderer.render(scene,camera);if(!reduced.matches)start();
   });
  }
  document.addEventListener("visibilitychange",()=>{if(!document.hidden)start();});
  resize();start();
 }
}
