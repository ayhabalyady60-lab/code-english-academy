(() => {
"use strict";
const $=(s,r=document)=>r.querySelector(s);
const escapeHTML=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const STORAGE="cea_arabic_mastery_v1";
const lessons=[
{title:"يعني إيه برمجة؟ وأول برنامج C++",goal:"تفهم معنى البرنامج واللغة والمترجم وتقرأ أول برنامج سطرًا سطرًا.",explain:[
["البرمجة ببساطة","البرمجة هي كتابة تعليمات واضحة ومنظمة للكمبيوتر حتى ينفذ مهمة. الكمبيوتر لا يخمّن قصدك؛ ينفذ التعليمات كما كُتبت."],
["البرنامج واللغة","البرنامج مجموعة تعليمات. لغة البرمجة هي اللغة التي نكتب بها هذه التعليمات. C++ لغة عالية المستوى نسبيًا وأسهل للبشر من لغة الآلة."],
["Compiler و Interpreter","وفق مذكرة المعمل: المترجم Compiler يترجم البرنامج إلى لغة الآلة قبل التنفيذ، بينما Interpreter ينفذ/يترجم التعليمات بالتتابع. المهم تعرف الفرق كما درسته في المقرر."],
["أجزاء أول برنامج","#include <iostream> يتيح أدوات الإدخال والإخراج. main() نقطة بداية البرنامج. cout تطبع على الشاشة. return 0 تعني انتهاءً ناجحًا في المثال المعتاد."],
["خطوات حل المشكلة","افهم المطلوب، حدد المدخلات والمخرجات، صمم خطوات الحل، اكتب الكود، ثم اختبره. لا تبدأ بكتابة كود عشوائي."]
],code:'#include <iostream>\nusing namespace std;\nint main() {\n    cout << "Hello, world!";\n    return 0;\n}',note:"اقرأ الكود بصوتك: include = تضمين، main = الرئيسية، cout = إخراج، return = إرجاع."},
{title:"المتغيرات وأنواع البيانات والإدخال",goal:"تختار نوع البيانات الصحيح وتقرأ وتطبع القيم.",explain:[
["المتغير Variable","مكان مسمى في الذاكرة نخزن فيه قيمة. يمكن أن تتغير القيمة أثناء تشغيل البرنامج. اختر اسمًا يوضح الغرض مثل studentAge."],
["أنواع البيانات","int للأعداد الصحيحة، double للأعداد العشرية، char لحرف واحد بين علامتي اقتباس مفردتين، bool لقيمتي true/false، و string للنصوص."],
["Declaration و Initialization","Declaration تعريف المتغير ونوعه واسمه. Initialization إعطاؤه قيمة أولية. مثال: int age = 18;"],
["الإدخال والإخراج","cin مع >> لقراءة قيمة من المستخدم. cout مع << لعرضها. لاحظ اتجاه السهمين لأن الخلط بينهما خطأ شائع."],
["الثابت const","قيمة لا نغيّرها أثناء تنفيذ البرنامج. مثال: const double PI = 3.14; لا تحاول إسناد قيمة جديدة إلى PI."]
],code:'#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string name;\n    double mark;\n    cout << "Enter name and mark: ";\n    cin >> name >> mark;\n    cout << name << " : " << mark;\n    return 0;\n}',note:"cin >> name يقرأ كلمة واحدة حتى المسافة. لاحقًا ستتعلم getline لقراءة سطر كامل."},
{title:"المعاملات والشروط واتخاذ القرار",goal:"تفهم المقارنة والمنطق وتختار if أو else أو switch.",explain:[
["Assignment و Comparison","العلامة = تسند قيمة لمتغير. أما == فتقارن قيمتين وتنتج true أو false. لا تخلط بينهما."],
["معاملات المقارنة","== يساوي، != لا يساوي، > أكبر، < أصغر، >= أكبر من أو يساوي، <= أصغر من أو يساوي."],
["المعاملات المنطقية","&& تعني AND ويجب أن يكون الشرطان صحيحين. || تعني OR ويكفي تحقق شرط واحد. ! تعكس النتيجة."],
["if و else","if تنفذ الكود إذا تحقق الشرط. else تنفذ البديل إذا لم يتحقق. else if تسمح بفحص عدة حالات بالترتيب."],
["switch","تختار مسارًا حسب قيمة expression ومجموعة case. استخدم break لمنع الانتقال للحالة التالية دون قصد، وdefault للحالة غير المطابقة."]
],code:'int mark;\ncin >> mark;\nif (mark >= 50) {\n    cout << "Pass";\n} else {\n    cout << "Try again";\n}',note:"مثال المعمل: فحص موجب/سالب، زوجي/فردي، درجات A/B/C، وآلة حاسبة باستخدام switch."},
{title:"الحلقات والتكرار",goal:"تختار while أو do-while أو for وتمنع الحلقة اللانهائية.",explain:[
["يعني إيه Loop؟","الحلقة جزء من البرنامج يكرر تنفيذ تعليمات. نستخدمها بدل كتابة نفس السطر مرات كثيرة."],
["while","تفحص الشرط أولًا؛ إذا كان صحيحًا تنفذ الجسم ثم تعود لفحص الشرط. قد لا تعمل ولا مرة إذا كان الشرط خطأ من البداية."],
["do-while","تنفذ الجسم أولًا ثم تفحص الشرط؛ لذلك تنفذ مرة واحدة على الأقل."],
["for","مناسبة غالبًا عندما يكون عدد التكرارات معروفًا. تتكون من بداية، شرط، وتحديث."],
["break و continue","break تنهي الحلقة الحالية. continue تتخطى بقية التكرار الحالي وتنتقل للتكرار التالي. انتبه ألا تتخطى تحديث العداد في while فتسبب تكرارًا لا نهائيًا."]
],code:'for (int i = 1; i <= 5; i++) {\n    cout << i << " ";\n}',note:"تدريبات المعمل: مجموع الأعداد الفردية حتى N، جدول الضرب، factorial، التحقق من صحة الإدخال، والحلقات المتداخلة."},
{title:"الدوال Functions",goal:"تكتب دالة وتستدعيها وتفهم parameters و return و &.",explain:[
["ما هي الدالة؟","كتلة كود لها اسم ومهمة محددة. نكتبها مرة ثم نستدعيها كلما احتجناها. هذا يقلل التكرار وينظم البرنامج."],
["تعريف واستدعاء","Function definition تحتوي جسم الدالة. Function call هو تشغيلها بكتابة اسمها والأقواس. قد نكتب prototype قبل main ثم التعريف بعده."],
["Parameters و Arguments","Parameter متغير في تعريف الدالة يستقبل البيانات. Argument القيمة الفعلية التي نرسلها عند الاستدعاء."],
["void و return","void تعني أن الدالة لا تعيد قيمة. إذا كانت الدالة int أو double مثلًا، فعليها إرجاع قيمة مناسبة باستخدام return."],
["Pass by value و Pass by reference","بالقيمة: الدالة تستقبل نسخة فلا يتغير الأصل. بالمرجع: نضع & قبل اسم parameter ليشير إلى المتغير الأصلي، ويمكن أن تغيّره الدالة."],
["Scope و Overloading","Scope هو نطاق صلاحية المتغير. Local داخل دالة/بلوك، وGlobal خارج الدوال. Overloading يسمح بنفس اسم الدالة مع اختلاف عدد أو أنواع parameters."]
],code:'int add(int a, int b) {\n    return a + b;\n}\nvoid increase(int &x) {\n    x++;\n}\nint main() {\n    int n = 4;\n    increase(n);\n    cout << add(n, 3); // 8\n}',note:"ملف Functions Lab يطلب: sum، isEven، أكبر ثلاثة أعداد، مساحة مستطيل، swap بالمرجع، overloading، وعدّ الأعداد الزوجية في array."},
{title:"المصفوفات والنصوص والمراجع",goal:"تخزن مجموعة قيم وتستخدم الفهارس بأمان.",explain:[
["Array","المصفوفة تخزن عدة عناصر من نفس النوع تحت اسم واحد. مثال int marks[5]; يحجز خمسة عناصر."],
["Index","الفهرس يبدأ من صفر. في marks[5] الفهارس الصحيحة هي 0 و1 و2 و3 و4. استخدام marks[5] خروج عن حدود المصفوفة."],
["Loop مع Array","نستخدم for للمرور على العناصر. إذا كان عدد العناصر 5 فغالبًا الشرط i < 5 وليس i <= 5."],
["String","النص سلسلة من الحروف. يمكن استخدام length لمعرفة عدد الحروف، والفهرس للوصول لحرف."],
["تمرير Array إلى دالة","غالبًا نمرر المصفوفة ومعها حجمها؛ لأن الدالة تحتاج معرفة عدد العناصر حتى تمر عليها بأمان."]
],code:'int marks[5] = {80, 75, 90, 65, 88};\nint total = 0;\nfor (int i = 0; i < 5; i++) {\n    total += marks[i];\n}\ndouble average = total / 5.0;\ncout << average;',note:"تأكد من تهيئة المصفوفة وعدم الوصول إلى index خارج النطاق. لا تستخدم arr[size] لقراءة آخر عنصر؛ آخر فهرس هو size - 1."},
{title:"البرمجة كائنية التوجه OOP",goal:"تفهم class و object و attributes و methods والمفاهيم الأساسية.",explain:[
["Class","الفئة أو الصنف هو مخطط يحدد البيانات والسلوك الذي ستملكه الكائنات. مثال Student يحدد بيانات الطالب ودواله."],
["Object","الكائن نسخة فعلية منشأة من class. Student myStudent; ينشئ كائنًا اسمه myStudent."],
["Attributes و Methods","Attributes أو properties هي البيانات مثل name و age. Methods هي الدوال التابعة للفئة مثل introduce()."],
["Constructor","دالة خاصة تُستخدم لتهيئة الكائن عند إنشائه، واسمها يطابق اسم class ولا تملك نوع إرجاع."],
["Encapsulation","تجميع البيانات والدوال المرتبطة داخل class والتحكم في الوصول باستخدام public و private و protected."],
["Inheritance و Polymorphism","Inheritance تسمح لفئة مشتقة بإعادة استخدام/توسيع فئة أساسية. Polymorphism تعني تعدد الأشكال؛ نفس الواجهة قد ينتج عنها سلوك مختلف حسب نوع الكائن."]
],code:'#include <iostream>\n#include <string>\nusing namespace std;\nclass Student {\npublic:\n    string name;\n    Student(string n) : name(n) {}\n    void introduce() {\n        cout << "I am " << name;\n    }\n};\nint main() {\n    Student s("Mona");\n    s.introduce();\n}',note:"الوصول إلى عضو الكائن يكون غالبًا باستخدام النقطة: s.name أو s.introduce()."},
{title:"حل المشكلات وهياكل البيانات",goal:"تحول المشكلة إلى خطوات وتختار بنية البيانات المناسبة.",explain:[
["Algorithm","الخوارزمية خطوات محددة ومنتهية لحل مشكلة. يجب أن تكون الخطوات واضحة وقابلة للتنفيذ."],
["Decomposition","تقسيم المشكلة الكبيرة إلى أجزاء أصغر يسهل فهمها واختبارها."],
["Vector","حاوية تشبه array لكنها قابلة لتغيير الحجم أثناء التشغيل، وتستخدم من مكتبة vector."],
["Stack و Queue","Stack يعمل بمبدأ LIFO: آخر عنصر يدخل هو أول عنصر يخرج. Queue يعمل بمبدأ FIFO: أول عنصر يدخل هو أول عنصر يخرج."],
["اختيار البنية","اختر البنية حسب العمليات المطلوبة: وصول بالفهرس، إضافة وحذف، ترتيب، أو بحث. لا تختَرها عشوائيًا."]
],code:'#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> values = {4, 7, 2};\n    values.push_back(9);\n    for (int value : values) cout << value << " ";\n}',note:"فكر دائمًا في input و process و output قبل التنفيذ."},
{title:"الاختبار وتصحيح الأخطاء وGit",goal:"تختبر برنامجك وتقرأ الأخطاء وتوثق مشروعك.",explain:[
["Debugging","عملية البحث عن سبب الخطأ وإصلاحه. لا تغيّر الكود عشوائيًا؛ افهم الرسالة وحدد السطر والقيمة المتوقعة."],
["Testing","اختبار البرنامج بمقارنة النتيجة الفعلية بالنتيجة المتوقعة. اختبر الحالات العادية والحدية والمدخلات غير الصحيحة."],
["Boundary cases","قيم على حدود الشرط مثل 49 و50 و51 إذا كان النجاح يبدأ من 50."],
["Version Control","نظام يسجل تغييرات الملفات مع الوقت. Git يساعدك ترجع لإصدارات سابقة وتتعاون مع فريق."],
["README و GitHub","README يشرح فكرة المشروع وتشغيله وميزاته. لا ترفع كلمات مرور أو API keys أو بيانات سرية إلى المستودع."]
],code:'// Example test idea\nint actual = 2 + 3;\nint expected = 5;\nif (actual == expected) {\n    cout << "Test passed";\n} else {\n    cout << "Test failed";\n}',note:"المشروع الاحترافي لا يكتفي بأنه يعمل مرة واحدة؛ يجب أن يكون مفهومًا ومختبرًا وموثقًا."},
{title:"مشاريع عملية والاستعداد للاحتراف",goal:"تطبق المعرفة في برامج حقيقية وتشرح قراراتك.",explain:[
["ابدأ صغيرًا","ابدأ ببرنامج آلة حاسبة أو حساب درجات. حدد المطلوب والمدخلات والمخرجات قبل كتابة الكود."],
["قسّم البرنامج","استخدم دوالًا لكل مهمة، ثم اجمع البيانات في arrays أو vectors، وبعدها استخدم classes عندما يصبح التصميم مناسبًا."],
["اختبر كل جزء","جرّب قيمًا طبيعية وحدية وخاطئة. سجّل الأخطاء التي وجدتها وكيف أصلحتها."],
["استخدم Git","احفظ التغييرات في commits صغيرة برسائل واضحة. لا تضع كل المشروع في commit واحد مبهم."],
["اعرض مشروعك","اشرح المشكلة، الحل، الأدوات، أهم ميزة، ما اختبرته، وما الذي ستطوره لاحقًا. تدرب على شرح ذلك بالعربية ثم بالإنجليزية."]
],code:'// Project workflow\n// 1. Understand the problem\n// 2. List requirements\n// 3. Design the solution\n// 4. Implement in small steps\n// 5. Test and debug\n// 6. Document and present',note:"الإتقان يحتاج ممارسة مستقلة ومشاريع وتغذية راجعة، وليس مشاهدة الشرح فقط."}
];
const words=[
["program","برنامج"],["programming","برمجة"],["programmer","مبرمج"],["computer","حاسوب"],["instruction","تعليمة"],["software","برمجيات"],["hardware","مكونات مادية"],["source code","الكود المصدري"],["machine code","لغة الآلة"],["compiler","مترجم برمجي"],["interpreter","مفسر"],["keyword","كلمة محجوزة"],["identifier","مُعرّف"],["syntax","قواعد كتابة الكود"],["statement","تعليمة برمجية"],["variable","متغير"],["constant","ثابت"],["memory","ذاكرة"],["data type","نوع بيانات"],["integer","عدد صحيح"],["floating-point","عدد عشري"],["character","حرف"],["Boolean","منطقي: صحيح/خطأ"],["string","سلسلة نصية"],["input","مدخلات"],["output","مخرجات"],["process","معالجة"],["operator","معامل"],["assignment","إسناد قيمة"],["comparison","مقارنة"],["condition","شرط"],["logical operator","معامل منطقي"],["loop","حلقة تكرار"],["iteration","تكرار واحد"],["counter","عداد"],["infinite loop","حلقة لا نهائية"],["function","دالة"],["call","استدعاء"],["parameter","معامل/وسيط في تعريف الدالة"],["argument","قيمة مُمررة للدالة"],["return value","قيمة مُعادة"],["scope","نطاق الصلاحية"],["local variable","متغير محلي"],["global variable","متغير عام"],["pass by value","تمرير بالقيمة"],["pass by reference","تمرير بالمرجع"],["array","مصفوفة"],["element","عنصر"],["index","فهرس"],["class","فئة/صنف"],["object","كائن"],["attribute","خاصية"],["method","دالة عضو"],["constructor","باني الكائن"],["encapsulation","تغليف"],["inheritance","وراثة"],["polymorphism","تعدد الأشكال"],["algorithm","خوارزمية"],["data structure","هيكل بيانات"],["stack","مكدس"],["queue","طابور"],["debugging","تصحيح الأخطاء"],["testing","اختبار"],["boundary case","حالة حدية"],["requirement","متطلب"],["documentation","توثيق"],["version control","التحكم في الإصدارات"],["repository","مستودع برمجي"],["commit","حفظ تغيير في Git"],["README","ملف شرح المشروع"],["feature","ميزة"],["bug","خطأ برمجي"],["solution","حل"],["reliable","موثوق"],["maintainable","سهل الصيانة"],["deployment","نشر التطبيق"]
];
const university=[
["في ملف Lab 1، ما المقصود بالبرنامج؟",["مجموعة تعليمات تنفذ مهمة","قطعة من الجهاز","لغة بشرية فقط","نوع ذاكرة"],0,"المعمل يعرّف البرنامج بأنه مجموعة تعليمات توجه الكمبيوتر لأداء مهمة.","Lab Manual 1"],
["أي نوع لغة أقرب لقراءة الإنسان؟",["Machine language","High-level language","Binary only","Assembly only"],1,"المعمل يميز اللغات عالية المستوى بأنها أقرب للقراءة البشرية.","Lab Manual 1"],
["أي أداة تترجم البرنامج كاملًا قبل التنفيذ حسب المقارنة في المعمل؟",["Interpreter","Compiler","Editor","Debugger"],1,"Compiler يترجم البرنامج كاملًا قبل التنفيذ وفق شرح المعمل.","Lab Manual 1"],
["أي عنصر يخزن قيمة يمكن أن تتغير أثناء التشغيل؟",["Constant","Variable","Keyword","Operator"],1,"المتغير موقع مسمى في الذاكرة ويمكن أن تتغير قيمته.","Lab Manual 1"],
["أي نوع يناسب قيمة مثل 12.75؟",["int","char","double","bool"],2,"double مناسب للأرقام العشرية.","Programming Questions"],
["أي عامل يستخدم مع cin لقراءة المدخلات؟",["<<",">>","==","&&"],1,"cin يستخدم مع معامل الاستخراج >>.","Lecture 1"],
["ما وظيفة cout؟",["قراءة البيانات","عرض البيانات","تكرار الأوامر","تعريف class"],1,"cout يعرض البيانات على الشاشة.","Lecture 1"],
["ما الفرق الصحيح بين = و ==؟",["كلاهما مقارنة","= إسناد و == مقارنة","= مقارنة و == إسناد","كلاهما إسناد"],1,"= يسند قيمة، و== يفحص التساوي.","Programming Questions"],
["أي شرط يحدد أن n من مضاعفات 5؟",["n / 5 == 0","n % 5 == 0","n * 5 == 0","n + 5 == 0"],1,"باقي القسمة يساوي صفرًا يعني أن العدد يقبل القسمة دون باقٍ.","Programming Questions"],
["إذا كان a=15 وb=6 من النوع int، فما نتيجة a/b؟",["2.5","2","3","خطأ ترجمة"],1,"القسمة بين عددين صحيحين تنتج 2 قبل أي تحويل لاحق.","Programming Questions"],
["أي مجموعة تختبر حد النجاح 500 بصورة مناسبة؟",["100،200،300","499،500،501","600،700،800","0،10،20"],1,"نختبر قيمة أقل من الحد وعنده وأكبر منه مباشرة.","Programming Questions"],
["أي تعبير يكافئ !(x > 10)؟",["x < 10","x >= 10","x <= 10","x == 10"],2,"نفي أكبر من 10 يعني أصغر من أو يساوي 10.","Programming Questions"],
["في switch، ماذا يحدث إذا لم تطابق أي case ولم توجد default؟",["تعمل كل الحالات","لا ينفذ أي case","يتوقف الكمبيوتر","تتكرر الحلقة"],1,"default هي المسار الاختياري للحالة التي لا تطابق case.","Programming Questions"],
["أي حلقة مناسبة غالبًا لعدد تكرارات معروف؟",["for","if","switch","class"],0,"ملف Lab 3 يذكر أن for مثالية لعدد تكرارات معروف.","Lab Manual 3"],
["أي حلقة تنفذ الجسم مرة واحدة على الأقل؟",["while","for","do-while","if"],2,"do-while تفحص الشرط بعد تنفيذ جسم الحلقة.","Lab Manual 3"],
["ما وظيفة break؟",["تخطي التكرار الحالي فقط","إنهاء الحلقة الحالية","إعادة تشغيل البرنامج","زيادة العداد"],1,"break تنهي الحلقة الحالية فورًا.","Lab Manual 3"],
["ما وظيفة continue؟",["إنهاء البرنامج","إنهاء كل الحلقات","تخطي بقية التكرار الحالي","إيقاف المترجم"],2,"continue ينتقل إلى التكرار التالي مع تنفيذ خطوات الفحص/التحديث المناسبة.","Lab Manual 3"],
["لماذا قد تصبح while لا نهائية إذا استخدمنا continue قبل i++؟",["لأن i لا تتغير في ذلك المسار","لأن cout يتوقف","لأن المتغير يصبح نصًا","لأن الحلقة تتحول إلى for"],0,"إذا تم تخطي تحديث i فسيظل الشرط صحيحًا وقد لا تنتهي الحلقة.","Programming Questions"],
["ما ناتج factorial للعدد 5؟",["15","25","120","60"],2,"5! = 1×2×3×4×5 = 120.","Programming Questions"],
["ما المقصود بـ parameter؟",["القيمة الفعلية عند الاستدعاء","متغير في تعريف الدالة يستقبل البيانات","اسم الملف","نتيجة الطباعة"],1,"هذا هو تعريف parameter في Functions Lab.","Functions Lab"],
["ما معنى void في نوع إرجاع الدالة؟",["تعيد int","لا تعيد قيمة","تعيد نصًا","تعيد true دائمًا"],1,"void تعني أن الدالة لا تعيد قيمة.","Functions Lab"],
["ما أثر كتابة & قبل parameter؟",["تمرير نسخة مستقلة","تمرير بالمرجع ويمكن تغيير الأصل","تحويله إلى string","جعله ثابتًا"],1,"المرجع اسم آخر للمتغير نفسه وليس نسخة منه.","Functions Lab"],
["هل يمكن عمل overload بتغيير نوع الإرجاع فقط؟",["نعم دائمًا","لا، يجب اختلاف parameters","نعم إذا كان الاسم طويلًا","فقط مع void"],1,"Functions Lab يوضح ضرورة اختلاف عدد أو نوع أو ترتيب parameters.","Functions Lab"],
["ما أول فهرس في مصفوفة C++؟",["1","-1","0","5"],2,"فهرسة المصفوفات تبدأ من الصفر.","CF117 fundamentals"],
["إذا كان حجم المصفوفة 5، ما شرط المرور الآمن المعتاد؟",["i <= 5","i < 5","i < 6","i == 5"],1,"الفهارس من 0 إلى 4؛ لذلك i < 5.","CF117 fundamentals"],
["ما المقصود بـ class في OOP؟",["نسخة من كائن","مخطط يحدد البيانات والسلوك","حلقة تكرار","عامل منطقي"],1,"class يحدد خصائص وسلوك الكائنات التي تنشأ منه.","Course learning path"]
];
let state={};
try{state=JSON.parse(localStorage.getItem(STORAGE)||"{}")||{}}catch{state={}}
const learned=new Set(Array.isArray(state.learned)?state.learned:[]);
let activeTab="lesson",flashIndex=0,showMeaning=false,questionIndex=0,score=0,answered=false;
function save(){state.learned=[...learned];localStorage.setItem(STORAGE,JSON.stringify(state));}
function mount(){
 const classroom=$("#classroom");if(!classroom||$("#arabicMastery"))return;
 const hub=document.createElement("section");hub.id="arabicMastery";hub.className="arabic-mastery";
 hub.innerHTML='<div class="mastery-head"><p class="eyebrow">ARABIC EXPLANATION · ENGLISH MASTERY · UNIVERSITY PRACTICE</p><h2>من الصفر إلى التمكن في C++</h2><p>شرح عربي واضح، مصطلحات إنجليزية للحفظ والترجمة، وتدريب على أسئلة الجامعة.</p></div><div class="mastery-tabs"><button data-mastery="lesson" class="active">شرح البرمجة</button><button data-mastery="words">قاموس الحفظ</button><button data-mastery="uni">أسئلة الجامعة</button></div><div id="masteryPanel"></div>';
 const quiz=$("#classroom .quiz-panel");classroom.insertBefore(hub,quiz||null);
 hub.querySelectorAll("[data-mastery]").forEach(b=>b.addEventListener("click",()=>{activeTab=b.dataset.mastery;hub.querySelectorAll("[data-mastery]").forEach(x=>x.classList.toggle("active",x===b));render();}));
 render();
}
function currentLevel(){const h=$("#lessonHeading")?.textContent||"Level 01";const m=h.match(/Level\s+(\d+)/i);return Math.max(1,Math.min(10,m?Number(m[1]):1));}
function renderLesson(){
 const l=lessons[currentLevel()-1];
 $("#masteryPanel").innerHTML='<div class="mastery-summary"><b>هدف المستوى</b><p>'+escapeHTML(l.goal)+'</p></div>'+l.explain.map((x,i)=>'<article class="arabic-explain"><span class="mastery-number">'+String(i+1).padStart(2,"0")+'</span><div><h3>'+escapeHTML(x[0])+'</h3><p>'+escapeHTML(x[1])+'</p></div></article>').join("")+'<div class="mastery-code"><div><b>مثال C++</b><button id="copyMasteryCode" type="button">نسخ الكود</button></div><pre><code>'+escapeHTML(l.code)+'</code></pre><p>'+escapeHTML(l.note)+'</p></div><div class="mastery-summary"><b>طريقة مذاكرة المستوى</b><p>اقرأ الشرح بالعربي، اكتب المثال بنفسك دون نسخ، غيّر قيمة أو شرطًا، ثم اشرح ليه الناتج ظهر بهذا الشكل.</p></div>';
 $("#copyMasteryCode").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(l.code);$("#copyMasteryCode").textContent="تم النسخ";}catch{$("#copyMasteryCode").textContent="انسخ من مربع الكود";}});
}
function renderWords(){
 const w=words[flashIndex%words.length],done=learned.has(w[0]);
 $("#masteryPanel").innerHTML='<div class="vocab-stats"><b>الكلمات المحفوظة: '+learned.size+' / '+words.length+'</b><div class="vocab-track"><i style="width:'+(learned.size/words.length*100)+'%"></i></div></div><div class="flashcard"><span class="eyebrow">TECHNICAL ENGLISH · '+(flashIndex+1)+' / '+words.length+'</span><h2>'+escapeHTML(w[0])+'</h2><p class="flash-meaning" '+(showMeaning?"":"hidden")+'>'+escapeHTML(w[1])+'</p><button id="revealWord" class="secondary">'+(showMeaning?"إخفاء الترجمة":"اكشف المعنى بالعربي")+'</button><div class="flash-actions"><button id="prevWord">السابق</button><button id="nextWord">التالي</button></div><button id="markLearned" class="'+(done?"learned":"primary")+'">'+(done?"✓ محفوظة — اضغط لإلغاء":"علّمتها وحفظتها")+'</button></div><div class="translation-drill"><h3>اختبر نفسك في الترجمة</h3><p>ترجم الكلمة التالية في ذهنك ثم اكشف الإجابة.</p><button id="translationReveal" class="secondary">إظهار الإجابة</button><p id="translationAnswer" hidden>'+escapeHTML(w[0])+' = '+escapeHTML(w[1])+'</p></div><p class="mastery-hint">نصيحة: اكتب الكلمة ومعناها في كراستك، وارجع لها غدًا وبعد عدة أيام. الحفظ يحتاج مراجعة متباعدة.</p>';
 $("#revealWord").onclick=()=>{showMeaning=!showMeaning;renderWords();};
 $("#prevWord").onclick=()=>{flashIndex=(flashIndex-1+words.length)%words.length;showMeaning=false;renderWords();};
 $("#nextWord").onclick=()=>{flashIndex=(flashIndex+1)%words.length;showMeaning=false;renderWords();};
 $("#markLearned").onclick=()=>{if(done)learned.delete(w[0]);else learned.add(w[0]);save();renderWords();};
 $("#translationReveal").onclick=()=>{$("#translationAnswer").hidden=!$("#translationAnswer").hidden;};
}
function renderUni(){
 const q=university[questionIndex];
 $("#masteryPanel").innerHTML='<div class="university-heading"><div><span class="eyebrow">CF117 · INTRODUCTION TO PROGRAMMING</span><h3>تدريب على أسئلة الجامعة</h3></div><span class="question-count">'+(questionIndex+1)+' / '+university.length+'</span></div><div class="university-question"><p>'+escapeHTML(q[0])+'</p><div class="university-options">'+q[1].map((o,i)=>'<button class="uni-option" data-answer="'+i+'" '+(answered?"disabled":"")+'>'+String.fromCharCode(65+i)+') '+escapeHTML(o)+'</button>').join("")+'</div><div id="uniFeedback" class="uni-feedback" hidden></div><small>المصدر: '+escapeHTML(q[4])+'</small></div><div class="uni-controls"><button id="uniPrev" '+(questionIndex===0?"disabled":"")+' >السابق</button><b>النتيجة: '+score+' صحيحة</b><button id="uniNext">'+(questionIndex===university.length-1?"إعادة من البداية":"السؤال التالي")+'</button></div><p class="mastery-hint">جاوب بنفسك أولًا. بعد اختيار الإجابة سيظهر السبب بالعربي. هذه أسئلة تدريبية مبنية على ملفات المقرر الموجودة، وليست ادعاءً بأنها كل امتحانات الجامعة.</p>';
 $("#masteryPanel").querySelectorAll("[data-answer]").forEach(b=>b.onclick=()=>{if(answered)return;answered=true;const correct=Number(b.dataset.answer)===q[2];if(correct)score++;$("#masteryPanel").querySelectorAll("[data-answer]").forEach((x,i)=>{x.disabled=true;if(i===q[2])x.classList.add("right");else if(x===b)x.classList.add("wrong");});const fb=$("#uniFeedback");fb.hidden=false;fb.innerHTML='<b>'+(correct?"إجابة صحيحة ✓":"الإجابة الصحيحة: "+String.fromCharCode(65+q[2]))+'</b><p>'+escapeHTML(q[3])+'</p>';});
 $("#uniPrev").onclick=()=>{questionIndex=Math.max(0,questionIndex-1);answered=false;renderUni();};
 $("#uniNext").onclick=()=>{if(questionIndex===university.length-1){questionIndex=0;score=0;}else questionIndex++;answered=false;renderUni();};
}
function render(){if(activeTab==="lesson")renderLesson();else if(activeTab==="words")renderWords();else renderUni();}
const observer=new MutationObserver(()=>{if($("#arabicMastery")&&activeTab==="lesson")renderLesson();});
function init(){mount();const h=$("#lessonHeading");if(h)observer.observe(h,{childList:true,subtree:true,characterData:true});document.addEventListener("click",e=>{if(e.target.closest('[data-view="classroom"]')||e.target.closest('[data-go="classroom"]'))setTimeout(mount,80);});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();