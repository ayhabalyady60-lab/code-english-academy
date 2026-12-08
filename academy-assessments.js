(() => {
"use strict";
const banks = {
cpp: [
[
["What is programming?",["Writing instructions for a computer","Repairing a keyboard","Drawing a website only","Installing a game"],0,"Programming means creating instructions a computer can execute."],
["Where does a simple C++ program begin?",["cout","main()","return","iostream"],1,"Execution of a standard C++ program begins in main()."],
["Which header provides cout and cin?",["<cmath>","<iostream>","<string>","<iomanip>"],1,"The iostream header provides standard input and output."],
["What does cout do?",["Reads input","Displays output","Repeats code","Declares a class"],1,"cout sends output to the standard output stream."],
["What does return 0 commonly indicate in main()?",["Successful completion","Start of a loop","A decimal number","A user input"],0,"Returning zero conventionally indicates successful program completion."]
],
[
["Which type stores a whole number?",["double","int","bool","char"],1,"int stores integer values."],
["Which type is suitable for 3.75?",["int","double","bool","char"],1,"double stores floating-point values."],
["Which operator reads input using cin?",["<<",">>","==","&&"],1,"The extraction operator >> reads input."],
["Which declaration is used for text?",["int name;","string name;","bool name;","double name;"],1,"std::string stores text; include <string>."],
["What is the difference between = and ==?",["Both compare","= assigns; == compares","= compares; == assigns","Neither is an operator"],1,"A single equals sign assigns a value; double equals checks equality."]
],
[
["Which operator means logical AND?",["||","&&","!","%"],1,"&& is true when both conditions are true."],
["When does an if block run?",["When its condition is true","Always","Only after a loop","When the program ends"],0,"The if body executes when its condition evaluates to true."],
["What is else used for?",["A fallback branch","Declaring a variable","Starting a program","Returning a number"],0,"else handles the alternative when the if condition is false."],
["Which operator checks whether a is greater than b?",["a < b","a == b","a > b","a = b"],2,"The greater-than operator is >."],
["What does switch commonly evaluate?",["A value against case labels","A loop counter only","A file name","A function return type"],0,"switch selects a matching case based on an expression's value."]
],
[
["Which loop is useful when the repetition count is known?",["for","if","switch","class"],0,"A for loop is often used for a known number of repetitions."],
["What does i++ do?",["Subtracts one","Adds one","Sets i to zero","Compares i"],1,"The increment operator increases i by one."],
["Which loop checks its condition before the body?",["do-while","while","Both always after","Neither"],1,"while checks its condition before each iteration."],
["Which loop runs its body at least once?",["for","while","do-while","if"],2,"do-while checks the condition after executing the body."],
["What can cause an infinite loop?",["A condition that never becomes false","A comment","A variable declaration","A closing brace"],0,"A loop may never stop if its condition remains true."]
],
[
["What is a function?",["A reusable block of code","A type of monitor","A loop condition","A comment"],0,"A function groups instructions that perform a task."],
["What does void mean as a return type?",["Returns an integer","Returns no value","Returns text","Returns true"],1,"void indicates that the function does not return a value."],
["Which keyword sends a value back?",["break","return","continue","class"],1,"return sends a value to the caller."],
["What do parameters do?",["Receive information for a function","Close the program","Create a loop","Print automatically"],0,"Parameters receive values or references passed to a function."],
["What is a function call?",["Executing a function","Naming a variable","Including a header","Declaring a comment"],0,"A function call invokes the function."]
],
[
["What is the first valid index of a C++ array?",["1","-1","0","It depends on the values"],2,"C++ arrays use zero-based indexing."],
["How many elements are in int values[5]?",["4","5","6","It is unknown"],1,"The array declaration reserves five elements."],
["Which condition visits all five elements safely?",["i <= 5","i < 5","i < 6","i == 5"],1,"Indexes 0, 1, 2, 3, and 4 are visited by i < 5."],
["What does values[i] access?",["The element at index i","The whole program","The array length","A function"],0,"The index selects one element from the array."],
["What is a string?",["A sequence of characters","A loop","A numeric operator","A class constructor"],0,"A string represents text as a sequence of characters."]
],
[
["What is a class in OOP?",["A blueprint for objects","A loop","A compiler","A variable value"],0,"A class defines data and behavior for objects."],
["What is an object?",["An instance of a class","A header file","A condition","A comment"],0,"An object is an instance created from a class."],
["Which operator accesses a member through an object?",["::",".","&&","%"],1,"The dot operator accesses an object's member."],
["What is a constructor?",["A special member used to initialize objects","A loop","A return statement","A header"],0,"A constructor initializes a newly created object."],
["What is encapsulation?",["Bundling data and methods and controlling access","Repeating code","Sorting an array","Printing a value"],0,"Encapsulation groups related state and behavior and controls access."]
],
[
["What is an algorithm?",["A finite sequence of steps to solve a problem","A programming language","A computer screen","A variable"],0,"An algorithm describes steps for solving a problem."],
["Which data structure follows FIFO?",["Stack","Queue","Tree","Set"],1,"A queue is first-in, first-out."],
["Which data structure commonly follows LIFO?",["Queue","Stack","Graph","Array only"],1,"A stack is last-in, first-out."],
["What is decomposition?",["Breaking a problem into smaller parts","Deleting source code","Changing a variable type","Skipping design"],0,"Decomposition makes complex problems easier to solve."],
["Why select a suitable data structure?",["To organize data for required operations","To avoid testing","To change the compiler","To remove requirements"],0,"Different structures support different operations efficiently."]
],
[
["What is debugging?",["Finding and fixing defects","Writing a project title","Installing a font","Deleting tests"],0,"Debugging helps locate and fix software defects."],
["What is version control used for?",["Tracking changes over time","Increasing screen brightness","Replacing documentation","Running a compiler"],0,"Version control records project history and supports collaboration."],
["What is a test case?",["Input and expected behavior used to check software","A folder name","A user password","A code comment"],0,"A test case defines conditions and expected results."],
["What should not be committed to a public repository?",["README file","API secret or password","Source code","Test instructions"],1,"Secrets must be kept out of source control."],
["What is a README for?",["Explaining a project and how to use it","Replacing source code","Storing passwords","Running the program"],0,"A README introduces the project, setup, usage, and other key information."]
],
[
["What is a project requirement?",["A capability or condition the solution must meet","A random color","A keyboard shortcut","A file extension"],0,"Requirements describe what the solution must do."],
["Why create a project plan?",["To organize scope and work into steps","To avoid user needs","To replace testing","To hide limitations"],0,"A plan clarifies scope, milestones, and responsibilities."],
["What is a useful boundary test?",["Testing a value at or near a limit","Testing only one random value","Skipping invalid input","Changing the logo"],0,"Boundary tests check behavior around important limits."],
["What should a professional demo explain?",["Problem, solution, features, and limitations","Only the code color","Only the project name","Nothing about the user"],0,"A good demo communicates value and is honest about limitations."],
["What is a capstone project?",["A substantial project demonstrating learned skills","A single comment","A compiler warning","A folder icon"],0,"A capstone combines skills in a meaningful project."]
],
english: [
[
["Choose the correct sentence.",["I am a student.","I is a student.","I are student.","I be student."],0,"Use I am with the subject I."],
["What does Hello mean?",["وداعاً","مرحباً","من فضلك","آسف"],1,"Hello means مرحباً."],
["Complete: My name ___ Sara.",["are","am","is","be"],2,"Use is: My name is Sara."],
["Which expression is polite?",["Go away","Thank you","No speak","I not"],1,"Thank you is a polite expression."],
["What does student mean?",["مدرسة","طالب","كتاب","قلم"],1,"Student means طالب."]
],
[
["What does age mean?",["اسم","عمر","جامعة","كتاب"],1,"Age means عمر."],
["Choose the correct question.",["How old are you?","How old is you?","How you old?","What old are you?"],0,"The correct form is How old are you?"],
["Complete: I am 18 ___ old.",["year","years","yearing","yeared"],1,"Use the plural: 18 years old."],
["Which word means جامعة?",["student","university","number","name"],1,"University means جامعة."],
["Complete: ___ is your name?",["Where","What","How many","When"],1,"What is your name? asks for a person's name."]
],
[
["Choose the correct sentence.",["She study daily.","She studies daily.","She studying daily.","She are study daily."],1,"With he, she, or it in the present simple, the verb often takes -s."],
["Which word describes frequency?",["Yesterday","Usually","Tomorrow","Last"],1,"Usually describes how often something happens."],
["Complete: They ___ English.",["studies","study","studying","is study"],1,"Use study with they."],
["What does routine mean?",["روتين يومي","مشروع","مشكلة","درجة"],0,"Routine means a regular pattern of activities."],
["Choose the correct question.",["Do you study?","Does you study?","Are you study?","You do studies?"],0,"Use do with you in this present-simple question."]
],
[
["Which word starts a sequence?",["Finally","First","Because","Although"],1,"First introduces the beginning."],
["What does Then mean?",["قبل","ثم","أمس","أبداً"],1,"Then means ثم."],
["Which word introduces the final step?",["Next","First","Finally","Before"],2,"Finally introduces the last step."],
["Complete: First, I ___ the editor.",["open","opens","opening","opened yesterday"],0,"Use the base form with I."],
["What does usually mean?",["عادةً","أبداً","غداً","أمس"],0,"Usually means عادةً."]
],
[
["What is the past form of test?",["test","tests","tested","testing"],2,"Tested is the past simple form."],
["Choose the correct sentence.",["I fixed my code yesterday.","I fix my code yesterday.","I fixing yesterday.","I fixes yesterday."],0,"Use fixed for a completed past action."],
["What does created mean?",["أنشأت","سأكتب","أحذف","أقرأ"],0,"Created means أنشأت."],
["Which word refers to the day before today?",["Tomorrow","Yesterday","Usually","Now"],1,"Yesterday means أمس."],
["Complete: We ___ a program last week.",["write","writes","wrote","writing"],2,"Wrote is the past form of write."]
],
[
["What does array mean in Arabic?",["مصفوفة","دالة","كائن","مجلد"],0,"Array means مصفوفة."],
["What does element mean?",["عنصر","جامعة","مقارنة","شاشة"],0,"Element means عنصر."],
["Choose the correct comparison.",["10 is higher than 5.","10 higher 5.","10 is high that 5.","10 are higher 5."],0,"Use higher than for comparisons."],
["What does index mean in this context?",["فهرس","مفتاح","ملف","نتيجة"],0,"Index means فهرس."],
["What does contain mean?",["يحتوي على","يحذف","يقارن","يترجم"],0,"Contain means يحتوي على."]
],
[
["What does class mean in OOP?",["فئة / صنف","حلقة","مصفوفة","محرر"],0,"Class means فئة or صنف."],
["What does object mean in OOP?",["كائن","مترجم","شرط","مصفوفة"],0,"Object means كائن."],
["Choose the correct definition.",["A class is a blueprint.","A class are a keyboard.","A class is a loop always.","A class be a screen."],0,"A class is commonly described as a blueprint."],
["What does method mean?",["دالة عضو","درجة","مجلد","متغير بيئي"],0,"Method means a member function."],
["Complete: An object ___ created from a class.",["are","is","be","am"],1,"Use is with the singular subject object."]
],
[
["What does requirement mean?",["متطلب","لون","نافذة","مفتاح"],0,"Requirement means متطلب."],
["What does input mean?",["مدخل","مخرج","مشكلة","توثيق"],0,"Input means مدخل."],
["Choose a clear technical question.",["What input does this function expect?","What input this function?","Function expect what input yesterday?","What is input do?"],0,"This is a clear and grammatically correct question."],
["What does reliable mean?",["موثوق","سريع جداً","قديم","فارغ"],0,"Reliable means موثوق."],
["What does output mean?",["مخرج","مدخل","متطلب","فهرس"],0,"Output means مخرج."]
],
[
["What does installation mean?",["تثبيت","مقارنة","درجة","محادثة"],0,"Installation means تثبيت."],
["Which README section explains how to use a project?",["Usage","Weather","Age","Color"],0,"Usage explains how to use a project."],
["Choose the correct sentence.",["This project helps users.","This project help users yesterday.","This project helping users.","This project are help users."],0,"This project helps users is correct."],
["What does feature mean?",["ميزة","مشكلة","اختبار","ملف"],0,"Feature means ميزة."],
["What does contributor mean?",["مساهم","مستخدم نهائي","مترجم","مجلد"],0,"Contributor means someone who contributes to a project."]
],
[
["Which phrase introduces a project goal?",["Our goal is…","Yesterday goal…","I no goal…","Goal are…"],0,"Our goal is… introduces an objective."],
["Choose the correct sentence.",["The main feature is search.","The main feature are search.","Main feature search yesterday.","The feature main are."],0,"The main feature is… is grammatically correct."],
["What does limitation mean?",["قيد / محدودية","ميزة إضافية","تثبيت","مستخدم"],0,"Limitation means a constraint or limitation."],
["Which is a polite closing?",["Thank you for your time.","You finish now.","No question.","I not listen."],0,"Thank you for your time is a polite closing."],
["Choose a clear presentation sentence.",["We tested the main features.","We test yesterday features.","We is tested feature.","Tested we the."],0,"We tested the main features is correct."]
]
};
const $=s=>document.querySelector(s);
let activeKey="";
function render(){
 const heading=$("#lessonHeading"),content=$("#quizContent"),title=$("#quizTitle");
 if(!heading||!content||!title||typeof activeLevel!=="function")return;
 const i=activeLevel(),s=typeof subject==="string"?subject:"cpp",key=i+"-"+s;
 if(key===activeKey && content.dataset.assessment==="true")return;
 activeKey=key;
 const questions=banks[s][i];
 content.dataset.assessment="true";
 content.innerHTML='<p class="assessment-intro">اختبار شامل من 5 أسئلة. النجاح من 4 إجابات صحيحة (80%). اقرأ السؤال والاختيارات جيداً.</p>'+
 questions.map((q,n)=>'<fieldset class="assessment-question"><legend><b>'+(n+1)+'.</b> '+q[0]+'</legend>'+q[1].map((option,j)=>'<label class="option"><input type="radio" name="academy-assess-'+n+'" value="'+j+'"> '+option+'</label>').join("")+'</fieldset>').join("");
 title.textContent=(s==="cpp"?"C++":"English")+" · Level "+(i+1)+" assessment";
 $("#quizFeedback").textContent="";
 const submit=$("#submitQuiz");if(submit)submit.textContent="Submit 5 answers";
}
function submit(e){
 if(!e.target||e.target.id!=="submitQuiz")return;
 e.preventDefault();e.stopImmediatePropagation();
 render();
 const i=activeLevel(),s=subject,questions=banks[s][i],fb=$("#quizFeedback");
 const answers=questions.map((q,n)=>$('input[name="academy-assess-'+n+'"]:checked'));
 const missing=answers.map((a,n)=>a?null:n+1).filter(Boolean);
 if(missing.length){fb.textContent="أجب عن كل الأسئلة أولاً. الأسئلة الناقصة: "+missing.join("، ");fb.className="feedback bad";return;}
 let score=0;
 questions.forEach((q,n)=>{if(Number(answers[n].value)===q[2])score++;});
 const record=levelState(i),passed=score>=4;
 record[s+"Passed"]=passed;record[s+"Score"]=score*20;
 record[s+"Attempts"]=(record[s+"Attempts"]||0)+1;
 if(typeof passed==="boolean" && window.__cea_unused){} 
 if(passed && i<curriculum.length-1 && levelState(i).cppPassed && levelState(i).englishPassed && levelState(i).taskDone)state.unlocked=Math.max(state.unlocked,i+1);
 save();
 const review=questions.map((q,n)=>'<div class="answer-review '+(Number(answers[n].value)===q[2]?"correct":"incorrect")+'"><b>'+(n+1)+'. '+(Number(answers[n].value)===q[2]?"✓ Correct":"✗ Review")+'</b><p>'+q[3]+'</p></div>').join("");
 fb.innerHTML='<strong>'+score+'/5 · '+(score*20)+'%</strong> — '+(passed?"نجحت! أحسنت.":"لم تصل إلى درجة النجاح بعد. راجع الشرح وحاول مرة أخرى.")+review;
 fb.className="feedback "+(passed?"good":"bad");
 content.querySelectorAll("input").forEach(input=>input.disabled=true);
 const retry=document.createElement("button");retry.type="button";retry.className="secondary";retry.textContent="Try again";retry.addEventListener("click",()=>{activeKey="";render();});content.appendChild(retry);
}
document.addEventListener("click",submit,true);
const heading=$("#lessonHeading");
if(heading)new MutationObserver(()=>{activeKey="";render();}).observe(heading,{childList:true,subtree:true,characterData:true});
document.addEventListener("click",e=>{if(e.target.closest(".lesson-tab")||e.target.closest("[data-open-level]")){activeKey="";setTimeout(render,60);}});
window.addEventListener("load",()=>setTimeout(render,100));
})();