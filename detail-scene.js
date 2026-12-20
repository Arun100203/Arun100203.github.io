import {G as GLTFLoader} from "./bundles/gltf-portfolio.js";
import {MeshoptDecoder} from "./assets/meshopt_decoder.module.js";

const area=document.querySelector(".model-area");
if(area?.dataset.model && window.THREE) {
  const T=window.THREE, canvas=area.querySelector("canvas");
  let renderer;
  try {
    renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:"high-performance"});
  } catch { area.hidden=true; }
  if(renderer) {
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
    renderer.outputColorSpace=T.SRGBColorSpace;
    const scene=new T.Scene(), camera=new T.PerspectiveCamera(38,1,.1,100);
    camera.position.set(0,1.0,7);camera.lookAt(0,0,0);
    scene.add(new T.HemisphereLight(0xdcefff,0x23333c,2.1));
    const key=new T.DirectionalLight(0xffe3bc,3.0);key.position.set(3,5,4);scene.add(key);
    const rim=new T.DirectionalLight(0x84ddff,2.8);rim.position.set(-4,2,-3);scene.add(rim);
    const pivot=new T.Group();scene.add(pivot);
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    let rotation=0,drag=false,lastX=0,visible=true,ready=false,frame=0;
    const resize=()=>{
      const w=area.clientWidth,h=area.clientHeight;
      if(!w||!h)return;
      renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();
      if(ready)renderer.render(scene,camera);
    };
    new ResizeObserver(resize).observe(area);
    new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible&&ready)start();}).observe(area);
    area.addEventListener("pointerdown",e=>{drag=true;lastX=e.clientX;area.setPointerCapture(e.pointerId);});
    area.addEventListener("pointermove",e=>{if(drag){rotation+=(e.clientX-lastX)*.009;lastX=e.clientX;if(ready){pivot.rotation.y=rotation;renderer.render(scene,camera);}}});
    for(const type of ["pointerup","pointercancel","lostpointercapture"])area.addEventListener(type,()=>{drag=false;});
    function start(){
      if(frame||!ready||!visible||document.hidden)return;
      frame=requestAnimationFrame(t=>{
        frame=0;
        if(!reduced.matches&&!drag)rotation+=.0025;
        pivot.rotation.y=rotation;
        renderer.render(scene,camera);
        if(!reduced.matches)start();
      });
    }
    document.addEventListener("visibilitychange",()=>{if(!document.hidden)start();});
    new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).load(area.dataset.model,gltf=>{
      const model=gltf.scene;
      const remove=[];
      model.traverse(o=>{if(/^Text(?:[.\d]|$)/.test(o.name)||/^Fog \/ Cloud Plane/.test(o.name)||o.isLight||o.isCamera)remove.push(o);});
      remove.forEach(o=>o.removeFromParent());
      const box=new T.Box3().setFromObject(model),size=box.getSize(new T.Vector3()),center=box.getCenter(new T.Vector3());
      const scale=3.5/Math.max(size.x,size.y,size.z,.001);
      model.position.sub(center);model.scale.setScalar(scale);
      // Center in the pivot after scaling.
      model.position.copy(center).multiplyScalar(-scale);
      pivot.add(model);ready=true;resize();start();
    },undefined,()=>{area.hidden=true;});
  }
}
