/* The public page links only to the authenticated private beta launcher. No credentials or public binary. */
(() => {
  const link=document.querySelector("#release-link");
  const unavailable=document.querySelector("#release-unavailable");
  function trustedArea(value) {
    if(typeof value!=="string"||value.length>240)return null;
    try {
      const url=new URL(value);
      if(url.protocol!=="https:"||url.hostname!=="github.com"||url.username||url.password||url.search||url.hash)return null;
      if(!/^\/andrea-cantatore\/gatherwyn-beta\/releases\/download\/[A-Za-z0-9._-]+\/GatherwynLauncher\.exe$/.test(url.pathname))return null;
      return url.href;
    } catch {return null;}
  }
  async function load() {
    try {
      const response=await fetch("./release.json",{cache:"no-store",credentials:"omit"});
      if(!response.ok)return;
      const data=await response.json();
      const url=trustedArea(data?.testerArea);
      if(data?.schemaVersion!==1||data?.access!=="invite-only"||!url)return;
      link.href=url;link.hidden=false;unavailable.hidden=true;
    } catch { /* Offline / invalid config: leave the honest invite-only state. */ }
  }
  load();
})();
