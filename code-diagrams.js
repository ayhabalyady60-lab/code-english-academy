(() => {
  "use strict";
  const esc = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const stages = [
    ["مشكلة", "تحليل", "خوارزمية", "كود", "تشغيل"],
    ["cin: إدخال", "متغير", "معالجة", "cout: إخراج"],
    ["شرط", "مسار نعم", "مسار لا"],
    ["تهيئة", "فحص الشرط", "جسم الحلقة", "تحديث", "توقف"],
    ["استدعاء", "وسائط", "تنفيذ الدالة", "return", "المستدعي"],
    ["مصفوفة", "فهرس 0", "فهرس 1", "فهرس 2", "المجموع"],
    ["Class", "خصائص وMethods", "إنشاء Object", "تغيير الحالة"],
    ["قائمة القيم", "مقارنة", "الفهرس التالي", "العثور على الهدف"],
    ["حالة اختبار", "المتوقع", "الفعلي", "مقارنة", "إصلاح وإعادة الاختبار"],
    ["متطلبات", "تصميم", "تنفيذ", "اختبار", "توثيق وتسليم"]
  ];
  const rect = (x,y,w,h,label) => '<g><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="11"/><text x="'+(x+w/2)+'" y="'+(y+h/2+5)+'" text-anchor="middle" direction="rtl">'+esc(label)+'</text></g>';
  const arrow = (x1,y1,x2,y2) => '<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" class="diagram-arrow" marker-end="url(#arrow)"/>';
  function svgFor(index) {
    const title=stages[index].join("، ");
    let art='<svg class="learning-diagram" viewBox="0 0 700 220" role="img" aria-label="'+esc(title)+'"><title>'+esc(title)+'</title><defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0 L0 6 L7 3 z"/></marker></defs>';
    if(index===2){
      art+='<path d="M350 15 L445 65 L350 115 L255 65 Z" class="decision"/><text x="350" y="70" text-anchor="middle" direction="rtl">هل الشرط صحيح؟</text>';
      art+='<path d="M255 65 H135 V92" class="diagram-arrow" marker-end="url(#arrow)"/><path d="M445 65 H565 V92" class="diagram-arrow" marker-end="url(#arrow)"/>'+rect(25,92,220,48,"نعم: نفذ الفرع")+rect(455,92,220,48,"لا: نفذ البديل");
    } else if(index===3){
      art+=rect(255,7,190,40,"تهيئة العداد")+'<path d="M350 55 L445 96 L350 137 L255 96 Z" class="decision"/><text x="350" y="101" text-anchor="middle" direction="rtl">هل يستمر التكرار؟</text>';
      art+=arrow(445,96,545,96)+rect(545,75,145,42,"جسم الحلقة")+arrow(620,117,620,155)+rect(515,160,180,40,"تحديث العداد")+'<path d="M515 180 C420 215 245 205 255 99" class="loop-arrow" marker-end="url(#arrow)"/>'+arrow(255,96,150,96)+rect(10,75,145,42,"انتهت الحلقة");
    } else if(index===5){
      art+=rect(205,10,290,42,"مصفوفة القيم");
      [0,1,2].forEach((n)=>{const x=220+n*95;art+='<g><rect x="'+x+'" y="75" width="82" height="60" rx="8"/><text x="'+(x+41)+'" y="98" text-anchor="middle">['+n+']</text><text x="'+(x+41)+'" y="122" text-anchor="middle">'+[80,90,70][n]+'</text></g>';});
      art+=arrow(350,145,440,170)+rect(400,170,190,38,"sum = 240");
    } else if(index===6){
      art+=rect(25,38,270,135,"Class: Counter")+'<text x="160" y="92" text-anchor="middle">خاصية: value</text><text x="160" y="123" text-anchor="middle">Method: increment()</text>'+arrow(300,102,390,102)+rect(395,58,260,82,"Object: clicks")+'<text x="525" y="110" text-anchor="middle">value: 0 → 1</text>';
    } else {
      const labels=stages[index], w=112, gap=(620-labels.length*w)/(labels.length-1||1), y=83;
      labels.forEach((label,i)=>{const x=40+i*(w+gap);art+=rect(x,y,w,54,label);if(i<labels.length-1)art+=arrow(x+w,y+27,x+w+gap,y+27);});
      art+='<text x="350" y="39" text-anchor="middle" direction="rtl">'+esc(index===0?"من الفكرة إلى البرنامج":index===1?"تدفق البيانات":index===4?"استدعاء الدالة وعودة النتيجة":index===7?"البحث الخطي":index===8?"اختبر، أصلح، ثم أعد الاختبار":"دورة بناء المشروع")+'</text>';
    }
    return art+'</svg>';
  }
  function applyDiagram() {
    const root=document.querySelector("#programming-workbench");
    if(!root)return;
    const list=root.querySelector(".pwb-flow");
    if(!list)return;
    const active=[...root.querySelectorAll("[data-level]")].findIndex(button=>button.classList.contains("active"));
    const holder=document.createElement("div");holder.className="diagram-stage";holder.innerHTML=svgFor(Math.max(0,active));
    list.replaceWith(holder);
  }
  const observer=new MutationObserver(applyDiagram);
  function init(){applyDiagram();observer.observe(document.body,{childList:true,subtree:true});}
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

