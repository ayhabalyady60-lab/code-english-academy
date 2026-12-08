
(() => {
  const arabicHelp = [
    {ar:"هنا هدفنا تتعرف على نفسك وتقول جمل قصيرة جدًا. لا تحفظ قواعد كثيرة الآن؛ افهم شكل الجملة وكررها بصوتك.", easy:"I am a student. My name is ____.", focus:"I am = أنا أكون / أنا، وتأتي بعدها صفة أو اسم."},
    {ar:"هنا تتعلم الأرقام والمعلومات الشخصية. ركّز على السؤال ثم الإجابة الكاملة.", easy:"How old are you? I am ____ years old.", focus:"How old = كم العمر. years old = سنة من العمر."},
    {ar:"هنا تتكلم عن العادات اليومية. مع he / she نضيف غالبًا s للفعل.", easy:"I study English. She studies English.", focus:"I study لكن She studies. لاحظ حرف s مع she."},
    {ar:"هنا تتعلم ترتيب الخطوات حتى تشرح كيف تعمل شيئًا.", easy:"First, I open the editor. Then, I write code. Finally, I run it.", focus:"First = أولاً، Then = ثم، Finally = أخيرًا."},
    {ar:"هنا تصف شيئًا انتهيت منه. كثير من الأفعال المنتظمة نضيف لها ed في الماضي.", easy:"I tested my code. I fixed a problem.", focus:"Yesterday = أمس. tested = اختبرت. fixed = أصلحت."},
    {ar:"هنا تتعلم وصف البيانات والمقارنة بين الأشياء.", easy:"The array has five elements. Ten is higher than five.", focus:"higher than = أعلى من. element = عنصر."},
    {ar:"هنا تشرح تصميم البرنامج وتفرق بين class و object.", easy:"A class is a blueprint. An object is made from a class.", focus:"blueprint = مخطط. made from = مصنوع من."},
    {ar:"هنا تقرأ توثيقًا تقنيًا قصيرًا وتبحث عن المدخلات والنتائج.", easy:"The function needs an input and returns an output.", focus:"needs = يحتاج. returns = يُرجع. output = ناتج."},
    {ar:"هنا تتعلم كتابة وصف مشروعك والتحدث عن طريقة تشغيله.", easy:"This project helps users. To run the program, follow these steps.", focus:"project = مشروع. steps = خطوات. usage = طريقة الاستخدام."},
    {ar:"هنا تتدرب على عرض مشروعك والإجابة عن أسئلة بسيطة.", easy:"Our goal is ____. The main feature is ____.", focus:"Our goal = هدفنا. main feature = الميزة الأساسية."}
  ];
  const $ = (s, root=document) => root.querySelector(s);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  let lastKey = "";
  function currentLevel(){
    const h = $("#lessonHeading")?.textContent || "Level 01";
    const m = h.match(/Level\s+(\d+)/i);
    return Math.max(1, Math.min(10, m ? Number(m[1]) : 1));
  }
  function renderCoach(){
    const panel = $("#lessonContent");
    const englishActive = $('.lesson-tab[data-subject="english"]')?.classList.contains("active");
    if (!panel || !englishActive) return;
    const level = currentLevel();
    const key = `${level}-${panel.textContent.slice(0,80)}`;
    if (key === lastKey && $(".english-coach", panel)) return;
    lastKey = key;
    $(".english-coach", panel)?.remove();
    const help = arabicHelp[level-1];
    const words = [...panel.querySelectorAll(".word-list p")].map(p => {
      const term = $("b", p)?.textContent?.trim() || "";
      const meaning = $(".translation", p)?.textContent?.replace(/^—\s*/,"").trim() || "";
      return {term, meaning};
    }).filter(x => x.term);
    panel.querySelectorAll(".translation").forEach(x => x.classList.add("meaning-hidden"));
    const wordCards = words.map((w,i)=>`
      <div class="coach-word">
        <div><b>${esc(w.term)}</b><small>Word ${i+1}</small><span class="coach-meaning" hidden>${esc(w.meaning)}</span></div>
        <button type="button" class="reveal-meaning">Show Arabic meaning</button>
      </div>`).join("");
    const coach = document.createElement("section");
    coach.className = "english-coach";
    coach.innerHTML = `
      <div class="coach-head"><span class="coach-step">YOUR ENGLISH TEACHER</span><h3>Learn it step by step</h3><p>لا تحتاج أن تترجم وحدك. اتبع الخطوات، وافتح المعنى عند الحاجة فقط.</p></div>
      <div class="coach-step-card"><span class="coach-number">01</span><div><h4>Understand the idea · افهم الفكرة</h4><p class="arabic-guide">${esc(help.ar)}</p></div></div>
      <div class="coach-step-card"><span class="coach-number">02</span><div><h4>Learn the key words · الكلمات المهمة</h4><p class="muted-guide">اقرأ الكلمة بالإنجليزية. اضغط على الزر إذا احتجت معناها بالعربي.</p><div class="coach-word-list">${wordCards || '<p>اقرأ كلمات الدرس الموجودة بالأعلى، ثم اكتب كلمة جديدة في كراستك.</p>'}</div></div></div>
      <div class="coach-step-card"><span class="coach-number">03</span><div><h4>Read easy English · اقرأ إنجليزي سهل</h4><p class="easy-english">${esc(help.easy)}</p><p class="arabic-guide">${esc(help.focus)}</p><button type="button" class="reveal-line">Show the full Arabic meaning</button><p class="full-meaning" hidden>${esc(help.ar)} ${esc(help.focus)}</p></div></div>
      <div class="coach-step-card"><span class="coach-number">04</span><div><h4>Try it yourself · جرّب بنفسك</h4><p class="easy-english">Complete the sentence:</p><p class="practice-prompt">${level===1?"My name is _____.":level===2?"I am _____ years old.":level===3?"I study _____ every day.":level===4?"First, I _____.":level===5?"Yesterday, I _____ my code.":level===6?"The array has _____ elements.":level===7?"A class is a _____.":level===8?"The function returns _____.":level===9?"This project helps _____.":"Our goal is _____."}</p><input class="coach-answer" type="text" placeholder="Write a short English answer" aria-label="Your English answer"><button type="button" class="check-writing">Check my sentence</button><p class="writing-feedback" aria-live="polite"></p><p class="muted-guide">مش لازم تكون إجابتك مثالية. اكتب محاولة قصيرة، وراجعها مع المدرّس.</p></div></div>
      <div class="coach-footer"><b>قاعدة مهمة:</b> في المستويات الأولى ستجد دعمًا عربيًا واضحًا. كلما تقدمت، سنقلل الترجمة تدريجيًا ونزيد فهمك المباشر للإنجليزية.</div>`;
    panel.appendChild(coach);
    coach.querySelectorAll(".reveal-meaning").forEach(btn=>btn.addEventListener("click",()=>{
      const meaning = btn.parentElement.querySelector(".coach-meaning");
      meaning.hidden = !meaning.hidden;
      btn.textContent = meaning.hidden ? "Show Arabic meaning" : "Hide Arabic meaning";
    }));
    $(".reveal-line",coach)?.addEventListener("click",()=>{
      const line=$(".full-meaning",coach); line.hidden=!line.hidden;
      $(".reveal-line",coach).textContent=line.hidden?"Show the full Arabic meaning":"Hide Arabic meaning";
    });
    $(".check-writing",coach)?.addEventListener("click",()=>{
      const value=$(".coach-answer",coach).value.trim();
      const fb=$(".writing-feedback",coach);
      if(!value){fb.textContent="اكتب جملة قصيرة أولاً. Start with the example.";fb.className="writing-feedback bad";return;}
      const wordsCount=value.split(/\s+/).length;
      fb.textContent=wordsCount>=3?"Good effort! اقرأ جملتك بصوت عالٍ. راجع الحروف الكبيرة والنقطة في النهاية.":"بداية جيدة. حاول تكوين جملة من 3 كلمات أو أكثر باستخدام المثال.";
      fb.className="writing-feedback good";
    });
  }
  function activateEnglishFirst(){
    const englishTab=$('.lesson-tab[data-subject="english"]');
    if(englishTab && !englishTab.classList.contains("active")) englishTab.click();
    renderCoach();
  }
  const target=$("#lessonContent");
  if(target){
    new MutationObserver(()=>renderCoach()).observe(target,{childList:true,subtree:true,characterData:true});
  }
  document.addEventListener("click",e=>{
    if(e.target.closest('[data-view="classroom"]') || e.target.closest('[data-go="classroom"]') || e.target.closest("[data-open-level]")){
      setTimeout(activateEnglishFirst,80);
    }
  });
  document.addEventListener("click",e=>{
    if(e.target.closest('.lesson-tab[data-subject="english"]')) setTimeout(renderCoach,50);
    if(e.target.closest('.lesson-tab[data-subject="cpp"]')) lastKey="";
  });
  window.addEventListener("load",()=>setTimeout(activateEnglishFirst,100));
})();
