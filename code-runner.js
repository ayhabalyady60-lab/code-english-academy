(() => {
  "use strict";
  const samples = {
    "1": '#include <iostream>\nusing namespace std;\nint main(){ int first=80, second=90; double average=(first+second)/2.0; cout << "Average: " << average << endl; return 0; }',
    "2": '#include <iostream>\nusing namespace std;\nint main(){ cout << "Hello, Academy!" << endl; return 0; }',
    "3": '#include <iostream>\nusing namespace std;\nint main(){ int score=80; score=score+5; double average=score/2.0; cout << average << endl; return 0; }',
    "4": '#include <iostream>\nusing namespace std;\nint main(){ int age; cout << "Enter age: "; cin >> age; cout << "Next year: " << age+1 << endl; return 0; }',
    "5": '#include <iostream>\nusing namespace std;\nint main(){ int mark=72; if(mark>=50) cout << "Pass" << endl; else cout << "Try again" << endl; return 0; }',
    "6": '#include <iostream>\nusing namespace std;\nint main(){ for(int i=1;i<=5;i++){ cout << i << " "; } cout << endl; return 0; }',
    "7": '#include <iostream>\nusing namespace std;\nint add(int a,int b){ return a+b; }\nint main(){ cout << add(7,5) << endl; return 0; }',
    "8": '#include <iostream>\nusing namespace std;\nint main(){ int marks[3]={80,90,70}; int total=0; for(int i=0;i<3;i++) total+=marks[i]; cout << "Total: " << total << endl; return 0; }',
    "11": '#include <iostream>\nusing namespace std;\nint main(){ int total=0; for(int i=1;i<=3;i++) total+=i; cout << "Expected total: 6\\nActual total: " << total << endl; return 0; }',
    "13": '#include <iostream>\nusing namespace std;\nint main(){ int choice=2; switch(choice){ case 1: cout<<"One"; break; case 2: cout<<"Two"; break; default: cout<<"Other"; } cout << endl; return 0; }',
    "14": '#include <iostream>\nusing namespace std;\nint main(){ for(int row=1;row<=3;row++){ for(int col=1;col<=row;col++) cout<<"*"; cout<<endl; } return 0; }',
    "15": '#include <iostream>\nusing namespace std;\nint sumTo(int n){ if(n<=0) return 0; return n+sumTo(n-1); }\nint main(){ cout << sumTo(5) << endl; return 0; }'
  };
  function mount(){
    const panel=document.querySelector("#codePractice"), editor=document.querySelector("#cppScratch");
    if(!panel||!editor||panel.dataset.runnerReady)return;
    panel.dataset.runnerReady="1";
    const intro=panel.querySelector("p:not(.eyebrow)");
    if(intro)intro.textContent="شغّل أمثلة C++ الأساسية داخل المتصفح دون رفع الكود إلى خادم. يدعم المحرك جزءًا تعليميًا من C++؛ بعض ميزات OOP وSTL والملفات غير مدعومة.";
    const input=document.createElement("label");input.className="runner-input-wrap";input.innerHTML='بيانات الإدخال (stdin) — اكتب كل قيمة في سطر<textarea id="cppInput" rows="3" dir="ltr" spellcheck="false" aria-label="بيانات الإدخال"></textarea>';
    const expected=document.createElement("label");expected.className="runner-input-wrap";expected.innerHTML='المخرج المتوقع (اختياري للاختبار)<textarea id="cppExpected" rows="2" dir="ltr" spellcheck="false" aria-label="المخرج المتوقع"></textarea>';
    const actions=panel.querySelector(".tool-actions");
    const run=document.createElement("button");run.type="button";run.id="runCpp";run.className="primary";run.textContent="▶ تشغيل الكود";
    const check=document.createElement("button");check.type="button";check.id="testCpp";check.className="secondary";check.textContent="✓ تشغيل ومقارنة بالمخرج المتوقع";
    if(actions){actions.prepend(run);actions.insertBefore(check,run.nextSibling);}
    panel.insertBefore(input,actions);
    panel.insertBefore(expected,actions);
    const result=document.createElement("section");result.className="runner-result";result.innerHTML='<div class="runner-result-head"><b>نتيجة التشغيل</b><span id="runnerState" aria-live="polite">جاهز</span></div><pre id="cppOutput" dir="ltr" aria-live="polite">اكتب كودًا أو اختر مثال درس ثم اضغط تشغيل.</pre>';
    panel.insertBefore(result,actions?.nextSibling||null);
    let testMode=false;
    check.addEventListener("click",()=>{if(!panel.querySelector("#cppExpected").value.trim()){panel.querySelector("#runnerState").textContent="أدخل المخرج المتوقع أولًا";panel.querySelector("#cppExpected").focus();return;}testMode=true;run.click();});
    run.addEventListener("click",()=>{
      const output=panel.querySelector("#cppOutput"),state=panel.querySelector("#runnerState");
      output.textContent="";state.textContent="يعمل…";run.disabled=true;
      let worker;
      try {
        worker=new Worker("./jscpp.min.js");
        const id="academy-"+Date.now()+"-"+Math.random().toString(16).slice(2);
        let stdout="",finished=false;
        const finish=(message,isError=false)=>{
          if(finished)return;finished=true;clearTimeout(timer);worker.terminate();run.disabled=false;
          let ending=message;
          if(testMode&&!isError){const expectedText=panel.querySelector("#cppExpected").value.trimEnd();const passed=stdout.trimEnd()===expectedText;ending=(message?message+"\\n":"")+"اختبار المخرج: "+(passed?"ناجح ✓":"غير مطابق ✗")+"\\nالمتوقع: "+expectedText;state.textContent=passed?"نجح الاختبار":"المخرج غير مطابق";}else state.textContent=isError?"تعذّر التشغيل":"انتهى";
          output.textContent=stdout+(ending?((stdout&&!stdout.endsWith("\n"))?"\n":"")+ending:"")||"لا يوجد إخراج.";
          testMode=false;
        };
        const timer=setTimeout(()=>finish("تجاوز التنفيذ الحد الزمني؛ أوقفنا الكود لحماية الصفحة.",true),2500);
        worker.onmessage=event=>{
          const data=event.data||{};
          if(data.type==="stdio.write"){stdout+=String(data.data??"");return;}
          if(data.id===id){if(data.err)finish("خطأ: "+(data.msg||"تعذر تفسير الكود."),true);else finish("Exit code: "+data.data);}
        };
        worker.onerror=event=>finish("خطأ في المشغّل: "+(event.message||"تعذر تحميل محرك C++."),true);
        worker.postMessage([id,"run",editor.value,panel.querySelector("#cppInput").value,{maxTimeout:1800}]);
      }catch(error){if(worker)worker.terminate();run.disabled=false;testMode=false;state.textContent="تعذّر التشغيل";panel.querySelector("#cppOutput").textContent="لم يبدأ المحرك: "+error.message;}
    });
  }
  document.addEventListener("click",event=>{
    const button=event.target.closest("[data-run-example]");
    if(button){
      const code=samples[String(Number(button.dataset.runExample))];
      if(!code){button.textContent="لا يتوفر مثال تشغيل لهذا الدرس في المحرك التعليمي؛ راجع تنبيه الدعم أعلاه.";return;}
      const tab=document.querySelector('.tab[data-view="classroom"]');if(tab)tab.click();
      setTimeout(()=>{mount();const editor=document.querySelector("#cppScratch");if(editor){editor.value=code;editor.focus();document.querySelector("#cppInput").value="";document.querySelector("#codePractice").scrollIntoView({behavior:"smooth",block:"center"});document.querySelector("#runnerState").textContent="تم تحميل مثال الدرس — اضغط تشغيل";}},120);
    }
  });
  const observer=new MutationObserver(mount);observer.observe(document.documentElement,{childList:true,subtree:true});
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",mount);else mount();
})();