import {s as sound} from "./bundles/audio-portfolio-v2.js";
const button=document.querySelector(".detail-sound");
if(button){
 const ta=button.dataset.lang==="ta";
 let saved;try{saved=JSON.parse(sessionStorage.getItem("arun.journey")||"null");}catch{}
 if(saved?.world)sound.place(saved.world);
 const update=()=>{
   const playing=!!(sound.on&&sound.ctx?.state==="running");
   button.setAttribute("aria-pressed",String(playing));
   button.textContent=ta?(playing?"ஒலி இயங்குகிறது":"ஒலியை இயக்கு"):(playing?"Sound on":"Play sound");
 };
 const enable=()=>{sound.enter();if(sound.ctx&&!button.dataset.watching){
   button.dataset.watching="1";sound.ctx.addEventListener("statechange",update);
 }update();};
 button.addEventListener("click",()=>{
   if(sound.on&&sound.ctx?.state==="running"){sound.set(false);update();}
   else{if(!sound.on)sound.set(true);enable();}
 });
 sound.subscribe(update);
 // Continue the journey soundtrack when the visitor has already started it.
 if(saved?.started&&sound.on)enable();
 update();
}

// When the chapter was opened from the journey, return through history so the
// browser can restore its live 3D scene. The link remains a direct fallback.
try{
 const ref=new URL(document.referrer);
 if(ref.origin===location.origin&&["/","/ta/"].includes(ref.pathname)&&history.length>1){
  for(const link of document.querySelectorAll("[data-journey-return]")){
   link.addEventListener("click",event=>{
    if(event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
    if(new URL(link.href).pathname!==ref.pathname)return;
    event.preventDefault();history.back();
   });
  }
 }
}catch{}
