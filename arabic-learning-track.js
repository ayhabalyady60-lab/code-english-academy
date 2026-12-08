(() => {
"use strict";
const lessons = [
{title:"يعني إيه برمجة؟ وأول برنامج C++",unit:"Lecture 1",explain:"البرمجة هي إنك تكتب تعليمات واضحة للكمبيوتر عشان ينفّذ مهمة. الكمبيوتر لا يخمّن قصدك؛ لازم تكتب الأوامر بقواعد اللغة. لغة C++ من لغات البرمجة. أي برنامج بسيط يبدأ التنفيذ من الدالة main().",points:["الكود Source Code هو النص الذي يكتبه المبرمج.","المترجم Compiler يحوّل الكود إلى برنامج قابل للتنفيذ.","كل تعليمة غالباً تنتهي بـ ; في C++.","الأقواس { } تحدد بداية ونهاية كتلة الأوامر."],code:'#include <iostream>\nusing namespace std;\nint main() {\n    cout << "Hello, world!";\n    return 0;\n}',codeExplain:"include يضيف إمكانيات الإدخال والإخراج. iostream تتيح cin وcout. main هي نقطة بداية التنفيذ. cout تعرض النص. return 0 تعني انتهاء البرنامج بنجاح.",vocab:[["Programming","البرمجة"],["Program","برنامج"],["Instruction","تعليمة"],["Source code","الكود المصدري"],["Compiler","مترجم برمجي"],["Syntax","قواعد كتابة الكود"],["Statement","تعليمة برمجية"],["Output","المخرجات"],["Function","دالة"],["Execute / Run","ينفّذ / يشغّل"]]},
{title:"المتغيرات وأنواع البيانات والإدخال والإخراج",unit:"Lecture 1–2",explain:"المتغير Variable مكان في ذاكرة الكمبيوتر نخزّن فيه قيمة باسم. قبل استخدامه نعلن عنه ونحدد نوع البيانات. int للأعداد الصحيحة، double للكسور، char لحرف واحد، bool لقيمة true أو false، وstring للنصوص. نستخدم cout لعرض البيانات وcin لاستقبالها.",points:["Declaration إعلان المتغير: int age;","Initialization تهيئة المتغير بقيمة أولية: int age = 20;","Assignment إسناد قيمة: age = 21;","cin مع >> لاستقبال قيمة، وcout مع << لعرضها.","استخدم #include <string> عند استخدام string بشكل مستقل."],code:'#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string name;\n    int age;\n    cout << "Enter name: ";\n    cin >> name;\n    cout << "Enter age: ";\n    cin >> age;\n    cout << name << " is " << age;\n    return 0;\n}',codeExplain:"name متغير نصي وage متغير صحيح. cin >> name يقرأ الاسم، وcin >> age يقرأ العمر. بعد ذلك cout يعرض القيمتين.",vocab:[["Variable","متغير"],["Data type","نوع البيانات"],["Integer","عدد صحيح"],["Floating-point","عدد عشري"],["Character","حرف"],["Boolean","منطقي (صح/خطأ)"],["String","سلسلة نصية"],["Declaration","إعلان المتغير"],["Initialization","تهيئة"],["Assignment","إسناد قيمة"],["Input","مدخلات"],["Output","مخرجات"],["Extract operator >>","عامل استقبال الإدخال"],["Insert operator <<","عامل إرسال المخرجات"]]},
{title:"العمليات الحسابية والمنطقية والشروط",unit:"Lecture 3–4",explain:"الـ Operator هو رمز ينفّذ عملية. العمليات الحسابية + - * / %. المقارنة مثل == و!= و> و< نتيجتها true أو false. && معناها AND: الشرطان لازم يكونا صحيحين. || معناها OR: يكفي شرط واحد. if تنفّذ أوامر عند تحقق الشرط، وelse للحالة الأخرى، وswitch للاختيار بين حالات محددة.",points:["= للإسناد، أما == للمقارنة؛ لا تخلط بينهما.","قسمة int على int تعطي جزءاً صحيحاً فقط: 5 / 2 نتيجتها 2.","% باقي القسمة: 7 % 2 نتيجتها 1.","استخدم أقواساً لتوضيح أولوية العمليات.","وجود ; بعد if مثل if(x>0); قد يسبب خطأ منطقياً."],code:'int mark;\ncin >> mark;\nif (mark >= 50) {\n    cout << "Pass";\n} else {\n    cout << "Try again";\n}',codeExplain:"إذا كانت الدرجة 50 أو أكثر تظهر Pass، وإلا تظهر Try again. الشرط داخل الأقواس لازم تكون نتيجته true أو false.",vocab:[["Operator","عامل / مُشغّل"],["Arithmetic","حسابي"],["Relational","علاقاتي / للمقارنة"],["Logical","منطقي"],["Condition","شرط"],["Comparison","مقارنة"],["Assignment","إسناد"],["Equality","تساوي"],["Remainder / Modulus","باقي القسمة"],["True","صحيح"],["False","خطأ"],["If statement","جملة شرطية"],["Else","وإلا"],["Switch","اختيار متعدد"],["Nested if","شرط متداخل"]]},
{title:"التكرار Loops",unit:"Lecture 5–6",explain:"الـ Loop حلقة تكرار تعيد تنفيذ مجموعة أوامر. نستخدم for غالباً عندما نعرف عدد مرات التكرار. while تفحص الشرط قبل تنفيذ الجسم. do-while تنفّذ الجسم مرة واحدة على الأقل ثم تفحص الشرط. لازم نحدّث العداد ونضمن أن شرط التوقف سيتحقق حتى لا نصنع حلقة لا نهائية.",points:["for تتكون من بداية؛ شرط؛ تحديث.","i++ تزيد i بمقدار واحد.","while قد لا تنفذ إطلاقاً إذا كان الشرط false من البداية.","do-while تنفذ مرة واحدة على الأقل.","break يخرج من الحلقة، وcontinue ينتقل للتكرار التالي."],code:'for (int i = 1; i <= 5; i++) {\n    cout << i << endl;\n}',codeExplain:"يبدأ i من 1. طالما i <= 5 يطبع القيمة، وبعد كل دورة تزيد i واحداً. الناتج 1 ثم 2 ثم 3 ثم 4 ثم 5.",vocab:[["Loop","حلقة تكرار"],["Iteration","دورة تكرار"],["Counter","عداد"],["Initialization","التهيئة"],["Condition","الشرط"],["Update","تحديث"],["Infinite loop","حلقة لا نهائية"],["Nested loop","حلقة متداخلة"],["Break","إنهاء الحلقة"],["Continue","تجاوز بقية الدورة"]]},
{title:"الدوال Functions",unit:"Lecture 7",explain:"الدالة Function جزء من الكود له اسم وينفذ مهمة محددة. نكتب نوع القيمة التي سترجعها الدالة، ثم الاسم، ثم Parameters داخل الأقواس. void معناها أن الدالة لا ترجع قيمة. return ترجع نتيجة إلى المكان الذي استدعى الدالة. الاستدعاء Function Call هو تشغيل الدالة. علامة & في معامل مثل int &x تعني Reference: الدالة تتعامل مع المتغير الأصلي ويمكنها تغييره.",points:["Function declaration: تعريف/تصريح الدالة للمترجم.","Parameters: المتغيرات التي تستقبل البيانات.","Arguments: القيم التي نرسلها عند الاستدعاء.","Pass by value يرسل نسخة من القيمة.","Pass by reference يتيح تعديل المتغير الأصلي."],code:'int add(int a, int b) {\n    return a + b;\n}\nvoid printWelcome() {\n    cout << "Welcome";\n}\nint main() {\n    cout << add(3, 4);\n    printWelcome();\n}',codeExplain:"add تستقبل رقمين وترجع مجموعهما 7. printWelcome نوعها void لذلك لا ترجع قيمة، لكنها تطبع Welcome.",vocab:[["Function","دالة"],["Call / Invoke","استدعاء / تشغيل"],["Parameter","معامل / متغير استقبال"],["Argument","قيمة مرسلة للدالة"],["Return value","قيمة مُعادة"],["Void","لا تُرجع قيمة"],["Reference","مرجع"],["Pass by value","تمرير بالقيمة"],["Pass by reference","تمرير بالمرجع"],["Scope","نطاق المتغير"],["Local variable","متغير محلي"],["Global variable","متغير عام"]]},
{title:"المصفوفات Arrays والسلاسل النصية",unit:"Lecture 8",explain:"المصفوفة Array تخزّن عدة قيم من نفس النوع تحت اسم واحد. لو كتبنا int marks[5] فهذا يعني خمسة عناصر. الفهرسة Index تبدأ من صفر؛ إذن آخر عنصر هنا رقمه 4. الوصول إلى marks[5] خطأ لأنه خارج الحدود. يمكن استخدام حلقة for للمرور على العناصر.",points:["Array size هو عدد العناصر وليس آخر index.","أول index يساوي 0.","لخمس خانات استخدم i < 5 وليس i <= 5.","2D array تخزن بيانات في صفوف وأعمدة: matrix[row][column].","مرّر المصفوفة إلى دالة مع معرفة حجمها أو مرّر الحجم منفصلاً."],code:'int marks[5] = {80, 75, 90, 65, 88};\nint total = 0;\nfor (int i = 0; i < 5; i++) {\n    total += marks[i];\n}\ndouble average = total / 5.0;\ncout << average;',codeExplain:"المصفوفة فيها 5 عناصر. الحلقة تقرأ indexes من 0 إلى 4 وتجمع الدرجات. القسمة على 5.0 تجعل الناتج عشرياً.",vocab:[["Array","مصفوفة"],["Element","عنصر"],["Index","فهرس"],["Array size","حجم المصفوفة"],["Out of bounds","خارج الحدود"],["One-dimensional","أحادي البعد"],["Two-dimensional","ثنائي الأبعاد"],["Row","صف"],["Column","عمود"],["Traverse","يمر على العناصر"],["Search","بحث"],["Sort","ترتيب"]]},
{title:"البرمجة كائنية التوجه OOP",unit:"OOP extension",explain:"OOP اختصار Object-Oriented Programming أي البرمجة كائنية التوجه. Class هو قالب يحدد البيانات والدوال. Object نسخة فعلية من الـ Class. Attributes أو Properties هي البيانات، وMethods هي الدوال داخل الصنف. Constructor دالة خاصة تهيّئ الكائن عند إنشائه. Encapsulation تنظيم البيانات والتحكم في الوصول إليها باستخدام public وprivate.",points:["class يصف الشكل والسلوك، object هو نسخة منه.","استخدم النقطة . للوصول إلى عضو public من كائن.","constructor اسمه نفس اسم class ولا يملك نوع إرجاع.","private لا يمكن الوصول إليه مباشرة من خارج class.","Inheritance تسمح لصنف جديد بإعادة استخدام خصائص وسلوك صنف آخر."],code:'class Student {\nprivate:\n    int grade;\npublic:\n    Student(int g) { grade = g; }\n    void showGrade() {\n        cout << grade;\n    }\n};\nint main() {\n    Student s(95);\n    s.showGrade();\n}',codeExplain:"Student هو Class. المتغير s هو Object. الـ constructor يستقبل 95 ويخزنه في grade. الدالة showGrade تعرض الدرجة.",vocab:[["Object-Oriented Programming","البرمجة كائنية التوجه"],["Class","صنف / فئة"],["Object","كائن"],["Attribute / Property","خاصية"],["Method","دالة عضو"],["Constructor","باني الكائن"],["Encapsulation","التغليف"],["Inheritance","الوراثة"],["Polymorphism","تعدد الأشكال"],["Public","عام"],["Private","خاص"],["Instance","نسخة من الصنف"]]},
{title:"حل المشكلات والخوارزميات وهياكل البيانات",unit:"Advanced foundations",explain:"قبل كتابة الكود افهم المطلوب. Problem Solving هو تحليل المشكلة إلى أجزاء. Algorithm خوارزمية: خطوات مرتبة ومحدودة لحل المشكلة. Data Structure طريقة لتنظيم البيانات مثل Array وVector وStack وQueue. اختر البنية المناسبة حسب العمليات المطلوبة.",points:["حدد Input وOutput بوضوح.","قسّم المشكلة إلى خطوات صغيرة Decomposition.","اكتب Pseudocode أو ارسم Flowchart قبل الكود عند الحاجة.","Stack يعمل غالباً LIFO: آخر داخل أول خارج.","Queue يعمل FIFO: أول داخل أول خارج."],code:'// Pseudocode for finding the largest value\nlargest = first value\nfor each remaining value:\n    if value > largest:\n        largest = value\nprint largest',codeExplain:"نبدأ بأول قيمة كأكبر قيمة مؤقتة. نقارن كل قيمة بعدها بها. إذا وجدنا قيمة أكبر نحدّث largest. في النهاية نطبع الأكبر.",vocab:[["Algorithm","خوارزمية"],["Problem solving","حل المشكلات"],["Decomposition","تقسيم المشكلة"],["Pseudocode","شبه كود"],["Flowchart","مخطط انسيابي"],["Data structure","هيكل بيانات"],["Stack","مكدس"],["Queue","طابور"],["LIFO","آخر داخل أول خارج"],["FIFO","أول داخل أول خارج"],["Efficiency","كفاءة"],["Complexity","تعقيد"]]},
{title:"الاختبار وتصحيح الأخطاء والمشاريع الاحترافية",unit:"Professional workflow",explain:"الاحتراف ليس كتابة كود فقط. لازم تفهم المتطلبات Requirements، تخطط، تكتب كود واضح، تختبره، تصلح الأخطاء Debugging، وتوثق المشروع. Test Case حالة اختبار لها مدخلات ونتيجة متوقعة. Git يساعدك تتبع التغييرات. README يشرح المشروع وطريقة تشغيله.",points:["Syntax error خطأ في قواعد الكتابة.","Runtime error يحدث أثناء تشغيل البرنامج.","Logical error البرنامج يعمل لكن يعطي نتيجة خاطئة.","اختبر الحالات الطبيعية والحدية والقيم غير الصحيحة.","لا تضع كلمات مرور أو API keys داخل GitHub."],code:'// A simple test plan\nInput: 10, 20\nExpected output: 30\nActual output: 30\nResult: PASS',codeExplain:"نحدد المدخلات، النتيجة المتوقعة، ثم نقارنها بالنتيجة الفعلية. إذا تطابقت الحالة ناجحة PASS.",vocab:[["Requirement","متطلب"],["Test case","حالة اختبار"],["Expected result","النتيجة المتوقعة"],["Actual result","النتيجة الفعلية"],["Debugging","تصحيح الأخطاء"],["Bug","خطأ برمجي"],["Syntax error","خطأ في قواعد الكتابة"],["Runtime error","خطأ أثناء التشغيل"],["Logical error","خطأ منطقي"],["Version control","التحكم في الإصدارات"],["Repository","مستودع"],["Commit","حفظ تغيير"],["README","ملف شرح المشروع"],["Deployment","نشر التطبيق"]]}
];
const exams = [
{source:"Lecture 1 — Program structure & language basics",questions:[
["ما وظيفة #include <iostream>؟",["توفير أدوات الإدخال والإخراج","إنشاء حلقة","تعريف مصفوفة","إنهاء البرنامج"],0,"تتيح استخدام أدوات مثل cin وcout."],
["أين يبدأ تنفيذ برنامج C++ عادةً؟",["cout","main()","return","include"],1,"main هي نقطة بداية تنفيذ البرنامج."],
["ماذا تعرض cout << \"Hi\"; ؟",["تقرأ قيمة","تعرض Hi","توقف البرنامج","تعلن متغيراً"],1,"cout تطبع النص على المخرجات."],
["ما الفرق بين Keyword وIdentifier؟",["لا فرق","الكلمة المحجوزة لها معنى خاص والاسم يختاره المبرمج","كلاهما رقم","Identifier لا يمكن تسميته"],1,"مثل int كلمة محجوزة وstudentName اسم يختاره المبرمج."],
["ما وظيفة الفاصلة المنقوطة ; غالباً؟",["إنهاء التعليمة","بدء class","تعريف متغير","تشغيل البرنامج"],0,"تحدد نهاية كثير من تعليمات C++."]
]},
{source:"Lecture 2 — Variables, data types, input/output",questions:[
["أنسب نوع لتخزين 3.25 هو:",["int","double","char","bool"],1,"double مناسب للأعداد العشرية."],
["أنسب نوع لتخزين الحرف A هو:",["string","int","char","double"],2,"char يخزن حرفاً واحداً."],
["أي عامل يستخدم مع cin؟",["<<",">>","==","&&"],1,"cin >> variable يستقبل قيمة."],
["ماذا تعني int age = 18; ؟",["إعلان وتهيئة متغير","مقارنة متغيرين","حلقة تكرار","استدعاء دالة"],0,"تم إعلان age كعدد صحيح وتهيئته بالقيمة 18."],
["ما ناتج int x = 5 / 2; ؟",["2.5","2","3","0"],1,"قسمة عددين صحيحين تعطي الجزء الصحيح 2."]
]},
{source:"Lecture 3 — Operators & expressions",questions:[
["ما ناتج 7 % 2 ؟",["3","1","0","2"],1,"% تعطي باقي القسمة."],
["أي تعبير يقارن التساوي؟",["=","==","+=","!="],1,"== للمقارنة و= للإسناد."],
["متى تكون A && B صحيحة؟",["إذا A فقط صحيحة","إذا B فقط صحيحة","إذا الاثنان صحيحتان","دائماً"],2,"AND تتطلب تحقق الشرطين."],
["ما قيمة 5 + 2 * 3 ؟",["21","11","15","13"],1,"الضرب قبل الجمع، إذن 5 + 6 = 11."],
["لماذا نستخدم static_cast<double>(5)؟",["تحويل النوع صراحةً إلى double","إنشاء مصفوفة","حذف قيمة","تكرار الأمر"],0,"التحويل الصريح يساعد في الحصول على قسمة عشرية مثلاً."]
]},
{source:"Lecture 4 — Decision making, if/switch",questions:[
["ما وظيفة else؟",["تنفيذ البديل عندما if لا يتحقق","تعريف متغير","تكرار الكود","إنشاء دالة"],0,"else تنفذ عند كون شرط if false."],
["ما الخطأ المحتمل في if (score >= 50); ؟",["الفاصلة المنقوطة تنهي if مبكراً","لا يوجد أي احتمال","يصبح score نصاً","تتحول إلى for"],0,"قد تصبح التعليمة التالية خارج الشرط."],
["متى يكون switch مناسباً؟",["اختيار بين قيم أو حالات محددة","تكرار غير محدود","تخزين نص","تعريف مؤشر"],0,"switch يختار case مطابقاً لقيمة التعبير."],
["طالب ينجح إذا attendance >= 75 و grade >= 60. ما العامل المناسب؟",["||","&&","!","%"],1,"لازم الشرطان يتحققا معاً."],
["ما وظيفة default داخل switch؟",["حالة بديلة عند عدم تطابق case","تكرار case","إنهاء كل الدوال","إعلان ثابت"],0,"default تنفذ إذا لم تطابق أي case."]
]},
{source:"Lecture 6 — Problem-solving practice",questions:[
["ما أول خطوة قبل كتابة الحل؟",["فهم المشكلة والمتطلبات","كتابة أي كود","اختيار لون الشاشة","حذف المدخلات"],0,"حدد المطلوب والمدخلات والمخرجات أولاً."],
["إذا أدخل المستخدم -1 كعلامة توقف، يسمى هذا غالباً:",["Sentinel value","Array index","Constructor","Return type"],0,"قيمة Sentinel تنهي إدخال البيانات عند ظهورها."],
["لماذا نختبر حدود المجال؟",["للتأكد من صحة التعامل مع القيم قرب الحدود","لزيادة عدد الملفات","لتغيير اسم المتغير","لتجنب فهم المطلوب"],0,"القيم عند الحد وقبله وبعده تكشف أخطاء شائعة."],
["ما فائدة Pseudocode؟",["وصف خطوات الحل دون التقيد بصياغة لغة برمجة","تشغيل الكود مباشرة","تخزين بيانات المستخدم","ترجمة النص آلياً"],0,"يساعد على تخطيط المنطق قبل كتابة C++."],
["ما الفرق بين Syntax وLogical error؟",["الأول مخالفة قواعد الكتابة والثاني خطأ في منطق الحل","هما نفس الشيء","الأول في الشاشة والثاني في لوحة المفاتيح","لا يمكن اكتشافهما"],0,"الكود قد يكون صحيح الصياغة لكنه يحسب نتيجة خاطئة."]
]},
{source:"Lecture 7 — Functions",questions:[
["ما معنى void في تعريف الدالة؟",["لا ترجع قيمة","ترجع int","تستقبل مصفوفة فقط","دالة رئيسية"],0,"void يحدد عدم وجود قيمة إرجاع."],
["ما وظيفة return؟",["إرجاع قيمة أو إنهاء الدالة","بدء حلقة","تعريف متغير","إدخال قيمة"],0,"return يعيد القيمة إلى المستدعي عند وجود نوع إرجاع."],
["ما الفرق بين Parameter وArgument؟",["Parameter في تعريف الدالة وArgument القيمة عند الاستدعاء","هما متطابقان دائماً","Argument اسم الملف","Parameter هو الناتج"],0,"مثلاً int add(int x) فيها x parameter وadd(5) فيها 5 argument."],
["ماذا تعني int &x كمعامل؟",["تمرير بالمرجع","تمرير نسخة دائماً","مؤشر نصي","مصفوفة ثنائية"],0,"Reference يربط المعامل بالمتغير الأصلي."],
["ما فائدة تقسيم البرنامج إلى دوال؟",["إعادة الاستخدام وتنظيم الحل","منع تشغيل البرنامج","زيادة الأخطاء","إلغاء المتغيرات"],0,"الدوال تجعل الكود منظماً وأسهل في الاختبار وإعادة الاستخدام."]
]},
{source:"Lecture 8 — Arrays",questions:[
["كم عنصراً تخزن int a[6] ؟",["5","6","7","لا شيء"],1,"الحجم 6 عناصر."],
["ما أول index في C++ array؟",["1","-1","0","6"],2,"الفهرسة تبدأ من صفر."],
["ما آخر index في int a[6] ؟",["6","5","4","7"],1,"المؤشرات الصحيحة من 0 إلى 5."],
["أي شرط يمر على كل عناصر مصفوفة حجمها 6؟",["i <= 6","i < 6","i < 7","i == 6"],1,"i تبدأ من صفر وتتوقف قبل 6."],
["في matrix[row][column]، ماذا يمثل index الأول؟",["الصف","العمود","عدد المصفوفات","القيمة"],0,"الفهرس الأول للصف والثاني للعمود."]
]}
];
const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const KEY="cea_arabic_track_v1";let saved={};
try{saved=JSON.parse(localStorage.getItem(KEY)||"{}")}catch{}
let lessonIndex=0,examIndex=0;
function save(){localStorage.setItem(KEY,JSON.stringify(saved))}
function init(){
 const nav=$(".tabs"),footer=document.querySelector("footer");
 if(!nav||!footer)return;
 if(!document.querySelector('[data-view="arabic-academy"]')){
 const b=document.createElement("button");b.className="tab";b.dataset.view="arabic-academy";b.textContent="الشرح العربي + English";nav.appendChild(b);
 }
 if(!$("#arabic-academy")){
 const sec=document.createElement("section");sec.id="arabic-academy";sec.className="view cea-arabic";
 sec.innerHTML='<div class="cea-head"><div><p class="eyebrow">ARABIC EXPLANATIONS · ENGLISH MEMORY · UNIVERSITY PRACTICE</p><h2>مسارك من الصفر للاحتراف</h2><p>افهم البرمجة بالعربي، احفظ المصطلح بالإنجليزي، وتدرّب على أسئلة الجامعة.</p></div><div class="cea-count" id="ceaLearnedCount">0 كلمة محفوظة</div></div><div class="cea-layout"><aside class="cea-side"><h3>منهج البرمجة</h3><div id="ceaLessonList"></div><hr><h3>مراجعة الجامعة</h3><div id="ceaExamList"></div></aside><div class="cea-main"><div id="ceaLesson"></div><div class="cea-vocab" id="ceaVocab"></div><div class="cea-practice" id="ceaPractice"></div><div class="cea-exam" id="ceaExam"></div></div></div>';
 footer.parentNode.insertBefore(sec,footer);
 }
 nav.addEventListener("click",e=>{const b=e.target.closest('[data-view="arabic-academy"]');if(b){document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id==="arabic-academy"));document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t===b));renderAll();window.scrollTo({top:0,behavior:"smooth"});}});
 renderAll();
}
function renderLists(){
 $("#ceaLessonList").innerHTML=lessons.map((l,i)=>'<button class="cea-listbtn '+(i===lessonIndex?"active":"")+'" data-lesson="'+i+'"><span>'+String(i+1).padStart(2,"0")+'</span>'+esc(l.title)+'</button>').join("");
 $("#ceaExamList").innerHTML=exams.map((e,i)=>'<button class="cea-listbtn '+(i===examIndex?"active":"")+'" data-exam="'+i+'">'+esc(e.source)+'</button>').join("");
 $("#ceaLearnedCount").textContent=Object.keys(saved.words||{}).filter(k=>saved.words[k]).length+" كلمة محفوظة";
}
function renderLesson(){
 const l=lessons[lessonIndex];
 $("#ceaLesson").innerHTML='<div class="cea-card"><div class="cea-meta">'+esc(l.unit)+' · الدرس '+(lessonIndex+1)+' من '+lessons.length+'</div><h3>'+esc(l.title)+'</h3><p class="cea-explain">'+esc(l.explain)+'</p><h4>النقاط المهمة</h4><ul>'+l.points.map(p=>'<li>'+esc(p)+'</li>').join("")+'</ul><h4>مثال عملي</h4><pre><code>'+esc(l.code)+'</code></pre><div class="cea-note"><b>شرح الكود بالعربي:</b> '+esc(l.codeExplain)+'</div><div class="cea-actions"><button class="cea-btn" id="ceaPrev" '+(lessonIndex===0?"disabled":"")+'>الدرس السابق</button><button class="cea-btn primary" id="ceaNext" '+(lessonIndex===lessons.length-1?"disabled":"")+'>الدرس التالي ←</button></div></div>';
 $("#ceaVocab").innerHTML='<div class="cea-card"><div class="cea-cardhead"><div><div class="cea-meta">ENGLISH VOCABULARY</div><h3>كلمات لازم تحفظها وتعرف تترجمها</h3></div><span>'+l.vocab.length+' مصطلح</span></div><p class="cea-muted">اقرأ الكلمة الإنجليزية، انطقها، غطِّ الترجمة وحاول تفتكر معناها، ثم علّم أنك حفظتها.</p><div class="cea-wordgrid">'+l.vocab.map((w,i)=>{const id=lessonIndex+"-"+i;return '<div class="cea-word"><div><b>'+esc(w[0])+'</b><span>'+esc(w[1])+'</span></div><label><input type="checkbox" data-word="'+id+'" '+(saved.words?.[id]?"checked":"")+'> حفظتها</label></div>'}).join("")+'</div></div>';
 $("#ceaPractice").innerHTML='<div class="cea-card"><div class="cea-meta">TRANSLATION PRACTICE</div><h3>اختبر ترجمتك</h3><p class="cea-muted">اكتب معنى المصطلح التالي بالعربي. ستظهر لك الإجابة بعد المحاولة.</p><div class="cea-translate" id="ceaTranslate"></div></div>';
 const idx=(saved.practiceIndex||0)%l.vocab.length,w=l.vocab[idx];
 $("#ceaTranslate").innerHTML='<div class="cea-term">'+esc(w[0])+'</div><input id="ceaTranslation" placeholder="اكتب الترجمة بالعربي هنا"><button class="cea-btn primary" id="ceaCheckTranslation">تحقق من الإجابة</button><p id="ceaTranslationResult" aria-live="polite"></p><button class="cea-btn" id="ceaNextWord">كلمة تالية</button>';
 $("#ceaExam").innerHTML="";
}
function renderExam(){
 const ex=exams[examIndex];
 $("#ceaExam").innerHTML='<div class="cea-card"><div class="cea-meta">UNIVERSITY QUESTION BANK · '+esc(ex.source)+'</div><h3>تدريب على أسئلة الجامعة</h3><p class="cea-muted">5 أسئلة اختيار من متعدد. النجاح من 4 إجابات صحيحة. الأسئلة مبنية على موضوعات المحاضرة ومصاغة للتدريب.</p><form id="ceaExamForm">'+ex.questions.map((q,i)=>'<fieldset class="cea-question"><legend>'+(i+1)+'. '+esc(q[0])+'</legend>'+q[1].map((o,j)=>'<label><input type="radio" name="cea-q-'+i+'" value="'+j+'"> '+esc(o)+'</label>').join("")+'</fieldset>').join("")+'<button class="cea-btn primary" type="submit">صحح الاختبار</button></form><div id="ceaExamResult" aria-live="polite"></div></div>';
}
function renderAll(){renderLists();renderLesson();renderExam();}
document.addEventListener("click",e=>{
 const lb=e.target.closest("[data-lesson]");if(lb){lessonIndex=Number(lb.dataset.lesson);renderAll();}
 const eb=e.target.closest("[data-exam]");if(eb){examIndex=Number(eb.dataset.exam);renderAll();}
 if(e.target.id==="ceaPrev"){lessonIndex=Math.max(0,lessonIndex-1);renderAll();}
 if(e.target.id==="ceaNext"){lessonIndex=Math.min(lessons.length-1,lessonIndex+1);renderAll();}
 if(e.target.id==="ceaNextWord"){saved.practiceIndex=((saved.practiceIndex||0)+1)%lessons[lessonIndex].vocab.length;save();renderLesson();}
 if(e.target.id==="ceaCheckTranslation"){const l=lessons[lessonIndex],w=l.vocab[(saved.practiceIndex||0)%l.vocab.length],answer=$("#ceaTranslation").value.trim();$("#ceaTranslationResult").textContent=answer?("المعنى الصحيح: "+w[1]+" — "+(answer.includes(w[1])?"إجابة جيدة!":"راجع الترجمة ثم أعد المحاولة.")):"اكتب إجابتك أولاً.";}
});
document.addEventListener("change",e=>{
 if(e.target.matches("[data-word]")){saved.words=saved.words||{};saved.words[e.target.dataset.word]=e.target.checked;save();$("#ceaLearnedCount").textContent=Object.keys(saved.words).filter(k=>saved.words[k]).length+" كلمة محفوظة";}
});
document.addEventListener("submit",e=>{
 if(e.target.id!=="ceaExamForm")return;
 e.preventDefault();const ex=exams[examIndex];let score=0,missing=[];
 ex.questions.forEach((q,i)=>{const a=document.querySelector('input[name="cea-q-'+i+'"]:checked');if(!a){missing.push(i+1);return;}if(Number(a.value)===q[2])score++;});
 const out=$("#ceaExamResult");
 if(missing.length){out.textContent="أكمل الأسئلة: "+missing.join("، ");return;}
 out.innerHTML='<h4>النتيجة: '+score+'/5 ('+(score*20)+'%) — '+(score>=4?"ناجح، ممتاز!":"راجع الإجابات وحاول مرة أخرى.")+'</h4>'+ex.questions.map((q,i)=>'<div class="cea-answer"><b>'+(i+1)+'. '+(Number(document.querySelector('input[name="cea-q-'+i+'"]:checked').value)===q[2]?"✓ صحيح":"✗ غير صحيح")+'</b><p>'+esc(q[3])+'</p></div>').join("");
});
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();