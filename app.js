const promptEl=document.querySelector("#prompt"), count=document.querySelector("#count"), button=document.querySelector("#generate"), styleEl=document.querySelector("#style"), statusEl=document.querySelector("#status"), output=document.querySelector("#output"), empty=document.querySelector("#empty"), errorEl=document.querySelector("#error"), actions=document.querySelector("#actions"), download=document.querySelector("#download");
promptEl.addEventListener("input",()=>count.textContent=`${promptEl.value.length}/1000`);
function showError(message){errorEl.textContent=message;errorEl.hidden=false}
button.addEventListener("click",async()=>{
 const prompt=promptEl.value.trim();errorEl.hidden=true;
 if(!prompt){showError("Pehle apna image prompt likhiye.");promptEl.focus();return}
 button.disabled=true;button.textContent="◌ Creating...";statusEl.textContent="Generating image...";actions.hidden=true;
 try{
  const response=await fetch((window.API_BASE_URL||"")+"/api/generate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({prompt,style:styleEl.value})});
  const data=await response.json();if(!response.ok)throw new Error(data.error||"Image generate nahi hui.");
  output.src=data.image;output.hidden=false;empty.hidden=true;download.href=data.image;actions.hidden=false;statusEl.textContent="Creation complete";
 }catch(err){showError(err.message);statusEl.textContent="Needs setup"}
 finally{button.disabled=false;button.textContent="✦ Generate Image"}
});
document.querySelector("#again").addEventListener("click",()=>{promptEl.focus();window.scrollTo({top:0,behavior:"smooth"})});
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("/sw.js").catch(()=>{}));