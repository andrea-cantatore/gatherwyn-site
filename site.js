/* Public page: local interactions only. Private beta link is validated against
   the actual GitHub release route; no credentials, analytics, or embedded forms. */
(() => {
  const menu=document.querySelector("#menu-toggle");
  const nav=document.querySelector("#primary-nav");
  function closeMenu(){menu.setAttribute("aria-expanded","false");nav.classList.remove("is-open");}
  menu.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")!=="true";menu.setAttribute("aria-expanded",String(open));nav.classList.toggle("is-open",open);});
  nav.addEventListener("click",e=>{if(e.target.closest("a"))closeMenu();});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.getAttribute("aria-expanded")==="true"){closeMenu();menu.focus();}});
  const media=matchMedia("(min-width:761px)");media.addEventListener?.("change",e=>{if(e.matches)closeMenu();});

  // Keep the original local art if a newly supplied concept image is not yet
  // present. Missing assets must never create a broken hero or gallery tile.
  const preferred=new Map();
  document.querySelectorAll("img[data-preferred]").forEach(img=>{
    const name=img.dataset.preferred;
    if(!/^assets\/gatherwyn-[a-z]+\.webp$/.test(name))return;
    if(!preferred.has(name))preferred.set(name,new Promise(resolve=>{const test=new Image();test.onload=()=>resolve(name);test.onerror=()=>resolve(null);test.src=name;}));
    preferred.get(name).then(src=>{if(src)img.src=src;});
  });

  const gallery=document.querySelector("#gallery");
  const slides=[...gallery.querySelectorAll("[data-slide]")];
  const thumbs=[...gallery.querySelectorAll("[data-index]")];
  const counter=document.querySelector("#gallery-count");
  let selection=0;
  function show(index,focus=false){
    selection=(index+slides.length)%slides.length;
    slides.forEach((slide,i)=>{const active=i===selection;slide.hidden=!active;slide.classList.toggle("is-active",active);slide.setAttribute("aria-hidden",String(!active));});
    thumbs.forEach((thumb,i)=>thumb.setAttribute("aria-pressed",String(i===selection)));
    counter.textContent=String(selection+1).padStart(2,"0")+" / "+String(slides.length).padStart(2,"0");
    if(focus)thumbs[selection].focus();
  }
  document.querySelector("#gallery-prev").addEventListener("click",()=>show(selection-1));
  document.querySelector("#gallery-next").addEventListener("click",()=>show(selection+1));
  thumbs.forEach((thumb,i)=>thumb.addEventListener("click",()=>show(i)));
  gallery.addEventListener("keydown",e=>{
    if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;
    e.preventDefault();show(e.key==="Home"?0:e.key==="End"?slides.length-1:selection+(e.key==="ArrowLeft"?-1:1),true);
  });
  const rail=[...document.querySelectorAll(".section-rail a")];
  function updateRail(){let current=rail[0];for(const link of rail){const section=document.getElementById(link.dataset.section);if(section&&section.getBoundingClientRect().top<=innerHeight*.45)current=link;}document.querySelector(".section-rail").classList.toggle("on-paper",current.dataset.section==="notizie"||current.dataset.section==="manuale");rail.forEach(link=>{link.classList.toggle("active",link===current);if(link===current)link.setAttribute("aria-current","location");else link.removeAttribute("aria-current");});}
  let scheduled=false;addEventListener("scroll",()=>{if(!scheduled){scheduled=true;requestAnimationFrame(()=>{scheduled=false;updateRail();});}},{passive:true});addEventListener("resize",updateRail);updateRail();

  const link=document.querySelector("#release-link"),unavailable=document.querySelector("#release-unavailable");
  function trustedArea(value){
    if(typeof value!=="string"||value.length>240)return null;
    try{const u=new URL(value);if(u.protocol!=="https:"||u.hostname!=="github.com"||u.username||u.password||u.search||u.hash)return null;
      if(!/^\/andrea-cantatore\/gatherwyn-beta\/releases\/download\/[A-Za-z0-9._-]+\/GatherwynLauncher\.exe$/.test(u.pathname))return null;
      return u.href;
    }catch{return null;}
  }
  async function loadRelease(){
    try{const response=await fetch("./release.json",{cache:"no-store",credentials:"omit"});if(!response.ok)return;
      const data=await response.json(),url=trustedArea(data?.testerArea);
      if(data?.schemaVersion!==1||data?.access!=="invite-only"||!url)return;
      link.href=url;link.hidden=false;unavailable.hidden=true;
    }catch{/* Offline or malformed release: keep explicit unavailable state. */}
  }
  loadRelease();
})();
