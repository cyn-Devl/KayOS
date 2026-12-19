const $ = s => document.querySelector(s);
const home = $("#home"), view = $("#app-view"), panel = $("#control-panel");
const title = $("#app-title"), content = $("#app-content"), toast = $("#toast");
const native = window.Capacitor?.Plugins?.KayOS || null;
let toastTimer;
function notify(message) {
  toast.textContent = message; toast.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
  native?.showToast?.({message}).catch?.(() => {});
}
function updateClock() {
  const d = new Date(), time = d.toLocaleTimeString([], {hour:"numeric",minute:"2-digit"});
  $("#clock").textContent = time; $("#status-time").textContent = time;
  $("#date").textContent = d.toLocaleDateString([], {weekday:"long",month:"long",day:"numeric"});
  $("#daynum").textContent = d.getDate();
}
updateClock(); setInterval(updateClock, 15000);
const apps = {
 Phone: () => '<h2>Phone</h2><p>KayOS phone UI preview.</p><div class="demo-card">Calling and contacts need Android dialer integration. For now, use the system phone app.</div><button id="dialer">Open system dialer</button>',
 Messages: () => '<h2>Messages</h2><p>Draft a message below. SMS sending is not enabled.</p><div class="demo-card"><input id="message-to" placeholder="Recipient phone number"><textarea id="message-body" rows="4" placeholder="Write a message…"></textarea><button id="sms-share">Share message draft</button></div>',
 Camera: () => '<h2>Camera</h2><p>Choose camera capture on Android or select an image.</p><label class="demo-card file-picker">📷 Take or choose a photo<input id="camera-file" type="file" accept="image/*" capture="environment"></label><img id="camera-preview" class="media-preview hidden" alt="Selected photo preview"><button id="camera-share" class="hidden">Share photo</button>',
 Photos: () => '<h2>Photos</h2><p>Pick images from your device. KayOS will not upload them.</p><label class="demo-card file-picker">🖼 Choose images<input id="photos-file" type="file" accept="image/*" multiple></label><div id="photos-grid" class="photos-grid"></div>',
 KayStore: () => '<h2>KayStore</h2><p>Kaypon app marketplace concept.</p><div class="demo-card">Storefront and app installation are under development.</div>',
 Settings: () => '<h2>Settings</h2><div class="settings-row">Wallpaper <button id="wallpaper">Change</button></div><div class="settings-row">Dark appearance <button id="appearance">Toggle</button></div><div class="settings-row">Haptic feedback <button id="haptic">Test</button></div><div class="settings-row">Device information <button id="device-info">View</button></div><div class="demo-card" id="device-card">KayOS Glass • Android app prototype</div><p>KayOS runs as an app; it does not replace Android firmware.</p>',
 Files: () => '<h2>Files</h2><p>Use Android secure file picker to select files.</p><button id="choose-files">Choose files</button><div id="files-result" class="demo-card">No files selected.</div>',
 Clock: () => '<h2>Clock</h2><div class="demo-card"><h1 id="clock-live"></h1><p>Live local time</p></div>',
 Notes: () => '<h2>Notes</h2><textarea id="note" rows="9" placeholder="Write a note…"></textarea><div class="button-row"><button id="save-note">Save on this device</button><button id="share-note">Share</button></div><p id="note-status"></p>',
 Calculator: () => '<h2>Calculator</h2><input id="calc" inputmode="decimal" placeholder="Example: 12 × 4 + 5"><div class="button-row"><button id="calculate">Calculate</button><button id="clear-calc">Clear</button></div><h2 id="result" aria-live="polite"></h2><small>Basic arithmetic and parentheses.</small>',
 Weather: () => '<h2>Weather</h2><div class="demo-card"><h1>☀ 72°</h1><p>Clear skies • Demo weather</p><small>Live forecast is not connected.</small></div>',
 "Control Center": () => '<h2>Control Center</h2><p>Use the quick settings panel to adjust KayOS appearance.</p>',
 Browser: () => '<h2>Browser</h2><p>Open a web address in your system browser.</p><input id="url" type="url" value="https://" placeholder="https://example.com"><button id="open-url">Open link</button>'
};
function openApp(name) {
 title.textContent = name; content.innerHTML = (apps[name] || (() => '<h2>'+name+'</h2><p>Prototype app tile.</p>'))();
 view.classList.remove("hidden"); home.classList.add("hidden"); panel.classList.add("hidden"); bindApp(name);
}
function closeApp(){view.classList.add("hidden");home.classList.remove("hidden");}
function bindApp(name) {
 if(name==="Notes"){
  $("#note").value=localStorage.getItem("kay-note")||"";
  $("#save-note").onclick=()=>{localStorage.setItem("kay-note",$("#note").value);$("#note-status").textContent="Saved locally on this device.";notify("Note saved");};
  $("#share-note").onclick=()=>shareText($("#note").value);
 }
 if(name==="Calculator"){
  $("#calculate").onclick=()=>{try{$("#result").textContent=calculate($("#calc").value);}catch{$("#result").textContent="Invalid expression";}};
  $("#clear-calc").onclick=()=>{$("#calc").value="";$("#result").textContent="";};
 }
 if(name==="Settings"){
  $("#wallpaper").onclick=cycleWallpaper;
  $("#appearance").onclick=()=>document.body.classList.toggle("light-mode");
  $("#haptic").onclick=()=>native?.vibrate?native.vibrate({duration:45}).then(()=>notify("Haptic feedback triggered")):notify("Haptics are available in the Android build");
  $("#device-info").onclick=async()=>{try{const d=await native.getDeviceInfo();$("#device-card").textContent=d.manufacturer+" "+d.model+" • Android "+d.androidVersion+" (API "+d.sdk+")";}catch{$("#device-card").textContent="Device information is available in the native Android build.";}};
 }
 if(name==="Camera"){
  $("#camera-file").onchange=()=>previewFiles($("#camera-file").files,$("#camera-preview"),$("#camera-share"));
  $("#camera-share").onclick=()=>shareText("Photo selected in KayOS. Attach it in your sharing app.");
 }
 if(name==="Photos")$("#photos-file").onchange=()=>{const g=$("#photos-grid");g.innerHTML="";[...$("#photos-file").files].forEach(f=>{const img=document.createElement("img");img.alt=f.name;img.src=URL.createObjectURL(f);img.className="media-preview";g.appendChild(img);});};
 if(name==="Files")$("#choose-files").onclick=()=>{const p=document.createElement("input");p.type="file";p.multiple=true;p.onchange=()=>$("#files-result").textContent=[...p.files].map(f=>f.name+" • "+Math.round(f.size/1024)+" KB").join("\n")||"No files selected.";p.click();};
 if(name==="Messages")$("#sms-share").onclick=()=>shareText("To: "+$("#message-to").value+"\n\n"+$("#message-body").value);
 if(name==="Phone")$("#dialer").onclick=()=>openExternal("tel:");
 if(name==="Browser")$("#open-url").onclick=()=>openExternal($("#url").value);
 if(name==="Clock"){const tick=()=>{const el=$("#clock-live");if(el)el.textContent=new Date().toLocaleTimeString();};tick();setInterval(tick,1000);}
}
function previewFiles(files,image,button){if(!files?.length)return;image.src=URL.createObjectURL(files[0]);image.classList.remove("hidden");button.classList.remove("hidden");}
async function shareText(text){if(!text.trim())return notify("Nothing to share");try{if(native?.shareText)await native.shareText({text});else if(navigator.share)await navigator.share({text});else{await navigator.clipboard.writeText(text);notify("Copied to clipboard");}}catch{notify("Sharing cancelled or unavailable");}}
async function openExternal(url){try{if(native?.openUrl)await native.openUrl({url});else window.open(url,"_blank","noopener");}catch{notify("Could not open that link");}}
function calculate(raw){
 const e=raw.replace(/[×x]/gi,"*").replace(/÷/g,"/").replace(/\s/g,"");
 if(!e||!/^[0-9.+*/()%\-]+$/.test(e))throw Error("bad input");
 const t=e.match(/\d+(?:\.\d*)?|\.\d+|[()+*/%-]/g);if(!t||t.join("")!==e)throw Error("tokens");let i=0;
 function f(){if(t[i]==="+"){i++;return f();}if(t[i]==="-"){i++;return-f();}if(t[i]==="("){i++;const v=s();if(t[i++]!==")")throw Error("paren");return v;}const v=Number(t[i++]);if(!Number.isFinite(v))throw Error("number");return v;}
 function m(){let v=f();while(["*","/","%"].includes(t[i])){const o=t[i++],n=f();v=o==="*"?v*n:o==="/"?v/n:v%n;}return v;}
 function s(){let v=m();while(t[i]==="+"||t[i]==="-"){const o=t[i++],n=m();v=o==="+"?v+n:v-n;}return v;}
 const result=s();if(i!==t.length||!Number.isFinite(result))throw Error("expression");return result;
}
document.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>openApp(b.dataset.open)));
$("#back").onclick=closeApp;$("#close").onclick=closeApp;$("#panel-close").onclick=()=>panel.classList.add("hidden");
document.querySelectorAll("[data-toggle]").forEach(b=>b.onclick=()=>{b.classList.toggle("active");notify(b.dataset.toggle+" toggled (visual setting)");});
$("#brightness").oninput=e=>{document.documentElement.style.filter="brightness("+e.target.value+"%)";native?.setBrightness?.({value:Number(e.target.value)/100}).catch?.(()=>{});};
$("#volume").oninput=()=>notify("Volume is visual only in this prototype");
$("#search").onclick=()=>{const q=prompt("Search KayOS apps");if(q){const m=Object.keys(apps).find(a=>a.toLowerCase().includes(q.toLowerCase()));m?openApp(m):notify("No app found");}};
function cycleWallpaper(){$(".wallpaper").style.filter="hue-rotate("+(Math.random()*300)+"deg) saturate(1.2)";notify("Wallpaper color changed");}
let startY=0;document.addEventListener("touchstart",e=>startY=e.touches[0].clientY,{passive:true});
document.addEventListener("touchend",e=>{const dy=startY-e.changedTouches[0].clientY;if(dy>90&&startY>innerHeight-70)panel.classList.remove("hidden");if(dy< -100&&!panel.classList.contains("hidden"))panel.classList.add("hidden");},{passive:true});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){panel.classList.add("hidden");closeApp();}});
if("serviceWorker"in navigator&&location.protocol.startsWith("http"))navigator.serviceWorker.register("sw.js").catch(()=>{});
window.notify=notify;window.cycleWallpaper=cycleWallpaper;
