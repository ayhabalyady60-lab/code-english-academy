(() => {
  "use strict";
  const $ = (s, root=document) => root.querySelector(s);
  const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const key = "cea_progress_v1";
  function addTools(){
    const dashboard=$("#dashboard");
    if(!dashboard || $("#academyTools")) return;
    const section=document.createElement("section");
    section.id="academyTools";
    section.className="academy-tools";
    section.innerHTML =
      '<div class="tools-heading"><p class="eyebrow">STUDY WORKSPACE</p><h2>Your learning tools</h2><p>خطط وقتك، احتفظ بتقدمك، وابحث عن الدروس بسرعة.</p></div>'+
      '<div class="tools-grid">'+
        '<article class="tool-card"><span class="tool-icon">◷</span><h3>Focus session</h3><p>جلسة تركيز قصيرة للمذاكرة بدون تشتيت.</p><strong id="focusClock" class="focus-clock">25:00</strong><div class="tool-actions"><button id="focusStart" class="primary">Start</button><button id="focusReset" class="secondary">Reset</button></div><p id="focusMessage" class="tool-note" aria-live="polite">ابدأ جلسة 25 دقيقة عندما تكون مستعداً.</p></article>'+
        '<article class="tool-card"><span class="tool-icon">⇧</span><h3>Progress backup</h3><p>احفظ تقدمك في ملف وانقله إلى جهاز آخر يدوياً.</p><div class="tool-actions"><button id="exportProgress" class="primary">Export backup</button><button id="importProgress" class="secondary">Import backup</button></div><input id="backupFile" type="file" accept="application/json,.json" hidden><p id="backupMessage" class="tool-note" aria-live="polite">النسخة الاحتياطية لا تحتوي على حساب سحابي.</p></article>'+
      '</div>';
    dashboard.appendChild(section);
    let remaining=25*60, interval=null;
    const clock=$("#focusClock"), start=$("#focusStart"), message=$("#focusMessage");
    const draw=()=>{clock.textContent=String(Math.floor(remaining/60)).padStart(2,"0")+":"+String(remaining%60).padStart(2,"0");};
    start.addEventListener("click",()=>{
      if(interval){clearInterval(interval);interval=null;start.textContent="Resume";message.textContent="تم إيقاف الجلسة مؤقتاً.";return;}
      start.textContent="Pause";message.textContent="أنت في جلسة تركيز. خذ استراحة بعد انتهائها.";
      interval=setInterval(()=>{remaining--;draw();if(remaining<=0){clearInterval(interval);interval=null;start.textContent="Start again";message.textContent="أحسنت! انتهت جلسة التركيز.";if("Notification" in window && Notification.permission==="granted")new Notification("CODE & ENGLISH ACADEMY",{body:"Your focus session is complete."});}},1000);
    });
    $("#focusReset").addEventListener("click",()=>{if(interval)clearInterval(interval);interval=null;remaining=25*60;draw();start.textContent="Start";message.textContent="تمت إعادة ضبط الجلسة.";});
    $("#exportProgress").addEventListener("click",()=>{
      let data={};try{data=JSON.parse(localStorage.getItem(key)||"{}");}catch(e){data={};}
      const payload={format:"code-english-academy-progress",version:1,exportedAt:new Date().toISOString(),progress:data};
      const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});
      const url=URL.createObjectURL(blob),a=document.createElement("a");
      a.href=url;a.download="code-english-academy-progress.json";a.click();URL.revokeObjectURL(url);
      $("#backupMessage").textContent="تم تجهيز ملف النسخة الاحتياطية.";
    });
    $("#importProgress").addEventListener("click",()=>$("#backupFile").click());
    $("#backupFile").addEventListener("change",async event=>{
      const file=event.target.files && event.target.files[0];if(!file)return;
      try{
        const parsed=JSON.parse(await file.text());
        const data=parsed && parsed.format==="code-english-academy-progress" ? parsed.progress : parsed;
        if(!data || typeof data!=="object" || !Number.isInteger(data.unlocked) || !data.levels || typeof data.levels!=="object")throw new Error("invalid");
        if(!confirm("استبدال التقدم الحالي بالنسخة الاحتياطية؟"))return;
        localStorage.setItem(key,JSON.stringify(data));
        $("#backupMessage").textContent="تم استيراد التقدم. أعد تحميل الصفحة لتحديث كل الأقسام.";
        $("#backupMessage").classList.add("success-text");
      }catch(e){$("#backupMessage").textContent="الملف غير صالح أو ليس نسخة احتياطية من الأكاديمية.";}
      event.target.value="";
    });
  }
  function addSearch(){
    const curriculum=$("#curriculum"), projects=$("#projects");
    if(curriculum && !$("#levelSearch")){
      const input=document.createElement("input");input.id="levelSearch";input.type="search";input.className="academy-search";input.placeholder="Search levels and topics…";input.setAttribute("aria-label","Search curriculum levels");
      const list=$("#levelList");list.parentNode.insertBefore(input,list);
      input.addEventListener("input",()=>list.querySelectorAll(".level-card").forEach(card=>card.hidden=!card.textContent.toLowerCase().includes(input.value.toLowerCase())));
    }
    if(projects && !$("#projectSearch")){
      const input=document.createElement("input");input.id="projectSearch";input.type="search";input.className="academy-search";input.placeholder="Search projects…";input.setAttribute("aria-label","Search projects");
      const list=$("#projectList");list.parentNode.insertBefore(input,list);
      input.addEventListener("input",()=>list.querySelectorAll(".project-card").forEach(card=>card.hidden=!card.textContent.toLowerCase().includes(input.value.toLowerCase())));
    }
  }
  function addCodePractice(){
    const classroom=$("#classroom");
    if(!classroom || $("#codePractice"))return;
    const panel=document.createElement("article");panel.id="codePractice";panel.className="panel code-practice";
    panel.innerHTML='<p class="eyebrow">PRACTICE STUDIO</p><h3>C++ code notebook</h3><p>اكتب تجربة كود واحفظها كملف .cpp أو انسخها. هذه النسخة لا تشغّل C++ داخل المتصفح.</p><textarea id="cppScratch" spellcheck="false" aria-label="C++ code editor" rows="9">#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello, Academy!";\n    return 0;\n}</textarea><div class="tool-actions"><button id="copyCpp" class="secondary">Copy code</button><button id="downloadCpp" class="primary">Download .cpp</button></div><p id="codeMessage" class="tool-note" aria-live="polite"></p>';
    classroom.appendChild(panel);
    $("#copyCpp").addEventListener("click",async()=>{try{await navigator.clipboard.writeText($("#cppScratch").value);$("#codeMessage").textContent="تم نسخ الكود.";}catch(e){$("#codeMessage").textContent="تعذر النسخ تلقائياً. حدّد الكود وانسخه يدوياً.";}});
    $("#downloadCpp").addEventListener("click",()=>{const blob=new Blob([$("#cppScratch").value],{type:"text/plain"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="academy-practice.cpp";a.click();URL.revokeObjectURL(url);$("#codeMessage").textContent="تم تجهيز ملف C++.";});
  }
  function addAccessibility(){
    document.querySelectorAll("button").forEach(button=>{if(!button.getAttribute("aria-label") && !button.textContent.trim())button.setAttribute("aria-label","Academy action");});
  }
  function init(){addTools();addSearch();addCodePractice();addAccessibility();}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
  document.addEventListener("click",event=>{
    if(event.target.closest('[data-view="curriculum"]'))setTimeout(addSearch,50);
    if(event.target.closest('[data-view="projects"]'))setTimeout(addSearch,50);
    if(event.target.closest('[data-view="classroom"]'))setTimeout(addCodePractice,50);
  });
})();