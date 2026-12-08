const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const read=name=>fs.readFileSync(`${__dirname}/${name}`,'utf8');
const course=read('deep-programming-course.js');
const tutor=read('offline-tutor.js').replace(/\}\)\(\);\s*$/,'globalThis.__answer=answer; })();');
const css=read('deep-programming-course.css');
const index=read('index.html');
const serviceWorker=read('service-worker.js');
const foundations=read('programming-foundations.js');
assert.equal((course.match(/title:"\d+ · /g)||[]).length,19,'nineteen ordered lessons');
for(const field of ['definition:','terms:','explain:','diagram:','code:','trace:','bugs:','practice:'])
 assert.ok((course.match(new RegExp(field,'g'))||[]).length>=19,`each lesson includes ${field}`);
for(const term of ['التكرار والحلقات بالتفصيل','الحلقات المتداخلة وأنماط التكرار','الدوال المتقدمة وتمرير القيم وRecursion','OOP: التركيب والوراثة وتعدد الأشكال'])assert.ok(course.includes(term));
assert.ok(course.includes('role="img"')&&course.includes('aria-label="رسم توضيحي:'));
assert.ok(css.includes('.deep-diagram')&&css.includes('@media(max-width:760px)')&&css.includes('.nav-icon')&&css.includes('grid-template-columns:repeat(2,minmax(0,1fr))'));
assert.ok(!/href="https?:/.test(foundations),'programming lessons should not send students to outside academies');
const nav=['dashboard','deep-programming-course','programming-foundations','arabic-academy','curriculum','classroom','projects','progress','offline-tutor'].map(x=>index.indexOf(`data-view="${x}"`));
assert.ok(nav.every(x=>x>=0)&&nav.every((x,i)=>i===0||x>nav[i-1]),'navigation follows the learning path');
assert.ok(index.includes('data-go="deep-programming-course"'));\nassert.ok(index.includes('programming-foundations.js?v=academy-path-19')&&index.includes('offline-tutor.js?v=academy-path-19'),'navigation modules are cache-busted');
assert.ok(serviceWorker.includes('code-english-academy-v7')&&serviceWorker.includes('./deep-programming-course.js')&&serviceWorker.includes('./deep-programming-course.css'));
const context={document:{readyState:'loading',addEventListener(){}},window:{},localStorage:{getItem(){return null},setItem(){}},curriculum:[]};
vm.runInNewContext(course,context);assert.equal(context.window.academyDeepLessons.length,19);
vm.runInNewContext(tutor,context);
for(const q of ['اشرح while loop بالتفصيل','اشرح الدوال بالتفصيل','اشرح OOP والوراثة']){const answer=context.__answer(q).items.map(x=>x.answer).join('\n');for(const section of ['FULL EXPLANATION','LINE-BY-LINE EXAMPLE','EXECUTION TRACE','COMMON ERRORS','PRACTICE'])assert.ok(answer.includes(section),`${q} includes ${section}`)}
assert.doesNotMatch(tutor,/\bfetch\s*\(|XMLHttpRequest|WebSocket/,'offline advisor stays local');
console.log('PASS: 19 complete lessons, diagram/accessibility/mobile checks, ordered navigation, cached offline assets, and full local advisor retrieval.');

