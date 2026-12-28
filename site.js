(() => {
  const menu=document.querySelector("#menu-toggle"),nav=document.querySelector("#primary-nav");
  function closeMenu(){menu.setAttribute("aria-expanded","false");nav.classList.remove("is-open");}
  menu.addEventListener("click",()=>{const open=menu.getAttribute("aria-expanded")!=="true";menu.setAttribute("aria-expanded",String(open));nav.classList.toggle("is-open",open);});
  nav.addEventListener("click",e=>{if(e.target.closest("a"))closeMenu();});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.getAttribute("aria-expanded")==="true"){closeMenu();menu.focus();}});
  matchMedia("(min-width:761px)").addEventListener?.("change",e=>{if(e.matches)closeMenu();});

  // Original fictional concept scenes: every scene describes real project
  // capabilities cautiously and never claims this is actual gameplay.
  const places=[
    {name:"LA SOGLIA",roman:"I",datum:"PRIMA PAGINA · IL PROLOGO",title:"Ogni storia ha un inizio.",quote:"«La porta era aperta. Nessuno ricordava di averla lasciata così.»",body:"Il gruppo decide cosa fare, dove andare, come affrontare gli imprevisti. Gatherwyn mette la campagna, le mappe e i personaggi nello stesso mondo digitale.",tag:"CAMPAGNE",image:"assets/gatherwyn-cinematic.webp",alt:"Illustrazione concept: rovine e un gruppo di viaggiatori in una valle."},
    {name:"LA LOCANDA",roman:"II",datum:"SECONDA PAGINA · I PERSONAGGI",title:"Il gruppo fa la storia.",quote:"«La locandiera posa quattro bicchieri sul tavolo. Uno è già pieno.»",body:"Scegliete il personaggio, tenete a portata di mano schede ed equipaggiamento e condividete il tavolo. Le sessioni locali e online via Steam sono in collaudo; la scelta di parlare o agire resta vostra.",tag:"IL GRUPPO",image:"assets/gatherwyn-party.webp",alt:"Illustrazione concept: avventurieri riuniti intorno a un tavolo di una locanda."},
    {name:"IL CROCEVIA",roman:"III",datum:"TERZA PAGINA · L'ATLANTE",title:"Il mondo non è una lista.",quote:"«Tre strade partono dalla piazza. Soltanto una compare sulle vecchie mappe.»",body:"Mappe collegate, atlante, città e mappe tattiche: il mondo è un luogo da esplorare, non una sequenza obbligatoria. Il diario conserva ciò che il gruppo ha scoperto, aiutando a riprendere la campagna.",tag:"MAPPE E DIARIO",image:"assets/gatherwyn-atlas.webp",alt:"Illustrazione concept: una carta fantasy su pergamena con città, strade e montagne."},
    {name:"IL SENTIERO",roman:"IV",datum:"QUARTA PAGINA · IL MASTER",title:"Iris accompagna il viaggio.",quote:"«Il sigillo pulsa appena. Prima di toccarlo, qualcuno nota un'incisione sul bordo.»",body:"Iris è un Master IA sperimentale: interpreta le richieste, narra e propone situazioni legate al mondo. Le regole e i risultati restano nel motore. È possibile giocare anche con un Master umano.",tag:"IRIS · IN SVILUPPO",image:"assets/gatherwyn-hero.webp",alt:"Illustrazione concept: un tavolo del cartografo con mappa, miniature e una candela."}
  ];
  const byId=id=>document.getElementById(id);
  const buttons=[...document.querySelectorAll("button[data-place]")];
  const note=byId("field-note");
  let selection=0;
  function show(index,announce=true){
    selection=(index+places.length)%places.length;
    const p=places[selection],number=String(selection+1).padStart(2,"0");
    byId("note-kicker").textContent=number+" / "+p.name;
    byId("note-page").textContent=p.roman;
    byId("note-datum").textContent=p.datum;
    byId("note-title").textContent=p.title;
    byId("note-quote").textContent=p.quote;
    byId("note-body").textContent=p.body;
    byId("note-tag").textContent=p.tag;
    const img=byId("note-image");img.src=p.image;img.alt=p.alt;
    byId("note-count").textContent=number+" / 04";
    buttons.forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.place)===selection)));
    if(announce)byId("note-live").textContent="Capitolo "+number+": "+p.name+". "+p.title;
  }
  buttons.forEach(b=>b.addEventListener("click",()=>show(Number(b.dataset.place))));
  byId("place-prev").addEventListener("click",()=>show(selection-1));
  byId("place-next").addEventListener("click",()=>show(selection+1));
  document.querySelector(".table-spread").addEventListener("keydown",e=>{
    if(!["ArrowLeft","ArrowRight","Home","End"].includes(e.key))return;
    if(!e.target.closest("button"))return;
    e.preventDefault();show(e.key==="Home"?0:e.key==="End"?places.length-1:selection+(e.key==="ArrowLeft"?-1:1));
    if(e.target.matches("[data-place]")){const group=e.target.closest(".atlas-map,.atlas-index");group?.querySelector("[data-place='"+selection+"']")?.focus();}
  });
  const link=byId("release-link"),unavailable=byId("release-unavailable");
  function trustedArea(value){
    if(typeof value!=="string"||value.length>240)return null;
    try{const u=new URL(value);if(u.protocol!=="https:"||u.hostname!=="github.com"||u.username||u.password||u.search||u.hash)return null;
      if(!/^\/andrea-cantatore\/gatherwyn-beta\/releases\/download\/[A-Za-z0-9._-]+\/GatherwynLauncher\.exe$/.test(u.pathname))return null;
      return u;
    }catch{return null;}
  }
  async function loadRelease(){
    try{const response=await fetch("./release.json",{cache:"no-store",credentials:"omit"});if(!response.ok)return;
      const data=await response.json(),url=trustedArea(data?.testerArea);
      if(data?.schemaVersion!==1||data?.access!=="invite-only"||!url)return;
      link.href=url.href;link.hidden=false;unavailable.hidden=true;
      const version=url.pathname.match(/\/download\/(v[0-9]+\.[0-9]+\.[0-9]+(?:-beta)?)\//i)?.[1];
      if(version)byId("release-version").textContent="Beta "+version.replace(/^v/i,"").replace(/-beta$/i,"")+" · solo per i tester invitati";
    }catch{/* Offline or malformed release: keep explicit unavailable state. */}
  }
  loadRelease();
})();
