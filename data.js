const curriculumData = [
  {
    semester: "الفصل الأول (MQ1): الخوارزميات البسيطة",
    lessons: [
      {
        id: "s1_l1",
        title: "1. مدخل إلى الخوارزميات والتمثيل (6 ساعات)",
        problem: "تحتاج المؤسسات إلى أتمتة الحسابات اليومية (المعدلات، الفواتير، المساحات). كيف نحلل المشكلة ونصمم خوارزميتها بهيكل سليم قبل كتابتها بلغة C++؟",
        notebookSummary: "<p><strong>1. منهجية حل المشكلة:</strong></p><ul><li><strong>تحليل المعطيات (Inputs):</strong> تحديد البيانات التي يدخلها المستخدم.</li><li><strong>المعالجة (Processing):</strong> القوانين والعمليات الحسابية والمنطقية.</li><li><strong>النتائج (Outputs):</strong> المخرجات المطلوب عرضها.</li></ul><p><strong>2. تعريف الخوارزمية وطرق تمثيلها:</strong></p><ul><li><strong>الخوارزمية:</strong> مجموعة خطوات منطقية متسلسلة ومتناهية لحل مسألة.</li><li><strong>المخطط الانسيابي (Flowchart):</strong> تمثيل رسومي بأشكال هندسية قياسية.</li><li><strong>الكود الزائف (Pseudo-code):</strong> تمثيل نصي منظم قريب من لغات البرمجة.</li></ul><p><strong>3. الهيكل العام للخوارزمية:</strong></p><ul><li><strong>الرأس (Header):</strong> اسم الخوارزمية.</li><li><strong>التصريحات (Declarations):</strong> تعريف الثوابت والمتغيرات.</li><li><strong>الجسم (Body):</strong> التعليمات المحصورة بين <code>Begin</code> و <code>End</code>.</li></ul>",
        criteria: [
          "الالتزام بالهيكل الثلاثي للخوارزمية.",
          "تحديد المدخلات والمخرجات بدقة قبل المعالجة.",
          "وضوح تسلسل الخطوات المنطقية."
        ],
        examples: [
          {
            title: "مثال 1 (بسيط): حساب مساحة ومحيط مستطيل",
            pseudocode: "Algorithm Rectangle\nVariables: L, W, Area, Perim : Float\nBegin\n  L <- 8.5; W <- 4.0\n  Area <- L * W\n  Perim <- (L + W) * 2\n  Write(Area, Perim)\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\nint main() {\n    float L = 8.5, W = 4.0;\n    cout << \"Area = \" << L * W << endl;\n    cout << \"Perimeter = \" << (L + W) * 2 << endl;\n    return 0;\n}"
          },
          {
            title: "مثال 2 (متوسط): حساب المعدل الفصلي الموزون (بالمعاملات)",
            pseudocode: "Algorithm Weighted_Avg\nVariables: Algo, DB, Net, Avg : Float\nBegin\n  Algo <- 15; DB <- 13; Net <- 14\n  Avg <- (Algo*4 + DB*3 + Net*2) / 9\n  Write(\"Weighted Average = \", Avg)\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\nint main() {\n    float Algo = 15, DB = 13, Net = 14;\n    float Avg = (Algo * 4 + DB * 3 + Net * 2) / 9.0;\n    cout << \"Weighted Average = \" << Avg << endl;\n    return 0;\n}"
          },
          {
            title: "مثال 3 (تطبيقي): حساب السعر النهائي مع الضريبة (TVA 19%)",
            pseudocode: "Algorithm Invoice_TVA\nVariables: HT, TTC : Float\nBegin\n  HT <- 5000\n  TTC <- HT + (HT * 0.19)\n  Write(\"TTC = \", TTC)\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\nint main() {\n    float HT = 5000;\n    float TTC = HT * 1.19;\n    cout << \"Final Price (TTC) = \" << TTC << \" DZD\" << endl;\n    return 0;\n}"
          }
        ],
        qcm: [
          { q: "ما هو الترتيب الصحيح لمراحل حل المشكلة؟", options: ["معالجة -> إدخال -> إخراج", "إدخال -> معالجة -> إخراج"], answer: 1 },
          { q: "أين تُكتب المتغيرات والثوابت في هيكل الخوارزمية؟", options: ["في قسم التصريحات قبل Begin", "بعد كلمة End"], answer: 0 }
        ],
        exercises: [
          { statement: "اكتب برنامجاً يحسب مساحة دائرة نصف قطرها R = 6.5 (علماً أن PI = 3.14).", solution: "#include <iostream>\nusing namespace std;\nint main() {\n    float R = 6.5, PI = 3.14;\n    cout << \"Circle Area = \" << PI * R * R;\n    return 0;\n}" },
          { statement: "اكتب برنامجاً يحول درجة الحرارة من مئوية (C = 30) إلى فهرنهايت بالقانون: F = (C * 1.8) + 32.", solution: "#include <iostream>\nusing namespace std;\nint main() {\n    float C = 30, F = (C * 1.8) + 32;\n    cout << \"Fahrenheit = \" << F;\n    return 0;\n}" },
          { statement: "احسب المسافة المقطوعة لسيارة تسير بسرعة V = 90 كم/سا خلال مدة T = 2.5 ساعة.", solution: "#include <iostream>\nusing namespace std;\nint main() {\n    float V = 90, T = 2.5;\n    cout << \"Distance = \" << V * T << \" km\";\n    return 0;\n}" }
        ],
        project: {
          statement: "صمم برنامج حساب تكلفة رحلة سيارة: يقرأ المسافة (450 كم)، استهلاك الوقود لكل 100 كم (6.5 لتر)، وسعر اللتر (45.6 دج) ليحسب التكلفة الإجمالية للوقود.",
          solution: "#include <iostream>\nusing namespace std;\nint main() {\n    float Dist = 450, Cons = 6.5, Price = 45.6;\n    float TotalCost = (Dist / 100.0) * Cons * Price;\n    cout << \"Total Fuel Cost = \" << TotalCost << \" DZD\" << endl;\n    return 0;\n}"
        }
      },
       {
        id: "s1_l2",
        title: "2. التصريحات والأنواع الأولية للبيانات (6 ساعات)",
        problem: "تتعامل البرامج مع بيانات مختلفة الطبيعة (أعداد صحيحة، أوزان عشرية، رموز، وحالات منطقية). كيف نحجز لكل بيانة الحجم المناسب في الذاكرة دون هدر أو أخطاء؟",
        notebookSummary: "<p><strong>1. الثوابت والمتغيرات:</strong></p><ul><li><strong>الثابت (Constant):</strong> مكان محجوز في الذاكرة يحمل قيمة ثابتة تُحدد عند التصريح ولا تتغير أثناء التشغيل (<code>const float PI = 3.14;</code>).</li><li><strong>المتغير (Variable):</strong> مكان محجوز تتغير قيمته أثناء تنفيذ البرنامج.</li></ul><p><strong>2. قواعد تسمية المعرّفات (Identifiers):</strong></p><ul><li>يبدأ الاسم بحرف أو شرطة سفلية (<code>_</code>) ولا يبدأ برقم أبداً، ويُمنع وجود مسافات أو رموز خاصة أو كلمات محجوزة.</li></ul><p><strong>3. الأنواع القياسية للبيانات:</strong></p><ul><li><strong>الصحيح (<code>int</code>):</strong> للأعداد بدون فاصلة. <strong>الحقيقي (<code>float</code>):</strong> للأعداد العشرية. <strong>الحرفي (<code>char</code>):</strong> لرمز واحد بين علامتي تنصيص مفردتين <code>'A'</code>. <strong>المنطقي (<code>bool</code>):</strong> يأخذ <code>true</code> (1) أو <code>false</code> (0).</li></ul>",
        criteria: [
          "خلو الكود من أخطاء التصريح وتوافق الأنواع.",
          "استخدام أقل عدد ممكن من المتغيرات.",
          "الالتزام بقواعد تسمية المعرفات."
        ],
        examples: [
          {
            title: "مثال 1 (بسيط): التصريح بالثوابت لحساب محيط دائرة",
            pseudocode: "Algorithm Circle_Const\nConstants: PI = 3.14159\nVariables: R, Perim : Float\nBegin\n  R <- 5.0\n  Perim <- 2 * PI * R\n  Write(Perim)\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\nint main() {\n    const float PI = 3.14159;\n    float R = 5.0;\n    cout << \"Perimeter = \" << 2 * PI * R << endl;\n    return 0;\n}"
          },
          {
            title: "مثال 2 (متوسط): استخدام الأنواع الأربعة لبطاقة متربص",
            pseudocode: "Algorithm Trainee_Card\nVariables: ID : Integer; Avg : Float; Group : Char; Admitted : Boolean\nBegin\n  ID <- 202612; Avg <- 15.80; Group <- 'A'; Admitted <- True\n  Write(ID, Group, Avg, Admitted)\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\nint main() {\n    int ID = 202612;\n    float Avg = 15.80;\n    char Group = 'A';\n    bool Admitted = true;\n    cout << \"ID: \" << ID << \" | Group: \" << Group << \" | Avg: \" << Avg << \" | Status: \" << Admitted << endl;\n    return 0;\n}"
          },
          {
            title: "مثال 3 (تطبيقي): التحويل بين الأنواع (Type Casting)",
            pseudocode: "Algorithm Type_Casting\nVariables: A, B : Integer; ExactDiv : Float\nBegin\n  A <- 7; B <- 2\n  ExactDiv <- Float(A) / B\n  Write(ExactDiv)\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\nint main() {\n    int A = 7, B = 2;\n    float ExactDiv = (float)A / B;\n    cout << \"Integer Div: \" << A / B << \" | Exact Div: \" << ExactDiv << endl;\n    return 0;\n}"
          }
        ],
        qcm: [
          { q: "أي من الأسماء التالية يُعد اسم متغير خاطئ في C++؟", options: ["total_sum", "sum2", "2sum"], answer: 2 },
          { q: "ماذا يطبع المترجم للمتغير bool flag = false؟", options: ["0", "false"], answer: 0 }
        ],
        exercises: [
          { statement: "صرح بثابت سرعة الضوء C = 300000 ومتغير زمن T = 3.5 واحسب المسافة D = C * T.", solution: "#include <iostream>\nusing namespace std;\nint main() {\n    const long C = 300000; float T = 3.5;\n    cout << \"Distance = \" << C * T << \" km\";\n    return 0;\n}" },
          { statement: "اكتب برنامجاً يحسب حاصل القسمة العشرية الدقيقة للعددين الصحيحين X = 19 و Y = 4.", solution: "#include <iostream>\nusing namespace std;\nint main() {\n    int X = 19, Y = 4;\n    cout << (float)X / Y;\n    return 0;\n}" },
          { statement: "صرح بمتغير حرفي يخزن الرمز '+' ومتغيرين صحيحين 10 و 20 واطبعها على شكل معادلة.", solution: "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 10, b = 20; char op = '+';\n    cout << a << \" \" << op << \" \" << b << \" = \" << a + b;\n    return 0;\n}" }
        ],
        project: {
          statement: "صمم برنامج حساب الراتب الصافي لموظف: يضم رقم الموظف (int)، الراتب القاعدي (55000 float)، الصنف ('B' char)، واقتطاع الضمان الاجتماعي (ثابت 9%).",
          solution: "#include <iostream>\nusing namespace std;\nint main() {\n    const float SS_RATE = 0.09;\n    int EmpID = 308; float Base = 55000; char Cat = 'B';\n    float Net = Base - (Base * SS_RATE);\n    cout << \"Emp #\" << EmpID << \" (Cat \" << Cat << \") -> Net Salary: \" << Net << \" DZD\";\n    return 0;\n}"
        }
      },
      {
        id: "s1_l3",
        title: "3. العمليات الأساسية: الإسناد، الإدخال والإخراج (6 ساعات)",
        problem: "يحتاج البرنامج للتفاعل مع المستخدم عبر استقبال المعطيات ومعالجتها بالتسلسل المنطقي ثم عرض النتائج بوضوح. كيف نتحكم في تدفق البيانات داخل الذاكرة؟",
        notebookSummary: "<p><strong>1. تسلسل الأوامر (Sequential Execution):</strong></p><ul><li>تُنفذ التعليمات سطراً بسطر من الأعلى للأسفل، وأي تغيير في الترتيب يغير النتيجة كلياً.</li></ul><p><strong>2. تعليمة الإسناد (Assignment):</strong></p><ul><li>وضع قيمة أو نتيجة عملية داخل متغير (<code>&lt;-</code> في الخوارزمية و<code>=</code> في C++).</li><li><strong>قاعدة:</strong> الطرف الأيسر يجب أن يكون اسم متغير واحد فقط.</li></ul><p><strong>3. الإدخال والإخراج والتعليقات:</strong></p><ul><li><strong>الإدخال:</strong> <code>cin &gt;&gt; X;</code> لقراءة البيانات من لوحة المفاتيح.</li><li><strong>الإخراج:</strong> <code>cout &lt;&lt; X;</code> لعرض النتائج على الشاشة.</li><li><strong>التعليقات:</strong> <code>//</code> للسطر الواحد و <code>/* ... */</code> لعدة أسطر.</li></ul>",
        criteria: [
          "الترتيب المنطقي الدقيق لتسلسل التعليمات.",
          "توثيق مراحل الكود بالتعليقات.",
          "الاستخدام الصحيح للمعاملات الحسابية (+, -, *, /, %)."
        ],
        examples: [
          {
            title: "مثال 1 (بسيط): تبديل قيمتي متغيرين باستعمال متغير وسيط",
            pseudocode: "Algorithm Swap_Temp\nVariables: A, B, Temp : Integer\nBegin\n  A <- 15; B <- 40\n  Temp <- A; A <- B; B <- Temp\n  Write(A, B)\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\nint main() {\n    int A = 15, B = 40, Temp;\n    Temp = A; A = B; B = Temp;\n    cout << \"A = \" << A << \", B = \" << B << endl;\n    return 0;\n}"
          },
          {
            title: "مثال 2 (متوسط): تحويل المدة الزمنية بالثواني إلى ساعات ودقائق وثوانٍ",
            pseudocode: "Algorithm Convert_Time\nVariables: Sec, H, M, S : Integer\nBegin\n  Sec <- 7385\n  H <- Sec DIV 3600; M <- (Sec MOD 3600) DIV 60; S <- Sec MOD 60\n  Write(H, M, S)\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\nint main() {\n    int Sec = 7385;\n    int H = Sec / 3600, M = (Sec % 3600) / 60, S = Sec % 60;\n    cout << H << \"h : \" << M << \"m : \" << S << \"s\" << endl;\n    return 0;\n}"
          },
          {
            title: "مثال 3 (تطبيقي): تفكيك عدد من 3 أرقام واستخراج الآحاد والعشرات والمئات",
            pseudocode: "Algorithm Split_Digits\nVariables: N, U, T, H : Integer\nBegin\n  N <- 485\n  H <- N DIV 100; T <- (N MOD 100) DIV 10; U <- N MOD 10\n  Write(H, T, U)\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\nint main() {\n    int N = 485;\n    cout << \"Hundreds: \" << N / 100 << \" | Tens: \" << (N % 100) / 10 << \" | Units: \" << N % 10 << endl;\n    return 0;\n}"
          }
        ],
        qcm: [
          { q: "ما هو ناتج العملية (23 % 5) في C++؟", options: ["4", "3"], answer: 1 },
          { q: "أي تعليمة إسناد صحيحة برمجياً؟", options: ["X = X + 5;", "X + 5 = Y;"], answer: 0 }
        ],
        exercises: [
          { statement: "بدّل قيمتي A = 12 و B = 30 دون استعمال متغير ثالث (باستعمال الجمع والطرح).", solution: "#include <iostream>\nusing namespace std;\nint main() {\n    int A = 12, B = 30;\n    A = A + B; B = A - B; A = A - B;\n    cout << \"A=\" << A << \", B=\" << B;\n    return 0;\n}" },
          { statement: "اكتب برنامجاً يعكس رقماً مكوناً من خانتين (مثلاً 74 يصبح 47) باستعمال القسمة وباقي القسمة.", solution: "#include <iostream>\nusing namespace std;\nint main() {\n    int N = 74, Rev = (N % 10) * 10 + (N / 10);\n    cout << \"Reversed = \" << Rev;\n    return 0;\n}" },
          { statement: "حوّل 500 يوم إلى سنوات وأسابيع وأيام متبقية (باعتبار السنة 365 يوماً والأسبوع 7 أيام).", solution: "#include <iostream>\nusing namespace std;\nint main() {\n    int Days = 500;\n    cout << Days/365 << \" Years, \" << (Days%365)/7 << \" Weeks, \" << (Days%365)%7 << \" Days\";\n    return 0;\n}" }
        ],
        project: {
          statement: "صمم برنامج صراف آلي (ATM) يستقبل مبلغاً مالياً (8700 دج) ويحسب أقل عدد ممكن من الأوراق النقدية من فئة 2000 دج، 1000 دج، 500 دج، و 200 دج.",
          solution: "#include <iostream>\nusing namespace std;\nint main() {\n    int Amt = 8700;\n    cout << \"2000: \" << Amt/2000 << \" | \"; Amt %= 2000;\n    cout << \"1000: \" << Amt/1000 << \" | \"; Amt %= 1000;\n    cout << \"500: \"  << Amt/500  << \" | \"; Amt %= 500;\n    cout << \"200: \"  << Amt/200  << endl;\n    return 0;\n}"
        }
      },
      {
        id: "s1_l4",
        title: "4. بنيات التحكم الشرطية: الاختيار (8 ساعات)",
        problem: "تحتاج البرامج الذكية لاتخاذ قرارات مختلفة حسب المعطيات (تحديد التقدير، حساب الضرائب، أو توجيه المستخدم). كيف نكسر التسلسل الخطي للتعليمات؟",
        notebookSummary: "<p><strong>1. تعريف بنيات التحكم الشرطية:</strong></p><ul><li>تعليمات تسمح بتغيير مسار تنفيذ البرنامج بناءً على تحقق شرط منطقي (صحيح أو خطأ).</li></ul><p><strong>2. الاختيار البسيط والبديل (If / Else):</strong></p><ul><li><strong>البسيط (If):</strong> ينفذ الأوامر إذا تحقق الشرط فقط.</li><li><strong>البديل (If ... Else):</strong> ينفذ الكتلة الأولى عند تحقق الشرط، والثانية (Else) عند عدم تحققه.</li><li><strong>المتداخل (Else If):</strong> لفحص عدة مجالات متتالية.</li></ul><p><strong>3. الاختيار المتعدد (Switch):</strong></p><ul><li>تُستخدم للقيم الثابتة لمتغير واحد (عدد صحيح <code>int</code> أو حرف <code>char</code>)، ويجب إنهاء كل حالة بـ <code>break</code>.</li></ul><p><strong>4. معاملات الربط المنطقي:</strong></p><ul><li>و (<code>&amp;&amp;</code>)، أو (<code>||</code>)، النفي (<code>!</code>)، والمساواة (<code>==</code>).</li></ul>",
        criteria: [
          "تغطية جميع المجالات الممكنة دون ثغرات منطقية.",
          "اختيار البنية الأنسب (If للمجالات، Switch للقيم المحددة).",
          "التحقق من صحة المدخلات قبل المعالجة."
        ],
        examples: [
          {
            title: "مثال 1 (بسيط): التحقق من زوجية عدد وإشارته",
            pseudocode: "Algorithm Even_Odd\nVariables: N : Integer\nBegin\n  N <- 14\n  If (N MOD 2 = 0) Then Write(\"Even\") Else Write(\"Odd\") EndIf\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\nint main() {\n    int N = 14;\n    if (N % 2 == 0) cout << N << \" is Even\" << endl;\n    else cout << N << \" is Odd\" << endl;\n    return 0;\n}"
          },
          {
            title: "مثال 2 (متوسط): تحديد تقدير المتربص حسب المعدل (Else If)",
            pseudocode: "Algorithm Grade_Mention\nVariables: Note : Float\nBegin\n  Note <- 15.5\n  If (Note >= 16) Then Write(\"Very Good\")\n  Else If (Note >= 14) Then Write(\"Good\")\n  Else If (Note >= 10) Then Write(\"Pass\")\n  Else Write(\"Fail\") EndIf\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\nint main() {\n    float Note = 15.5;\n    if (Note < 0 || Note > 20) cout << \"Invalid\";\n    else if (Note >= 16) cout << \"Very Good\";\n    else if (Note >= 14) cout << \"Good\";\n    else if (Note >= 10) cout << \"Pass\";\n    else cout << \"Fail\";\n    return 0;\n}"
          },
          {
            title: "مثال 3 (تطبيقي): قائمة اختيار التخصصات باستخدام Switch",
            pseudocode: "Algorithm Specialty_Menu\nVariables: Choice : Integer\nBegin\n  Choice <- 2\n  Switch (Choice)\n    Case 1: Write(\"Networking\")\n    Case 2: Write(\"Programming\")\n    Default: Write(\"Other\")\n  EndSwitch\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\nint main() {\n    int Choice = 2;\n    switch (Choice) {\n        case 1: cout << \"Networking\"; break;\n        case 2: cout << \"Programming\"; break;\n        case 3: cout << \"Databases\"; break;\n        default: cout << \"Invalid Choice\";\n    }\n    return 0;\n}"
          }
        ],
        qcm: [
          { q: "متى يكون الشرط (A && B) صحيحاً؟", options: ["إذا كان كلا الشرطين صحيحين معاً", "إذا كان أحدهما فقط صحيحاً"], answer: 0 },
          { q: "هل تقبل بنية switch مقارنة الأعداد العشرية (float)؟", options: ["لا، تقبل الأعداد الصحيحة والحروف فقط", "نعم دائماً"], answer: 0 }
        ],
        exercises: [
          { statement: "اكتب برنامجاً يستخرج العدد الأكبر بين ثلاثة أعداد A = 18, B = 42, C = 29.", solution: "#include <iostream>\nusing namespace std;\nint main() {\n    int A = 18, B = 42, C = 29, Max = A;\n    if (B > Max) Max = B; if (C > Max) Max = C;\n    cout << \"Max = \" << Max;\n    return 0;\n}" },
          { statement: "تحقق مما إذا كانت السنة Y = 2024 سنة كبيسة (تقبل القسمة على 4 ولا تقبل على 100، أو تقبل على 400).", solution: "#include <iostream>\nusing namespace std;\nint main() {\n    int Y = 2024;\n    if ((Y % 4 == 0 && Y % 100 != 0) || (Y % 400 == 0)) cout << \"Leap Year\";\n    else cout << \"Normal Year\";\n    return 0;\n}" },
          { statement: "استعمل switch لقراءة حرف التقدير ('A', 'B', 'C', 'F') وطباعة الوصف المقابل له.", solution: "#include <iostream>\nusing namespace std;\nint main() {\n    char G = 'B';\n    switch(G) { case 'A': cout<<\"Excellent\"; break; case 'B': cout<<\"Good\"; break; default: cout<<\"Other\"; }\n    return 0;\n}" }
        ],
        project: {
          statement: "صمم برنامج فواتير الكهرباء والغاز حسب الشرائح: أول 125 كيلوواط بسعر 1.77 دج، ومن 126 إلى 250 بسعر 4.17 دج، وما زاد عن 250 بسعر 4.81 دج.",
          solution: "#include <iostream>\nusing namespace std;\nint main() {\n    float KW = 300, Bill = 0;\n    if (KW <= 125) Bill = KW * 1.77;\n    else if (KW <= 250) Bill = (125 * 1.77) + ((KW - 125) * 4.17);\n    else Bill = (125 * 1.77) + (125 * 4.17) + ((KW - 250) * 4.81);\n    cout << \"Total Bill = \" << Bill << \" DZD\";\n    return 0;\n}"
        }
      },
      {
        id: "s1_l5",
        title: "5. بنيات التحكم التكرارية: الحلقات (8 ساعات)",
        problem: "تتطلب معالجة البيانات الضخمة تكرار نفس العمليات مئات المرات. كيف ننجز ذلك بكود قصير دون تكرار الأسطر يدوياً مع تجنب الحلقات اللانهائية؟",
        notebookSummary: "<p><strong>1. تعريف الحلقة التكرارية (Loop):</strong></p><ul><li>بنية تسمح بإعادة تنفيذ كتلة تعليمات عدة مرات طالما شرط الاستمرار محقق.</li></ul><p><strong>2. أنواع الحلقات حسب البرنامج الرسمي:</strong></p><ul><li><strong>التكرار بمؤشر (<code>for</code>):</strong> عندما يكون عدد التكرارات معروفاً مسبقاً (بداية، شرط، خطوة).</li><li><strong>التكرار المقيد بشروط قبلية (<code>while</code>):</strong> يفحص الشرط أولاً قبل الدخول للحلقة.</li><li><strong>التكرار المقيد بشروط بعدية (<code>do ... while</code>):</strong> ينفذ التعليمات <strong>مرة واحدة على الأقل</strong> ثم يفحص الشرط.</li></ul><p><strong>3. التكرار اللانهائي وأوامر التحكم:</strong></p><ul><li>يحدث التكرار اللانهائي عند نسيان تحديث العداد ويجب تجنبه.</li><li><code>break</code> للخروج الفوري من الحلقة، و <code>continue</code> لتخطي الدورة الحالية.</li></ul>",
        criteria: [
          "اختيار الحلقة الأنسب للمسألة.",
          "ضمان تحديث العداد ووجود شرط توقف لتجنب الحلقات اللانهائية.",
          "تحسين زمن التنفيذ باستعمال break عند الحاجة."
        ],
        examples: [
          {
            title: "مثال 1 (بسيط): حساب مجموع الأعداد من 1 إلى N (حلقة For)",
            pseudocode: "Algorithm Sum_N\nVariables: N, i, S : Integer\nBegin\n  N <- 10; S <- 0\n  For i <- 1 to N Do S <- S + i EndFor\n  Write(S)\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\nint main() {\n    int N = 10, S = 0;\n    for (int i = 1; i <= N; i++) S += i;\n    cout << \"Sum 1..10 = \" << S << endl;\n    return 0;\n}"
          },
          {
            title: "مثال 2 (متوسط): حساب عدد أرقام عدد صحيح (حلقة While)",
            pseudocode: "Algorithm Count_Digits\nVariables: N, Count : Integer\nBegin\n  N <- 45892; Count <- 0\n  While (N > 0) Do N <- N DIV 10; Count <- Count + 1 EndWhile\n  Write(Count)\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\nint main() {\n    int N = 45892, Count = 0;\n    while (N > 0) {\n        N /= 10;\n        Count++;\n    }\n    cout << \"Number of digits = \" << Count << endl;\n    return 0;\n}"
          },
          {
            title: "مثال 3 (تطبيقي): فحص العدد الأولي (Prime Number)",
            pseudocode: "Algorithm Check_Prime\nVariables: N, i : Integer; Prime : Boolean\nBegin\n  N <- 29; Prime <- True\n  For i <- 2 to N/2 Do If (N MOD i = 0) Then Prime <- False EndIf EndFor\n  Write(Prime)\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\nint main() {\n    int N = 29; bool Prime = true;\n    for (int i = 2; i <= N / 2; i++) {\n        if (N % i == 0) { Prime = false; break; }\n    }\n    cout << N << (Prime ? \" is Prime\" : \" is NOT Prime\") << endl;\n    return 0;\n}"
          }
        ],
        qcm: [
          { q: "أي حلقة تضمن تنفيذ التعليمات مرة واحدة على الأقل؟", options: ["do ... while", "while"], answer: 0 },
          { q: "ما وظيفة تعليمة break داخل الحلقة؟", options: ["الخروج الفوري من الحلقة", "تخطي الدورة الحالية فقط"], answer: 0 }
        ],
        exercises: [
          { statement: "احسب عاملي العدد 6 (6! = 1 × 2 × 3 × 4 × 5 × 6) باستعمال حلقة for.", solution: "#include <iostream>\nusing namespace std;\nint main() {\n    long fact = 1;\n    for(int i=1; i<=6; i++) fact *= i;\n    cout << \"6! = \" << fact;\n    return 0;\n}" },
          { statement: "اطبع جدول الضرب الكامل من 1 إلى 4 باستعمال حلقتين متداخلتين.", solution: "#include <iostream>\nusing namespace std;\nint main() {\n    for(int i=1; i<=4; i++) { for(int j=1; j<=10; j++) cout << i*j << \" \"; cout << endl; }\n    return 0;\n}" },
          { statement: "اطبع أول 8 حدود من متتالية فيبوناتشي (0, 1, 1, 2, 3, 5, 8, 13).", solution: "#include <iostream>\nusing namespace std;\nint main() {\n    int a = 0, b = 1, next;\n    for(int i=0; i<8; i++) { cout << a << \" \"; next = a + b; a = b; b = next; }\n    return 0;\n}" }
        ],
        project: {
          statement: "صمم برنامج محاكاة آلة حاسبة تفاعلية (جمع، قوة) تعمل داخل حلقة do-while ولا تتوقف إلا عند اختيار الرقم 0.",
          solution: "#include <iostream>\nusing namespace std;\nint main() {\n    int ch = 1;\n    do {\n        cout << \"[1] Add  [0] Exit\\n\";\n        if (ch == 1) cout << \"10 + 20 = \" << 10 + 20 << endl;\n        ch = 0;\n    } while (ch != 0);\n    return 0;\n}"
        }
      },
      {
        id: "s1_l6",
        title: "6. السلاسل النصية (Strings) والعمليات عليها (6 ساعات)",
        problem: "تتعامل التطبيقات البرمجية باستمرار مع النصوص (الأسماء، كلمات المرور، العناوين). كيف نخزن النصوص، نفحص طولها، ونستخرج أو نعدل حروفها؟",
        notebookSummary: "<p><strong>1. تعريف السلسلة النصية والتصريح بها:</strong></p><ul><li>السلسلة النصية هي متتالية من الحروف المحصورة بين علامتي تنصيص مزدوجتين (<code>\"Hello\"</code>).</li><li>نُضمّن مكتبة <code>&lt;string&gt;</code> ونصرح عن المتغير النصي بالكلمة المفتاحية <code>string</code>.</li></ul><p><strong>2. الفهرسة والوصول للحروف:</strong></p><ul><li>يبدأ فهرس الحرف الأول من <strong>0</strong> وينتهي عند <code>length() - 1</code>، ويمكن تعديل أي حرف مثل <code>Text[0] = 'A';</code>.</li></ul><p><strong>3. العمليات والدوال الأساسية:</strong></p><ul><li><strong>الطول:</strong> <code>Text.length()</code> أو <code>Text.size()</code>. <strong>الدمج:</strong> عامل الجمع (<code>+</code>). <strong>الاستخراج:</strong> <code>Text.substr(pos, len)</code>. <strong>قراءة جملة كاملة:</strong> <code>getline(cin, Text)</code>.</li></ul>",
        criteria: [
          "عدم تجاوز حدود طول السلسلة النصية.",
          "التمييز بين قراءة كلمة واحدة (cin) وقراءة جملة بمسافات (getline).",
          "الاستخدام السليم لدوال مكتبة <string>."
        ],
        examples: [
          {
            title: "مثال 1 (بسيط): دمج النصوص وحساب الطول واستخراج الأحرف الأولى",
            pseudocode: "Algorithm String_Basics\nVariables: First, Last, Full : String\nBegin\n  First <- \"Karim\"; Last <- \"Benali\"\n  Full <- First + \" \" + Last\n  Write(Full, Length(Full))\nEnd",
            cppCode: "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string First = \"Karim\", Last = \"Benali\";\n    string Full = First + \" \" + Last;\n    cout << \"Full Name: \" << Full << \" | Length: \" << Full.length() << endl;\n    cout << \"Initials: \" << First[0] << \".\" << Last[0] << endl;\n    return 0;\n}"
          },
          {
            title: "مثال 2 (متوسط): عكس سلسلة نصية (Reverse String)",
            pseudocode: "Algorithm Reverse_String\nVariables: Word, Rev : String; i : Integer\nBegin\n  Word <- \"ALGERIA\"; Rev <- \"\"\n  For i <- Length(Word)-1 DownTo 0 Do Rev <- Rev + Word[i] EndFor\n  Write(Rev)\nEnd",
            cppCode: "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string Word = \"ALGERIA\", Rev = \"\";\n    for (int i = Word.length() - 1; i >= 0; i--) Rev += Word[i];\n    cout << \"Original: \" << Word << \" -> Reversed: \" << Rev << endl;\n    return 0;\n}"
          },
          {
            title: "مثال 3 (تطبيقي): عدّ حروف العلة داخل جملة نصية",
            pseudocode: "Algorithm Count_Vowels\nVariables: Sentence : String; Vowels, i : Integer\nBegin\n  Sentence <- \"Programming in C++\"; Vowels <- 0\n  For i <- 0 to Length(Sentence)-1 Do\n    If (Sentence[i] in ['a','e','i','o','u']) Then Vowels <- Vowels + 1 EndIf\n  EndFor\n  Write(Vowels)\nEnd",
            cppCode: "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string S = \"Programming in C++\";\n    int Vowels = 0;\n    for (char c : S) {\n        char low = tolower(c);\n        if (low=='a'||low=='e'||low=='i'||low=='o'||low=='u') Vowels++;\n    }\n    cout << \"Vowels count = \" << Vowels << endl;\n    return 0;\n}"
          }
        ],
        qcm: [
          { q: "إذا كان لدينا string S = \"CODE\"، فما هو ناتج S[1]؟", options: ["'C'", "'O'", "'D'"], answer: 1 },
          { q: "أي دالة تُستخدم لقراءة سطر نصي كامل يحتوي على مسافات؟", options: ["cin >> S;", "getline(cin, S);"], answer: 1 }
        ],
        exercises: [
          { statement: "اكتب برنامجاً يتحقق مما إذا كانت الكلمة (Palindrome) تُقرأ من اليمين إلى اليسار بنفس الشكل (مثل \"RADAR\").", solution: "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string W = \"RADAR\"; bool ok = true; int N = W.length();\n    for(int i=0; i<N/2; i++) if(W[i] != W[N-1-i]) ok = false;\n    cout << (ok ? \"Palindrome\" : \"Not Palindrome\");\n    return 0;\n}" },
          { statement: "حوّل جميع حروف النص \"ghardaia\" إلى حروف كبيرة (Uppercase) باستعمال دالة toupper().", solution: "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string S = \"ghardaia\";\n    for(int i=0; i<S.length(); i++) S[i] = toupper(S[i]);\n    cout << S;\n    return 0;\n}" },
          { statement: "استخرج اسم المستخدم (قبل رمز @) من البريد الإلكتروني \"student@infep.dz\" باستعمال find و substr.", solution: "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string Email = \"student@infep.dz\";\n    int pos = Email.find('@');\n    cout << \"Username: \" << Email.substr(0, pos);\n    return 0;\n}" }
        ],
        project: {
          statement: "صمم برنامج فحص قوة كلمة المرور (Password Validator) يتحقق من أن طولها >= 8 أحرف، وتحتوي على حرف كبير واحد ورقم واحد على الأقل.",
          solution: "#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string P = \"Algo2026\"; bool up = false, dig = false;\n    for(char c : P) { if(isupper(c)) up = true; if(isdigit(c)) dig = true; }\n    cout << ((P.length() >= 8 && up && dig) ? \"Strong Password\" : \"Weak Password\");\n    return 0;\n}"
        }
      },
      {
        id: "s1_l7",
        title: "7. المصفوفات أحادية البعد وطرق الفرز (8 ساعات)",
        problem: "عندما نريد معالجة 50 علامة لقسم دراسي، يصبح التصريح بـ 50 متغيراً منفصلاً مستحيلاً عملياً. كيف نخزن هذه البيانات تحت اسم واحد ونرتبها ونبحث فيها؟",
        notebookSummary: "<p><strong>1. تعريف المصفوفة أحادية البعد (1D Array / Vector):</strong></p><ul><li>بنية خطية تخزن عناصر من <strong>نفس النوع</strong> في مواقع متجاورة بالذاكرة (<code>float T[30];</code>)، ويبدأ الترقيم من <strong>0</strong> إلى <strong>N - 1</strong>.</li></ul><p><strong>2. المعالجة (القراءة والكتابة):</strong></p><ul><li>تتم قراءة وطباعة العناصر عبر حلقة <code>for</code> تمر على جميع الفهارس.</li></ul><p><strong>3. طرق الفرز والترتيب (Sorting Methods):</strong></p><ul><li><strong>الفرز الفقاعي (Bubble Sort):</strong> يقارن كل عنصرين متجاورين ويبدلهما إذا كانا غير مرتبين.</li><li><strong>الفرز بالاختيار (Selection Sort):</strong> يبحث عن أصغر عنصر ويضعه في بداية الجزء غير المرتب في كل دورة.</li></ul>",
        criteria: [
          "عدم تجاوز حدود المصفوفة (تجنب خطأ Out of Bounds).",
          "تهيئة متغيرات البحث (Min / Max) بأول عنصر في المصفوفة.",
          "التنفيذ السليم لخوارزمية الفرز."
        ],
        examples: [
          {
            title: "مثال 1 (بسيط): حساب مجموع ومعدل عناصر مصفوفة",
            pseudocode: "Algorithm Vector_Avg\nVariables: T[5] : Float; i : Integer; Sum : Float\nBegin\n  Sum <- 0\n  For i <- 0 to 4 Do Sum <- Sum + T[i] EndFor\n  Write(Sum / 5)\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\nint main() {\n    float T[5] = {12.5, 15.0, 14.0, 16.5, 11.0}, Sum = 0;\n    for (int i = 0; i < 5; i++) Sum += T[i];\n    cout << \"Average = \" << Sum / 5.0 << endl;\n    return 0;\n}"
          },
          {
            title: "مثال 2 (متوسط): استخراج أكبر وأصغر قيمة في المصفوفة",
            pseudocode: "Algorithm Min_Max_Vector\nVariables: T[5], Max, Min, i : Integer\nBegin\n  Max <- T[0]; Min <- T[0]\n  For i <- 1 to 4 Do\n    If (T[i] > Max) Then Max <- T[i] EndIf\n    If (T[i] < Min) Then Min <- T[i] EndIf\n  EndFor\n  Write(Max, Min)\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\nint main() {\n    int T[5] = {18, 9, 24, 15, 7}, Max = T[0], Min = T[0];\n    for (int i = 1; i < 5; i++) {\n        if (T[i] > Max) Max = T[i];\n        if (T[i] < Min) Min = T[i];\n    }\n    cout << \"Max = \" << Max << \" | Min = \" << Min << endl;\n    return 0;\n}"
          },
          {
            title: "مثال 3 (تطبيقي): ترتيب المصفوفة تصاعدياً (Bubble Sort)",
            pseudocode: "Algorithm Bubble_Sort\nVariables: T[6], i, j, Temp : Integer\nBegin\n  For i <- 0 to 4 Do\n    For j <- 0 to 4 - i Do\n      If (T[j] > T[j+1]) Then Swap(T[j], T[j+1]) EndIf\n    EndFor\n  EndFor\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\nint main() {\n    int T[6] = {45, 12, 89, 5, 33, 21};\n    for (int i = 0; i < 5; i++)\n        for (int j = 0; j < 5 - i; j++)\n            if (T[j] > T[j + 1]) swap(T[j], T[j + 1]);\n    cout << \"Sorted: \";\n    for (int x : T) cout << x << \" \";\n    return 0;\n}"
          }
        ],
        qcm: [
          { q: "ما هو فهرس العنصر الخامس في مصفوفة int Arr[10]؟", options: ["5", "4"], answer: 1 },
          { q: "ما هي القيمة الابتدائية الصحيحة لمتغير استخراج أكبر عنصر (Max) في مصفوفة T؟", options: ["Max = 0", "Max = T[0]"], answer: 1 }
        ],
        exercises: [
          { statement: "اكتب برنامجاً يعدّ كم عدد زوجي وكم عدد فردي يوجد داخل المصفوفة {11, 24, 37, 40, 52, 63}.", solution: "#include <iostream>\nusing namespace std;\nint main() {\n    int A[6] = {11, 24, 37, 40, 52, 63}, even = 0, odd = 0;\n    for(int x : A) (x % 2 == 0) ? even++ : odd++;\n    cout << \"Even: \" << even << \" | Odd: \" << odd;\n    return 0;\n}" },
          { statement: "قم بعكس ترتيب عناصر المصفوفة {10, 20, 30, 40, 50} في مكانها لتصبح {50, 40, 30, 20, 10}.", solution: "#include <iostream>\nusing namespace std;\nint main() {\n    int A[5] = {10, 20, 30, 40, 50};\n    for(int i=0; i<5/2; i++) swap(A[i], A[4-i]);\n    for(int x : A) cout << x << \" \";\n    return 0;\n}" },
          { statement: "ادمج مصفوفتين A[3] = {1, 3, 5} و B[3] = {2, 4, 6} في مصفوفة ثالثة C[6] ثم اطبعها.", solution: "#include <iostream>\nusing namespace std;\nint main() {\n    int A[3]={1,3,5}, B[3]={2,4,6}, C[6];\n    for(int i=0; i<3; i++) { C[i] = A[i]; C[i+3] = B[i]; }\n    for(int x : C) cout << x << \" \";\n    return 0;\n}" }
        ],
        project: {
          statement: "صمم برنامج ترتيب الدرجات: يرتب 6 علامات تنازلياً (من الأعلى للأدنى) ثم يطبع المراكز الثلاثة الأولى (منصة التتويج).",
          solution: "#include <iostream>\nusing namespace std;\nint main() {\n    float G[6] = {12.5, 17.0, 14.5, 18.5, 11.0, 16.0};\n    for(int i=0; i<5; i++) for(int j=0; j<5-i; j++) if(G[j] < G[j+1]) swap(G[j], G[j+1]);\n    cout << \"1st: \" << G[0] << \" | 2nd: \" << G[1] << \" | 3rd: \" << G[2];\n    return 0;\n}"
        }
      },
      {
        id: "s1_l8",
        title: "8. المصفوفات ثنائية البعد (Matrices) (8 ساعات)",
        problem: "تحتاج المؤسسات إلى تمثيل الجداول ذات البعدين (مثل جدول نقاط 30 متربصاً في 6 مقاييس، أو خريطة مقاعد قاعة). كيف نمثل الجداول ثنائية البعد ونعالج عناصرها؟",
        notebookSummary: "<p><strong>1. تعريف المصفوفة ثنائية البعد (Matrix):</strong></p><ul><li>بنية مجدولة تتكون من تقاطع مجموعة من <strong>الأسطر (Rows)</strong> ومجموعة من <strong>الأعمدة (Columns)</strong>، ويُحدد كل عنصر بمؤشرين: <code>M[i][j]</code>.</li></ul><p><strong>2. التصريح والمعالجة:</strong></p><ul><li><strong>التصريح:</strong> <code>int M[3][4];</code> (تحجز 3 أسطر × 4 أعمدة = 12 خانة).</li><li><strong>المعالجة:</strong> تتطلب دائماً حلقتين متداخلتين (Nested Loops)؛ الخارجية للأسطر <code>i</code> والداخلية للأعمدة <code>j</code>.</li></ul><p><strong>3. الأقطار في المصفوفات المربعة (N × N):</strong></p><ul><li><strong>القطر الرئيسي:</strong> <code>i == j</code>. <strong>القطر الثانوي:</strong> <code>i + j == N - 1</code>.</li></ul>",
        criteria: [
          "الترتيب الصحيح للحلقات المتداخلة (السطر أولاً ثم العمود).",
          "تجنب تجاوز أبعاد المصفوفة في الأسطر والأعمدة.",
          "تنسيق الطباعة على شكل جدول منظم."
        ],
        examples: [
          {
            title: "مثال 1 (بسيط): قراءة وطباعة مصفوفة 3×3 على شكل جدول",
            pseudocode: "Algorithm Print_Matrix\nVariables: M[3][3], i, j : Integer\nBegin\n  For i <- 0 to 2 Do\n    For j <- 0 to 2 Do Write(M[i][j]) EndFor\n  EndFor\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\nint main() {\n    int M[3][3] = {{10, 20, 30}, {40, 50, 60}, {70, 80, 90}};\n    for (int i = 0; i < 3; i++) {\n        for (int j = 0; j < 3; j++) cout << M[i][j] << \"\\t\";\n        cout << endl;\n    }\n    return 0;\n}"
          },
          {
            title: "مثال 2 (متوسط): حساب مجموع القطر الرئيسي والقطر الثانوي",
            pseudocode: "Algorithm Diagonals_Sum\nVariables: M[3][3], i, j, D1, D2 : Integer\nBegin\n  D1 <- 0; D2 <- 0\n  For i <- 0 to 2 Do\n    For j <- 0 to 2 Do\n      If (i = j) Then D1 <- D1 + M[i][j] EndIf\n      If (i + j = 2) Then D2 <- D2 + M[i][j] EndIf\n    EndFor\n  EndFor\n  Write(D1, D2)\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\nint main() {\n    int M[3][3] = {{5, 2, 1}, {4, 10, 6}, {3, 8, 15}}, D1 = 0, D2 = 0;\n    for (int i = 0; i < 3; i++)\n        for (int j = 0; j < 3; j++) {\n            if (i == j) D1 += M[i][j];\n            if (i + j == 2) D2 += M[i][j];\n        }\n    cout << \"Main Diagonal = \" << D1 << \" | Secondary = \" << D2 << endl;\n    return 0;\n}"
          },
          {
            title: "مثال 3 (تطبيقي): حساب مجموع كل سطر على حدة",
            pseudocode: "Algorithm Row_Sums\nVariables: M[3][3], i, j, RSum : Integer\nBegin\n  For i <- 0 to 2 Do\n    RSum <- 0\n    For j <- 0 to 2 Do RSum <- RSum + M[i][j] EndFor\n    Write(\"Row \", i, \" = \", RSum)\n  EndFor\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\nint main() {\n    int M[3][3] = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};\n    for (int i = 0; i < 3; i++) {\n        int RSum = 0;\n        for (int j = 0; j < 3; j++) RSum += M[i][j];\n        cout << \"Row \" << i << \" Sum = \" << RSum << endl;\n    }\n    return 0;\n}"
          }
        ],
        qcm: [
          { q: "كم عدد الخانات التي تحجزها المصفوفة: int T[4][5]؟", options: ["9 خانات", "20 خانة"], answer: 1 },
          { q: "في مصفوفة مربعة حجمها 4×4، ما هو شرط عناصر القطر الثانوي؟", options: ["i + j == 3", "i == j"], answer: 0 }
        ],
        exercises: [
          { statement: "اكتب برنامجاً يجمع مصفوفتين A[2][2] و B[2][2] ويخزن الناتج في مصفوفة ثالثة C[2][2] ثم يطبعها.", solution: "#include <iostream>\nusing namespace std;\nint main() {\n    int A[2][2]={{1,2},{3,4}}, B[2][2]={{5,6},{7,8}}, C[2][2];\n    for(int i=0;i<2;i++) { for(int j=0;j<2;j++) { C[i][j]=A[i][j]+B[i][j]; cout<<C[i][j]<<\" \"; } cout<<endl; }\n    return 0;\n}" },
          { statement: "استخرج أكبر قيمة موجودة في كامل مصفوفة 3×3 واطبعها.", solution: "#include <iostream>\nusing namespace std;\nint main() {\n    int M[3][3]={{4,12,7},{19,3,8},{5,14,2}}, max=M[0][0];\n    for(int i=0;i<3;i++) for(int j=0;j<3;j++) if(M[i][j]>max) max=M[i][j];\n    cout << \"Max in Matrix = \" << max;\n    return 0;\n}" },
          { statement: "اطبع منقول مصفوفة (Transpose) بحجم 2×3 بحيث تصبح الأسطر أعمدة (3×2).", solution: "#include <iostream>\nusing namespace std;\nint main() {\n    int M[2][3]={{1,2,3},{4,5,6}};\n    for(int j=0;j<3;j++) { for(int i=0;i<2;i++) cout<<M[i][j]<<\" \"; cout<<endl; }\n    return 0;\n}" }
        ],
        project: {
          statement: "صمم نظام حجز مقاعد قاعة سينما صغيرة (4 صفوف × 5 مقاعد) حيث يمثل 0 مقعداً شاغراً و 1 مقعداً محجوزاً، ويحسب البرنامج عدد المقاعد المتاحة.",
          solution: "#include <iostream>\nusing namespace std;\nint main() {\n    int Seats[4][5] = {{1,0,0,1,0},{0,0,1,1,0},{1,1,1,0,0},{0,0,0,0,1}};\n    int Free = 0;\n    for(int i=0;i<4;i++) for(int j=0;j<5;j++) if(Seats[i][j]==0) Free++;\n    cout << \"Available Seats: \" << Free << \" / 20\";\n    return 0;\n}"
        }
      }
    ],
    capstoneProject: {
      title: "المشروع الشامل للفصل الأول: نظام تسيير نقاط قسم دراسي (8 ساعات)",
      description: "تطوير برنامج متكامل بلغة C++ لإدارة نقاط 4 متربصين في 3 مقاييس (الخوارزميات، قواعد البيانات، والشبكات) باستخدام مصفوفة ثنائية البعد، وحساب معدلاتهم في شعاع أحادي البعد وتصنيفهم.",
      requirements: "<ul><li><strong>1. تخزين المعطيات (Matrices):</strong> مصفوفة <code>Grades[4][3]</code> تضم نقاط المتربصين.</li><li><strong>2. المعالجة والحساب (Vectors & Loops):</strong> حساب معدل كل متربص وتخزينه في <code>Avg[4]</code>.</li><li><strong>3. التصنيف والإحصاء (Conditions):</strong> تحديد حالة النجاح (>= 10) واستخراج أعلى معدل في القسم.</li></ul>",
      solutionCode: "#include <iostream>\nusing namespace std;\nint main() {\n    float Grades[4][3] = {{14.5, 12.0, 15.5}, {8.0, 9.5, 11.0}, {16.0, 17.5, 18.0}, {10.0, 11.5, 9.0}};\n    float Avg[4], MaxAvg = 0; int Best = 0;\n    for (int i = 0; i < 4; i++) {\n        float Sum = 0;\n        for (int j = 0; j < 3; j++) Sum += Grades[i][j];\n        Avg[i] = Sum / 3.0;\n        if (Avg[i] > MaxAvg) { MaxAvg = Avg[i]; Best = i + 1; }\n        cout << \"Student \" << i + 1 << \" | Avg: \" << Avg[i] << (Avg[i] >= 10 ? \" -> Passed\" : \" -> Failed\") << endl;\n    }\n    cout << \"\\nTop Student: #\" << Best << \" with Average = \" << MaxAvg << endl;\n    return 0;\n}"
    }
  },
  {
    semester: "الفصل الثاني (MQ2): الخوارزميات المركبة",
    lessons: [
      {
        id: "s2_l1",
        title: "1. المجموعات (Sets) والعمليات عليها (6 ساعات)",
        problem: "في معالجة البيانات الإحصائية، نحتاج أحياناً إلى تخزين قائمة من العناصر الفريدة دون السماح بأي تكرار، مع إبقائها مرتبة تلقائياً. كيف نحقق ذلك؟",
        notebookSummary: "<p><strong>1. تعريف المجموعة (Set) والتصريح بها:</strong></p><ul><li>بنية بيانات مركبة تخزن عناصر <strong>فريدة (Unique)</strong> ومرتبة تلقائياً، حيث يُرفض أي عنصر مكرر آلياً.</li><li>تُعرف في C++ عبر مكتبة <code>&lt;set&gt;</code> هكذا: <code>set&lt;int&gt; MySet;</code>.</li></ul><p><strong>2. العمليات الأساسية على المجموعات:</strong></p><ul><li><strong>الإضافة (<code>insert(val)</code>):</strong> تدرج عنصراً جديداً في مكانه التصاعدي إذا لم يكن موجوداً.</li><li><strong>الحذف (<code>erase(val)</code>):</strong> تحذف العنصر المحدد من المجموعة.</li><li><strong>التحقق والبحث (<code>count(val)</code>):</strong> تُرجع 1 إذا وجد العنصر و 0 إذا لم يوجد.</li><li><strong>الحجم (<code>size()</code>):</strong> تُرجع عدد العناصر الفريدة.</li></ul>",
        criteria: [
          "ضمان عدم تكرار العناصر داخل البنية.",
          "الاستخدام السليم لدوال الإضافة والحذف والبحث.",
          "التمييز بين المصفوفة العادية والمجموعة (Set)."
        ],
        examples: [
          {
            title: "مثال 1 (بسيط): إضافة عناصر ومنع التكرار تلقائياً",
            pseudocode: "Algorithm Set_Insert\nVariables: S : Set of Integer\nBegin\n  Insert(S, 30); Insert(S, 10); Insert(S, 30)\n  Write(Size(S))\nEnd",
            cppCode: "#include <iostream>\n#include <set>\nusing namespace std;\nint main() {\n    set<int> S;\n    S.insert(30); S.insert(10); S.insert(20); S.insert(30);\n    cout << \"Unique Elements: \";\n    for (int x : S) cout << x << \" \";\n    return 0;\n}"
          },
          {
            title: "مثال 2 (متوسط): البحث عن عنصر وحذفه من المجموعة",
            pseudocode: "Algorithm Set_Search_Erase\nVariables: S : Set of Integer\nBegin\n  If (Count(S, 20) = 1) Then Erase(S, 20) EndIf\nEnd",
            cppCode: "#include <iostream>\n#include <set>\nusing namespace std;\nint main() {\n    set<int> S = {10, 20, 30, 40};\n    if (S.count(20)) {\n        cout << \"20 found, deleting it...\" << endl;\n        S.erase(20);\n    }\n    for (int x : S) cout << x << \" \";\n    return 0;\n}"
          },
          {
            title: "مثال 3 (تطبيقي): تصفية مصفوفة تحتوي على أرقام مكررة",
            pseudocode: "Algorithm Filter_Duplicates\nVariables: Arr[6] : Integer; S : Set of Integer\nBegin\n  S <- SetFromArray(Arr)\n  Write(S)\nEnd",
            cppCode: "#include <iostream>\n#include <set>\nusing namespace std;\nint main() {\n    int Arr[6] = {5, 2, 8, 2, 5, 1};\n    set<int> UniqueSet(Arr, Arr + 6);\n    cout << \"Filtered & Sorted: \";\n    for (int x : UniqueSet) cout << x << \" \";\n    return 0;\n}"
          }
        ],
        qcm: [
          { q: "ماذا يحدث عند إدخال نفس القيمة مرتين في متغير من نوع set؟", options: ["تُخزن مرة واحدة فقط", "يحدث خطأ برمجي"], answer: 0 },
          { q: "كيف تُرتب العناصر تلقائياً داخل set في C++؟", options: ["تصاعدياً", "عشوائياً"], answer: 0 }
        ],
        exercises: [
          { statement: "أنشئ مجموعة S تضم {100, 50, 75}، أضف إليها 25 واحذف 75 ثم اطبع حجمها وعناصرها.", solution: "#include <iostream>\n#include <set>\nusing namespace std;\nint main() {\n    set<int> S = {100, 50, 75};\n    S.insert(25); S.erase(75);\n    cout << \"Size: \" << S.size() << \" | Items: \";\n    for(int x : S) cout << x << \" \";\n    return 0;\n}" },
          { statement: "أنشئ مجموعة من الأسماء (set<string>) تضم \"Ali\", \"Sara\", \"Ali\", \"Omar\" واطبعها مرتبة أبجدياً.", solution: "#include <iostream>\n#include <set>\n#include <string>\nusing namespace std;\nint main() {\n    set<string> Names = {\"Ali\", \"Sara\", \"Ali\", \"Omar\"};\n    for(string n : Names) cout << n << \" \";\n    return 0;\n}" },
          { statement: "تحقق مما إذا كانت المجموعة فارغة باستعمال دالة empty() بعد مسحها عبر clear().", solution: "#include <iostream>\n#include <set>\nusing namespace std;\nint main() {\n    set<int> S = {1, 2, 3}; S.clear();\n    cout << (S.empty() ? \"Set is Empty\" : \"Not Empty\");\n    return 0;\n}" }
        ],
        project: {
          statement: "صمم برنامج دمج مجموعتين (Union) لاستخراج كافة العناصر المشتركة وغير المشتركة دون تكرار بين A = {1, 2, 3, 4} و B = {3, 4, 5, 6}.",
          solution: "#include <iostream>\n#include <set>\nusing namespace std;\nint main() {\n    set<int> A = {1, 2, 3, 4}, B = {3, 4, 5, 6}, UnionSet = A;\n    for(int x : B) UnionSet.insert(x);\n    cout << \"Union Set: \";\n    for(int x : UnionSet) cout << x << \" \";\n    return 0;\n}"
        }
      },
          {
        id: "s2_l2",
        title: "2. السجلات والهياكل (Records / Structs) (6 ساعات)",
        problem: "المصفوفة الواحدة لا تستطيع تخزين اسم المتربص (نص)، عمره (عدد صحيح)، ومعدله (عدد حقيقي) معاً لأن أنواعها مختلفة. كيف نجمع بيانات مختلفة الأنواع في كيان واحد؟",
        notebookSummary: "<p><strong>1. تعريف السجل (Struct) والتصريح به:</strong></p><ul><li>بنية مركبة تجمع حقولاً (Fields) من <strong>أنواع بيانات مختلفة</strong> تحت اسم واحد.</li><li>يُعرَّف الهيكل خارج الدالة الرئيسية <code>main</code> باستعمال الكلمة المفتاحية <code>struct</code> وينتهي بفاصلة منقوطة.</li></ul><p><strong>2. العمليات على السجلات:</strong></p><ul><li><strong>الوصول للحقول:</strong> عبر عامل النقطة (<code>.</code>) مثل <code>St.Average = 16.5;</code>.</li><li><strong>مصفوفة السجلات:</strong> إنشاء مصفوفة يكون نوع عناصرها هو السجل نفسه لتمثيل قائمة سجلات متكاملة.</li></ul>",
        criteria: [
          "تعريف الهيكل خارج main وإنهاؤه بفاصلة منقوطة (;).",
          "اختيار النوع الأنسب لكل حقل.",
          "الاستخدام السليم لعامل النقطة (.) للوصول للحقول."
        ],
        examples: [
          {
            title: "مثال 1 (بسيط): تعريف سجل منتج وحساب قيمة المخزون",
            pseudocode: "Algorithm Product_Record\nStructure Product\n  Name : String; Price : Float; Qty : Integer\nEndStructure\nVariables: P : Product\nBegin\n  P.Name <- \"Laptop\"; P.Price <- 85000; P.Qty <- 3\n  Write(P.Price * P.Qty)\nEnd",
            cppCode: "#include <iostream>\n#include <string>\nusing namespace std;\nstruct Product { string Name; float Price; int Qty; };\nint main() {\n    Product P = {\"Laptop\", 85000, 3};\n    cout << P.Name << \" -> Total Stock Value: \" << P.Price * P.Qty << \" DZD\" << endl;\n    return 0;\n}"
          },
          {
            title: "مثال 2 (متوسط): مصفوفة سجلات للبحث عن المتربص المتفوق",
            pseudocode: "Algorithm Students_Array\nStructure Student\n  Name : String; Avg : Float\nEndStructure\nVariables: Class[3] : Student\nBegin\n  // مقارنة المعدلات واستخراج الأعلى\nEnd",
            cppCode: "#include <iostream>\n#include <string>\nusing namespace std;\nstruct Student { string Name; float Avg; };\nint main() {\n    Student Class[3] = {{\"Amine\", 14.5}, {\"Meriem\", 17.25}, {\"Sami\", 12.0}};\n    int best = 0;\n    for(int i=1; i<3; i++) if(Class[i].Avg > Class[best].Avg) best = i;\n    cout << \"Top Student: \" << Class[best].Name << \" (\" << Class[best].Avg << \")\" << endl;\n    return 0;\n}"
          },
          {
            title: "مثال 3 (تطبيقي): السجلات المتداخلة (Nested Structs - تاريخ الميلاد داخل الطالب)",
            pseudocode: "Algorithm Nested_Struct\nStructure Date; Day, Month, Year : Integer EndStructure\nStructure Trainee; Name : String; Birth : Date EndStructure",
            cppCode: "#include <iostream>\n#include <string>\nusing namespace std;\nstruct Date { int Day, Month, Year; };\nstruct Trainee { string Name; Date Birth; };\nint main() {\n    Trainee T = {\"Yacine\", {15, 5, 2004}};\n    cout << T.Name << \" | Born: \" << T.Birth.Day << \"/\" << T.Birth.Month << \"/\" << T.Birth.Year << endl;\n    return 0;\n}"
          }
        ],
        qcm: [
          { q: "ما هو الفرق الأساسي بين المصفوفة والسجل (Struct)؟", options: ["السجل يجمع أنواع بيانات مختلفة والمصفوفة نوعاً واحداً", "المصفوفة تجمع أنواعاً مختلفة"], answer: 0 },
          { q: "أي رمز يُستعمل للوصول إلى حقل داخل متغير سجل؟", options: ["النقطة (.)", "السهم (->)"], answer: 0 }
        ],
        exercises: [
          { statement: "أنشئ سجلاً باسم Car يضم (الماركة Brand، السنة Year، والسعر Price) واطبع بيانات سيارتين.", solution: "#include <iostream>\n#include <string>\nusing namespace std;\nstruct Car { string Brand; int Year; float Price; };\nint main() {\n    Car C1 = {\"Dacia\", 2022, 2400000}, C2 = {\"Peugeot\", 2020, 2100000};\n    cout << C1.Brand << \" (\" << C1.Year << \")\\n\" << C2.Brand << \" (\" << C2.Year << \")\";\n    return 0;\n}" },
          { statement: "أنشئ مصفوفة من 3 كتب (العنوان، السعر) واطبع الكتب التي يقل سعرها عن 1500 دج.", solution: "#include <iostream>\n#include <string>\nusing namespace std;\nstruct Book { string Title; float Price; };\nint main() {\n    Book B[3] = {{\"C++\", 1200}, {\"SQL\", 1800}, {\"HTML\", 950}};\n    for(int i=0; i<3; i++) if(B[i].Price < 1500) cout << B[i].Title << endl;\n    return 0;\n}" },
          { statement: "عرّف سجلاً لنقطة هندسية Point (X, Y) واحسب المسافة بين نقطتين.", solution: "#include <iostream>\n#include <cmath>\nusing namespace std;\nstruct Point { float X, Y; };\nint main() {\n    Point P1 = {0, 0}, P2 = {3, 4};\n    cout << \"Distance = \" << sqrt(pow(P2.X-P1.X, 2) + pow(P2.Y-P1.Y, 2));\n    return 0;\n}" }
        ],
        project: {
          statement: "صمم نظام كشف رواتب لـ 3 موظفين باستخدام مصفوفة سجلات (الاسم، ساعات العمل، أجر الساعة) لحساب وطباعة الراتب الصافي لكل موظف.",
          solution: "#include <iostream>\n#include <string>\nusing namespace std;\nstruct Emp { string Name; int Hours; float Rate; };\nint main() {\n    Emp Staff[3] = {{\"Karim\", 160, 300}, {\"Nadia\", 150, 350}, {\"Omar\", 170, 280}};\n    for(int i=0; i<3; i++) cout << Staff[i].Name << \": \" << Staff[i].Hours * Staff[i].Rate << \" DZD\\n\";\n    return 0;\n}"
        }
      },
      {
        id: "s2_l3",
        title: "3. المؤشرات وإدارة الذاكرة (Pointers) (6 ساعات)",
        problem: "تتعامل البرامج المتقدمة مع عناوين الذاكرة مباشرة لتسريع المعالجة أو حجز مساحات ديناميكية أثناء التشغيل. كيف نصل إلى عنوان متغير في الذاكرة ونعدل قيمته عبر المؤشرات؟",
        notebookSummary: "<p><strong>1. مفهوم المؤشر (Pointer) والتصريح به:</strong></p><ul><li>متغير خاص لا يخزن قيمة عادية، بل يخزن <strong>عنوان ذاكرة (Memory Address)</strong> لمتغير آخر.</li><li>يُصرَّح عنه بوضع علامة النجمة (<code>*</code>) بجانب النوع مثل: <code>int* Ptr;</code>.</li></ul><p><strong>2. المعاملات الأساسية للمؤشرات:</strong></p><ul><li><strong>معامل العنوان (<code>&amp;</code> - Address-of):</strong> يُرجع العنوان الفعلي للمتغير في الذاكرة (مثل <code>Ptr = &amp;X;</code>).</li><li><strong>معامل فك المرجع (<code>*</code> - Dereference):</strong> يُستخدم لقراءة أو تعديل القيمة المخزنة في العنوان الذي يشير إليه المؤشر (مثل <code>*Ptr = 99;</code>).</li></ul><p><strong>3. الحجز الديناميكي للذاكرة (Dynamic Allocation):</strong></p><ul><li>حجز مصفوفة أثناء التشغيل باستعمال <code>new</code>، ثم تحريرها بعد الانتهاء باستعمال <code>delete[]</code> لتجنب تسرب الذاكرة.</li></ul>",
        criteria: [
          "توافق نوع المؤشر مع نوع المتغير الذي يشير إليه.",
          "تهيئة المؤشر بعنوان صحيح أو بـ nullptr قبل استخدامه.",
          "تحرير الذاكرة المحجوزة ديناميكياً باستعمال delete."
        ],
        examples: [
          {
            title: "مثال 1 (بسيط): الوصول لعنوان متغير وتعديل قيمته عبر المؤشر",
            pseudocode: "Algorithm Pointer_Basics\nVariables: Score : Integer; Ptr : ^Integer\nBegin\n  Score <- 12; Ptr <- AddressOf(Score)\n  ValueAt(Ptr) <- 18\n  Write(Score)\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\nint main() {\n    int Score = 12;\n    int* Ptr = &Score;\n    cout << \"Address: \" << Ptr << \" | Before: \" << Score << endl;\n    *Ptr = 18;\n    cout << \"After Pointer Update: \" << Score << endl;\n    return 0;\n}"
          },
          {
            title: "مثال 2 (متوسط): حسابيات المؤشرات للمرور على عناصر مصفوفة",
            pseudocode: "Algorithm Pointer_Array\nVariables: Arr[4] : Integer; P : ^Integer; i : Integer\nBegin\n  P <- Arr\n  For i <- 0 to 3 Do Write(ValueAt(P + i)) EndFor\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\nint main() {\n    int Arr[4] = {10, 20, 30, 40};\n    int* P = Arr;\n    for (int i = 0; i < 4; i++) cout << *(P + i) << \" \";\n    return 0;\n}"
          },
          {
            title: "مثال 3 (تطبيقي): الحجز الديناميكي للذاكرة (new و delete)",
            pseudocode: "Algorithm Dynamic_Memory\nVariables: DynArr : ^Integer; N : Integer\nBegin\n  N <- 3; Allocate(DynArr, N)\n  // المعالجة ثم تحرير الذاكرة\n  Free(DynArr)\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\nint main() {\n    int N = 3;\n    int* DynArr = new int[N]{100, 200, 300};\n    for (int i = 0; i < N; i++) cout << DynArr[i] << \" \";\n    delete[] DynArr;\n    return 0;\n}"
          }
        ],
        qcm: [
          { q: "ما هو الرمز المستعمل لاستخراج عنوان متغير في الذاكرة؟", options: ["*", "&"], answer: 1 },
          { q: "إذا كان int X = 10; int* P = &X; فماذا يطبع الأمر cout << *P;؟", options: ["عنوان المتغير X", "القيمة 10"], answer: 1 }
        ],
        exercises: [
          { statement: "أنشئ متغيرين A = 5 و B = 10 ومؤشرين يشيران إليهما، ثم احسب مجموعهما باستعمال المؤشرين فقط.", solution: "#include <iostream>\nusing namespace std;\nint main() {\n    int A = 5, B = 10, *p1 = &A, *p2 = &B;\n    cout << \"Sum via pointers = \" << (*p1 + *p2);\n    return 0;\n}" },
          { statement: "استخرج أكبر عنصر في المصفوفة {14, 29, 8, 35, 19} باستعمال مؤشر يتحرك على العناصر.", solution: "#include <iostream>\nusing namespace std;\nint main() {\n    int A[5] = {14, 29, 8, 35, 19}, *p = A, max = *p;\n    for(int i=1; i<5; i++) if(*(p+i) > max) max = *(p+i);\n    cout << \"Max = \" << max;\n    return 0;\n}" },
          { statement: "احجز متغيراً واحداً ديناميكياً في الذاكرة باستعمال new int(50) ثم اطبعه واحذفه عبر delete.", solution: "#include <iostream>\nusing namespace std;\nint main() {\n    int* ptr = new int(50);\n    cout << \"Dynamic Value: \" << *ptr;\n    delete ptr;\n    return 0;\n}" }
        ],
        project: {
          statement: "صمم برنامج إدارة درجات ديناميكي يحجز مصفوفة بحجم 4 درجات عبر (new)، يحسب المعدل العام، ثم يحرر الذاكرة عبر (delete[]).",
          solution: "#include <iostream>\nusing namespace std;\nint main() {\n    int N = 4;\n    float* G = new float[N]{13.5, 15.0, 16.5, 14.0}, sum = 0;\n    for(int i=0; i<N; i++) sum += G[i];\n    cout << \"Average = \" << sum / N << endl;\n    delete[] G;\n    return 0;\n}"
        }
      },

 {
        id: "s2_l4",
        title: "4. التعامل مع الملفات (Files) (6 ساعات)",
        problem: "تُمسح جميع البيانات المخزنة في المتغيرات والمصفوفات بمجرد إغلاق البرنامج. كيف نحفظ بيانات المتربصين أو الفواتير بشكل دائم على القرص الصلب ونسترجعها لاحقاً؟",
    notebookSummary: "<p><strong>1. مفهوم الملفات (Files) وأهميتها:</strong></p><ul><li>مساحة تخزين دائمة على القرص الصلب تحفظ البيانات حتى بعد إغلاق البرنامج.</li><li>نُضمّن مكتبة <code>&lt;fstream&gt;</code> للتعامل مع الملفات النصية.</li></ul><p><strong>2. أنواع تدفق الملفات (File Streams):</strong></p><ul><li><strong>الكتابة (<code>ofstream</code>):</strong> إنشاء ملف جديد والكتابة فيه (<code>ofstream out(\"data.txt\");</code>).</li><li><strong>القراءة (<code>ifstream</code>):</strong> فتح ملف موجود لقراءة محتواه (<code>ifstream in(\"data.txt\");</code>).</li><li><strong>وضع الإلحاق (<code>ios::app</code>):</strong> إضافة بيانات جديدة في نهاية الملف دون مسح المحتوى السابق.</li></ul><p><strong>3. المراحل الإلزامية:</strong></p><ul><li>فتح الملف -> التحقق من نجاح الفتح -> القراءة أو الكتابة -> إغلاق الملف عبر <code>close()</code>.</li></ul>",
        criteria: [
          "التحقق من نجاح فتح الملف قبل القراءة منه.",
          "إغلاق الملف دائماً في نهاية المعالجة باستعمال close().",
          "تنظيم البيانات داخل الملف بأسطر وفواصل واضحة."
        ],
        examples: [
          {
            title: "مثال 1 (بسيط): كتابة بيانات في ملف نصي وقراءتها",
            pseudocode: "Algorithm File_Write_Read\nVariables: F : TextFile; Line : String\nBegin\n  OpenWrite(F, \"notes.txt\"); WriteFile(F, \"Yacine - 16.5\"); Close(F)\n  OpenRead(F, \"notes.txt\"); ReadFile(F, Line); Write(Line); Close(F)\nEnd",
            cppCode: "#include <iostream>\n#include <fstream>\n#include <string>\nusing namespace std;\nint main() {\n    ofstream outFile(\"notes.txt\");\n    outFile << \"Yacine - Avg: 16.5\" << endl;\n    outFile.close();\n\n    ifstream inFile(\"notes.txt\");\n    string Line;\n    getline(inFile, Line);\n    cout << \"Read from file: \" << Line << endl;\n    inFile.close();\n    return 0;\n}"
          },
          {
            title: "مثال 2 (متوسط): إضافة بيانات دون مسح القديم (وضع الإلحاق ios::app)",
            pseudocode: "Algorithm File_Append\nVariables: F : TextFile\nBegin\n  OpenAppend(F, \"notes.txt\")\n  WriteFile(F, \"Meriem - 17.25\")\n  Close(F)\nEnd",
            cppCode: "#include <iostream>\n#include <fstream>\n#include <string>\nusing namespace std;\nint main() {\n    ofstream outFile(\"notes.txt\", ios::app);\n    outFile << \"Meriem - Avg: 17.25\" << endl;\n    outFile.close();\n\n    ifstream inFile(\"notes.txt\");\n    string Line;\n    while (getline(inFile, Line)) cout << Line << endl;\n    inFile.close();\n    return 0;\n}"
          },
          {
            title: "مثال 3 (تطبيقي): تخزين أرقام في ملف ثم قراءتها وحساب مجموعها",
            pseudocode: "Algorithm Sum_From_File\nVariables: F : TextFile; Num, Sum : Integer\nBegin\n  // كتابة الأرقام ثم قراءتها وجمعها\nEnd",
            cppCode: "#include <iostream>\n#include <fstream>\nusing namespace std;\nint main() {\n    ofstream out(\"nums.txt\");\n    out << 10 << \" \" << 25 << \" \" << 35;\n    out.close();\n\n    ifstream in(\"nums.txt\");\n    int n, sum = 0;\n    while (in >> n) sum += n;\n    in.close();\n    cout << \"Sum from file = \" << sum << endl;\n    return 0;\n}"
          }
        ],
        qcm: [
          { q: "ما وظيفة الوضع (ios::app) عند فتح ملف للكتابة؟", options: ["إضافة البيانات الجديدة في نهاية الملف دون حذف القديم", "مسح محتوى الملف بالكامل"], answer: 0 },
          { q: "أي كائن يُستعمل لقراءة البيانات من ملف موجود؟", options: ["ifstream", "ofstream"], answer: 0 }
        ],
        exercises: [
          { statement: "اكتب برنامجاً يحفظ أسماء 3 مدن جزائرية في ملف cities.txt ثم يقرأها ويعرضها مرقمة.", solution: "#include <iostream>\n#include <fstream>\n#include <string>\nusing namespace std;\nint main() {\n    ofstream out(\"cities.txt\"); out << \"Ghardaia\\nAlgiers\\nOran\\n\"; out.close();\n    ifstream in(\"cities.txt\"); string c; int i=1;\n    while(getline(in, c)) cout << i++ << \". \" << c << endl;\n    in.close(); return 0;\n}" },
          { statement: "أنشئ ملفاً يضم 5 درجات، ثم اقرأها واحسب المعدل العام.", solution: "#include <iostream>\n#include <fstream>\nusing namespace std;\nint main() {\n    ofstream out(\"grades.txt\"); out << \"12 14 16 15 13\"; out.close();\n    ifstream in(\"grades.txt\"); float g, s=0; int c=0;\n    while(in >> g) { s+=g; c++; }\n    cout << \"Avg = \" << s/c; return 0;\n}" },
          { statement: "اكتب برنامجاً يحسب عدد الأسطر الموجودة داخل ملف نصي.", solution: "#include <iostream>\n#include <fstream>\n#include <string>\nusing namespace std;\nint main() {\n    ofstream f(\"test.txt\"); f << \"Line 1\\nLine 2\\nLine 3\\n\"; f.close();\n    ifstream r(\"test.txt\"); string l; int lines=0;\n    while(getline(r, l)) lines++;\n    cout << \"Total lines = \" << lines; return 0;\n}" }
        ],
        project: {
          statement: "صمم سجل زوار رقمي يحفظ أسماء وأرقام هواتف 3 زوار في ملف contacts.txt باستعمال وضع الإلحاق (ios::app) ثم يعرض السجل الكامل.",
          solution: "#include <iostream>\n#include <fstream>\n#include <string>\nusing namespace std;\nint main() {\n    ofstream log(\"contacts.txt\", ios::app);\n    log << \"Ahmed: 0550112233\\nSalma: 0661445566\\nMourad: 0770889900\\n\";\n    log.close();\n    ifstream readLog(\"contacts.txt\"); string entry;\n    while(getline(readLog, entry)) cout << entry << endl;\n    readLog.close(); return 0;\n}"
        }
      },
{
        id: "s2_l5",
        title: "5. البرامج الفرعية: الإجراءات والدوال (8 ساعات)",
        problem: "عندما يكبر حجم البرنامج ليصل إلى مئات الأسطر، تصبح قراءته وصيانته صعبة جداً، كما يتكرر نفس الكود في عدة أماكن. كيف نقسم المشكلة الكبيرة إلى وحدات برمجية صغيرة ومستقلة؟",
        notebookSummary: "<p><strong>1. مفهوم البرمجة التركيبية (Modular Programming):</strong></p><ul><li>تقسيم المشكلة البرمجية المعقدة إلى وحدات فرعية صغيرة ومستقلة، يؤدي كل منها مهمة محددة ويمكن إعادة استخدامها.</li></ul><p><strong>2. الفرق الجوهري بين الإجراء والدالة:</strong></p><ul><li><strong>الدالة (Function):</strong> برنامج فرعي يقوم بمعالجة بيانات ويعيد <strong>قيمة واحدة فقط</strong> إلى البرنامج الرئيسي باستعمال تعليمة <code>return</code> (مثل: حساب المعدل أو المساحة).</li><li><strong>الإجراء (Procedure / <code>void</code>):</strong> برنامج فرعي ينفذ مجموعة من الأوامر (مثل الطباعة أو عرض قائمة) دون إرجاع أي قيمة.</li></ul><p><strong>3. المعاملات والاستدعاء (Parameters & Call):</strong></p><ul><li><strong>المعاملات الشكلية (Formal Parameters):</strong> المتغيرات المكتوبة بين قوسين في رأس تعريف الدالة.</li><li><strong>المعاملات الفعلية (Actual Parameters):</strong> القيم أو المتغيرات الحقيقية التي نمررها للدالة عند استدعائها داخل <code>main</code>.</li></ul>",
        criteria: [
          "التقسيم السليم للمشكلة إلى دوال وإجراءات مستقلة.",
          "التمييز الدقيق بين الإجراء (void) والدالة ذات القيمة المرجعة.",
          "تطابق عدد ونوع المعاملات الفعلية مع المعاملات الشكلية."
        ],
        examples: [
          {
            title: "مثال 1 (بسيط): دالة لحساب المساحة وإجراء لطباعة العنوان",
            pseudocode: "Algorithm Subprograms_Intro\nFunction Calc_Area(W, H : Float) : Float\nBegin\n  Return W * H\nEnd\nProcedure Show_Header(Title : String)\nBegin\n  Write(\"=== \", Title, \" ===\")\nEnd\nBegin\n  Show_Header(\"RECTANGLE\")\n  Write(Calc_Area(5.5, 4.0))\nEnd",
            cppCode: "#include <iostream>\n#include <string>\nusing namespace std;\n\nfloat Calc_Area(float W, float H) {\n    return W * H;\n}\n\nvoid Show_Header(string Title) {\n    cout << \"=== \" << Title << \" ===\" << endl;\n}\n\nint main() {\n    Show_Header(\"RECTANGLE AREA\");\n    cout << \"Area = \" << Calc_Area(5.5, 4.0) << endl;\n    return 0;\n}"
          },
          {
            title: "مثال 2 (متوسط): دالة حساب المعدل مع إجراء تقييم النتيجة",
            pseudocode: "Algorithm Grade_Subprograms\nFunction Get_Avg(M1, M2, M3 : Float) : Float\nBegin\n  Return (M1 + M2 + M3) / 3\nEnd\nProcedure Print_Result(Avg : Float)\nBegin\n  If (Avg >= 10) Then Write(\"Passed\") Else Write(\"Failed\") EndIf\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\n\nfloat Get_Avg(float M1, float M2, float M3) {\n    return (M1 + M2 + M3) / 3.0;\n}\n\nvoid Print_Result(float Avg) {\n    cout << \"Average: \" << Avg << \" -> \";\n    if (Avg >= 10) cout << \"Status: Passed\" << endl;\n    else cout << \"Status: Failed\" << endl;\n}\n\nint main() {\n    float MyAvg = Get_Avg(14.5, 12.0, 15.5);\n    Print_Result(MyAvg);\n    return 0;\n}"
          },
          {
            title: "مثال 3 (تطبيقي): دالة منطقية لفحص العدد الأولي واستدعاؤها في حلقة",
            pseudocode: "Algorithm Prime_Function\nFunction Is_Prime(N : Integer) : Boolean\nBegin\n  // إرجاع صحيح إذا كان العدد أولياً\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\n\nbool Is_Prime(int N) {\n    if (N <= 1) return false;\n    for (int i = 2; i <= N / 2; i++) {\n        if (N % i == 0) return false;\n    }\n    return true;\n}\n\nint main() {\n    cout << \"Primes between 1 and 20: \";\n    for (int k = 1; k <= 20; k++) {\n        if (Is_Prime(k)) cout << k << \" \";\n    }\n    return 0;\n}"
          }
        ],
        qcm: [
          { q: "ما هي الكلمة المفتاحية لتعريف إجراء لا يُرجع أي قيمة في لغة C++؟", options: ["void", "null", "empty"], answer: 0 },
          { q: "كم قيمة يمكن للدالة (Function) إرجاعها عبر تعليمة return؟", options: ["قيمة واحدة فقط", "ثلاث قيم كحد أقصى"], answer: 0 },
          { q: "ماذا تُسمى المتغيرات المكتوبة في رأس تعريف الدالة؟", options: ["معاملات شكلية (Formal Parameters)", "معاملات فعلية"], answer: 0 }
        ],
        exercises: [
          { statement: "اكتب دالة باسم Get_Max(int A, int B, int C) تستقبل ثلاثة أعداد صحيحة وتُرجع العدد الأكبر بينها، ثم اختبرها في main.", solution: "#include <iostream>\nusing namespace std;\nint Get_Max(int A, int B, int C) {\n    int max = A; if(B > max) max = B; if(C > max) max = C;\n    return max;\n}\nint main() { cout << \"Max = \" << Get_Max(18, 42, 29); return 0; }" },
          { statement: "اكتب إجراءً باسم Print_Line(char Symbol, int Count) يطبع الرمز الممرر بعدد المرات المطلوب لرسم فاصل جمالي.", solution: "#include <iostream>\nusing namespace std;\nvoid Print_Line(char Symbol, int Count) {\n    for(int i=0; i<Count; i++) cout << Symbol;\n    cout << endl;\n}\nint main() { Print_Line('*', 20); cout << \"INFEP ALGO\\n\"; Print_Line('-', 20); return 0; }" },
          { statement: "اكتب دالة باسم To_Fahrenheit(float C) تحول درجة الحرارة من مئوية إلى فهرنهايت بالقانون (C * 1.8 + 32).", solution: "#include <iostream>\nusing namespace std;\nfloat To_Fahrenheit(float C) { return (C * 1.8) + 32; }\nint main() { cout << \"35 C = \" << To_Fahrenheit(35) << \" F\"; return 0; }" }
        ],
        project: {
          statement: "صمم آلة حاسبة مقسمة إلى 4 دوال مستقلة (Add, Sub, Mul, Div) مع إجراء ShowMenu() لعرض الخيارات وتنفيذ العمليات.",
          solution: "#include <iostream>\nusing namespace std;\nfloat Add(float a, float b) { return a + b; }\nfloat Sub(float a, float b) { return a - b; }\nfloat Mul(float a, float b) { return a * b; }\nfloat Div(float a, float b) { return (b != 0) ? a / b : 0; }\nvoid ShowMenu() { cout << \"[1] Add  [2] Sub  [3] Mul  [4] Div\" << endl; }\nint main() {\n    ShowMenu();\n    cout << \"15 + 5 = \" << Add(15, 5) << endl;\n    cout << \"20 / 4 = \" << Div(20, 4) << endl;\n    return 0;\n}"
        }
      },
{
        id: "s2_l6",
        title: "6. المتغيرات المحلية والعامة وطرق التمرير (6 ساعات)",
        problem: "أثناء العمل مع عدة دوال، قد نحتاج إلى متغير مشترك بين الجميع، أو نحتاج إلى أن تقوم دالة بتعديل قيمة متغير موجود في main مباشرة. كيف نتحكم في نطاق المتغيرات وطرق تمريرها؟",
        notebookSummary: "<p><strong>1. نطاق المتغيرات (Variable Scope):</strong></p><ul><li><strong>المتغير المحلي (Local Variable):</strong> يُصرَّح به داخل دالة أو إجراء (أو داخل <code>main</code>)، ولا يُرى إلا داخلها فقط، ويُحذف من الذاكرة فور انتهاء تنفيذها.</li><li><strong>المتغير العام (Global Variable):</strong> يُصرَّح به في أعلى البرنامج (خارج جميع الدوال)، ويمكن لجميع الدوال قراءته وتعديل قيمته طوال مدة تشغيل البرنامج.</li><li><strong>قاعدة الأولوية:</strong> إذا تطابق اسم متغير محلي مع اسم متغير عام داخل دالة، فإن الدالة تستخدم المتغير المحلي الخاص بها.</li></ul><p><strong>2. طرق تمرير المعاملات (Parameter Passing):</strong></p><ul><li><strong>التمرير بالقيمة (Pass by Value):</strong> تُرسل نسخة من قيمة المتغير إلى الدالة؛ أي تعديل داخل الدالة <strong>لا يؤثر</strong> على المتغير الأصلي.</li><li><strong>التمرير بالمرجع (Pass by Reference <code>&amp;</code>):</strong> يُرسل عنوان المتغير الأصلي نفسه (مثل <code>void Swap(int &amp;A, int &amp;B)</code>)؛ أي تعديل داخل الدالة <strong>يُغيّر</strong> المتغير الأصلي مباشرة.</li></ul>",
        criteria: [
          "عدم الإفراط في استخدام المتغيرات العامة لتجنب تداخل البيانات.",
          "التمييز الدقيق بين التمرير بالقيمة والتمرير بالمرجع (&).",
          "تتبع قيم المتغيرات في الذاكرة بدقة أثناء استدعاء الدوال."
        ],
        examples: [
          {
            title: "مثال 1 (بسيط): الفرق بين المتغير العام والمحلي",
            pseudocode: "Algorithm Global_Vs_Local\nVariables: GlobalTax : Float\nFunction Calc_Price(P : Float) : Float\nVariables: LocalDisc : Float\nBegin\n  LocalDisc <- 50\n  Return P + (P * GlobalTax) - LocalDisc\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\n\nfloat GlobalTax = 0.19; // متغير عام مرئي لجميع الدوال\n\nfloat Calc_Price(float P) {\n    float LocalDisc = 50.0; // متغير محلي خاص بهذه الدالة فقط\n    return P + (P * GlobalTax) - LocalDisc;\n}\n\nint main() {\n    cout << \"Final Price = \" << Calc_Price(1000) << \" DZD\" << endl;\n    return 0;\n}"
          },
          {
            title: "مثال 2 (متوسط): التمرير بالقيمة مقابل التمرير بالمرجع (&)",
            pseudocode: "Algorithm Pass_By_Ref\nProcedure Double_Val(X : Integer) // بالقيمة\nProcedure Double_Ref(Var Y : Integer) // بالمرجع",
            cppCode: "#include <iostream>\nusing namespace std;\n\nvoid Double_By_Value(int X) {\n    X = X * 2; // يعدل النسخة فقط\n}\n\nvoid Double_By_Reference(int &Y) {\n    Y = Y * 2; // يعدل المتغير الأصلي مباشرة\n}\n\nint main() {\n    int A = 10, B = 10;\n    Double_By_Value(A);\n    Double_By_Reference(B);\n    cout << \"By Value (A) = \" << A << \" | By Reference (B) = \" << B << endl;\n    return 0;\n}"
          },
          {
            title: "مثال 3 (تطبيقي): إجراء تبديل القيم (Swap) بالتمرير بالمرجع",
            pseudocode: "Algorithm Swap_Reference\nProcedure Swap(Var X, Y : Integer)\nVariables: Temp : Integer\nBegin\n  Temp <- X; X <- Y; Y <- Temp\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\n\nvoid Swap(int &X, int &Y) {\n    int Temp = X;\n    X = Y;\n    Y = Temp;\n}\n\nint main() {\n    int First = 25, Second = 80;\n    cout << \"Before: \" << First << \", \" << Second << endl;\n    Swap(First, Second);\n    cout << \"After: \" << First << \", \" << Second << endl;\n    return 0;\n}"
          }
        ],
        qcm: [
          { q: "ماذا يحدث للمتغير المحلي عند انتهاء تنفيذ الدالة التي عُرِّف بداخلها؟", options: ["يبقى في الذاكرة حتى إغلاق البرنامج", "يُحذف تلقائياً من الذاكرة"], answer: 1 },
          { q: "أي رمز يُضاف للمعامل لتمريره بالمرجع (Pass by Reference) في C++؟", options: ["*", "&"], answer: 1 },
          { q: "إذا مررنا متغيراً بالقيمة وقامت الدالة بتغييره، فماذا يحدث للمتغير الأصلي في main؟", options: ["يبقى بقيمته الأصلية دون تغيير", "يتغير هو أيضاً"], answer: 0 }
        ],
        exercises: [
          { statement: "اكتب إجراءً باسم Apply_Discount(float &Price, float Percent) يستقبل السعر بالمرجع ونسبة الخصم بالقيمة، ويخفض السعر الأصلي مباشرة.", solution: "#include <iostream>\nusing namespace std;\nvoid Apply_Discount(float &Price, float Percent) {\n    Price -= (Price * Percent / 100.0);\n}\nint main() {\n    float Laptop = 90000; Apply_Discount(Laptop, 15);\n    cout << \"Price after 15% discount = \" << Laptop << \" DZD\";\n    return 0;\n}" },
          { statement: "أنشئ متغيراً عاماً Counter = 0 ودالة CountCalls() تزيد العداد بمقدار 1 في كل مرة تُستدعى فيها من main، ثم اطبع عدد الاستدعاءات.", solution: "#include <iostream>\nusing namespace std;\nint Counter = 0;\nvoid CountCalls() { Counter++; }\nint main() {\n    CountCalls(); CountCalls(); CountCalls();\n    cout << \"Function called \" << Counter << \" times.\";\n    return 0;\n}" },
          { statement: "اكتب إجراءً واحداً باسم Min_Max(int A, int B, int &Min, int &Max) يُرجع أصغر وأكبر عدد في آنٍ واحد عبر التمرير بالمرجع.", solution: "#include <iostream>\nusing namespace std;\nvoid Min_Max(int A, int B, int &Min, int &Max) {\n    if (A < B) { Min = A; Max = B; } else { Min = B; Max = A; }\n}\nint main() {\n    int mn, mx; Min_Max(45, 19, mn, mx);\n    cout << \"Min = \" << mn << \" | Max = \" << mx;\n    return 0;\n}" }
        ],
        project: {
          statement: "صمم نظام محفظة إلكترونية بمتغير عام Balance = 5000 دج، وإجراء Deposit(float amt) للإيداع، وإجراء Withdraw(float amt, bool &success) للسحب يخبرنا بالمرجع هل نجحت العملية أم لا.",
          solution: "#include <iostream>\nusing namespace std;\nfloat Balance = 5000;\nvoid Deposit(float amt) { Balance += amt; }\nvoid Withdraw(float amt, bool &ok) {\n    if (amt <= Balance) { Balance -= amt; ok = true; } else ok = false;\n}\nint main() {\n    bool status;\n    Deposit(2000);\n    Withdraw(4500, status);\n    cout << \"Withdraw Success: \" << status << \" | Remaining Balance: \" << Balance << \" DZD\";\n    return 0;\n}"
        }
      },

{
        id: "s2_l7",
        title: "7. الخوارزميات التراجعية (Recursion) (6 ساعات)",
        problem: "تتميز بعض المسائل الرياضية والخوارزمية بطبيعة متكررة ذاتياً (مثل حساب العاملي N! أو البحث الثنائي في المصفوفات). كيف نكتب دالة تستدعي نفسها لحل المشكلة بأسلوب أنيق؟",
        notebookSummary: "<p><strong>1. تعريف الكائنات والخوارزميات التراجعية (Recursion):</strong></p><ul><li><strong>الاستدعاء الذاتي:</strong> هو أسلوب برمجي تقوم فيه الدالة أو الإجراء باستدعاء نفسه مباشرة لحل نسخة أصغر من نفس المشكلة.</li></ul><p><strong>2. مبدأ بناء الخوارزمية التراجعية (ركيزتان أساسيتان):</strong></p><ul><li><strong>شرط التوقف (Base Case):</strong> هو الحالة البسيطة التي تُرجع نتيجة مباشرة دون استدعاء ذاتي، وبدونه يستمر الاستدعاء إلى ما لا نهاية مسبباً خطأ امتلاء الذاكرة (<code>Stack Overflow</code>).</li><li><strong>خطوة التراجع (Recursive Step):</strong> استدعاء الدالة لنفسها مع تغيير قيمة المعامل ليقترب في كل مرة من شرط التوقف (مثل <code>N - 1</code>).</li></ul>",
        criteria: [
          "تحديد شرط التوقف (Base Case) بدقة في بداية الدالة.",
          "ضمان اقتراب المعاملات في كل استدعاء من شرط التوقف.",
          "استخدام أنواع بيانات واسعة (مثل long long) للأعداد الكبيرة."
        ],
        examples: [
          {
            title: "مثال 1 (بسيط): حساب عاملي عدد صحيح (Factorial N!)",
            pseudocode: "Algorithm Recursive_Factorial\nFunction Factorial(N : Integer) : Integer\nBegin\n  If (N <= 1) Then Return 1\n  Else Return N * Factorial(N - 1)\n  EndIf\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\n\nlong long Factorial(int N) {\n    if (N <= 1) return 1; // شرط التوقف\n    return N * Factorial(N - 1); // خطوة التراجع\n}\n\nint main() {\n    cout << \"6! = \" << Factorial(6) << endl;\n    return 0;\n}"
          },
          {
            title: "مثال 2 (متوسط): حساب متتالية فيبوناتشي تراجعياً",
            pseudocode: "Algorithm Recursive_Fibonacci\nFunction Fib(N : Integer) : Integer\nBegin\n  If (N <= 1) Then Return N\n  Else Return Fib(N - 1) + Fib(N - 2)\n  EndIf\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\n\nint Fib(int N) {\n    if (N <= 1) return N;\n    return Fib(N - 1) + Fib(N - 2);\n}\n\nint main() {\n    cout << \"First 8 Fibonacci terms: \";\n    for (int i = 0; i < 8; i++) cout << Fib(i) << \" \";\n    return 0;\n}"
          },
          {
            title: "مثال 3 (تطبيقي): البحث الثنائي التراجعي (Recursive Binary Search)",
            pseudocode: "Algorithm Recursive_Binary_Search\nFunction BinarySearch(Arr, Left, Right, Target) : Integer\nBegin\n  If (Left > Right) Then Return -1 EndIf\n  Mid <- (Left + Right) DIV 2\n  If (Arr[Mid] = Target) Then Return Mid EndIf\n  If (Arr[Mid] > Target) Then Return BinarySearch(Arr, Left, Mid - 1, Target)\n  Else Return BinarySearch(Arr, Mid + 1, Right, Target) EndIf\nEnd",
            cppCode: "#include <iostream>\nusing namespace std;\n\nint BinarySearch(int Arr[], int L, int R, int Target) {\n    if (L > R) return -1;\n    int Mid = (L + R) / 2;\n    if (Arr[Mid] == Target) return Mid;\n    if (Arr[Mid] > Target) return BinarySearch(Arr, L, Mid - 1, Target);\n    return BinarySearch(Arr, Mid + 1, R, Target);\n}\n\nint main() {\n    int Data[6] = {10, 25, 30, 45, 60, 85};\n    cout << \"Index of 45 is: \" << BinarySearch(Data, 0, 5, 45) << endl;\n    return 0;\n}"
          }
        ],
        qcm: [
          { q: "ماذا يحدث إذا كتبنا دالة تراجعية دون وضع شرط توقف (Base Case)؟", options: ["تعمل الدالة بشكل أسرع", "يحدث خطأ امتلاء الذاكرة (Stack Overflow) ويتوقف البرنامج"], answer: 1 },
          { q: "ما هو ناتج استدعاء الدالة: Factorial(4)؟", options: ["12", "24"], answer: 1 }
        ],
        exercises: [
          { statement: "اكتب دالة تراجعية باسم Power(int X, int N) لحساب X أس N (علماً أن X^0 = 1).", solution: "#include <iostream>\nusing namespace std;\nlong Power(int X, int N) { return (N == 0) ? 1 : X * Power(X, N - 1); }\nint main() { cout << \"3^4 = \" << Power(3, 4); return 0; }" },
          { statement: "اكتب دالة تراجعية باسم Sum_N(int N) تحسب مجموع الأعداد الصحيحة من 1 إلى N.", solution: "#include <iostream>\nusing namespace std;\nint Sum_N(int N) { return (N <= 0) ? 0 : N + Sum_N(N - 1); }\nint main() { cout << \"Sum(10) = \" << Sum_N(10); return 0; }" },
          { statement: "اكتب دالة تراجعية باسم Count_Digits(int N) تحسب عدد أرقام عدد صحيح موجب (مثلاً 4589 يرجع 4).", solution: "#include <iostream>\nusing namespace std;\nint Count_Digits(int N) { return (N < 10) ? 1 : 1 + Count_Digits(N / 10); }\nint main() { cout << \"Digits = \" << Count_Digits(4589); return 0; }" }
        ],
        project: {
          statement: "صمم دالة تراجعية لحساب القاسم المشترك الأكبر (PGCD / GCD) لعددين صحيحين وفق خوارزمية إقليدس: GCD(a, b) = (b == 0) ? a : GCD(b, a % b).",
          solution: "#include <iostream>\nusing namespace std;\nint GCD(int a, int b) { return (b == 0) ? a : GCD(b, a % b); }\nint main() { cout << \"PGCD(48, 18) = \" << GCD(48, 18) << endl; return 0; }"
        }
      }
    ],
    capstoneProject: {
      title: "المشروع الشامل للفصل الثاني: نظام تسيير مخزون وحفظ الفواتير (8 ساعات)",
      description: "تطوير نظام برمجي متكامل بلغة C++ لإدارة مخزون متجر إلكترونيات، يجمع بين السجلات (Structs) لتمثيل المنتجات، الدوال والإجراءات لتنظيم العمليات، المؤشرات والتمرير بالمرجع لتحديث المخزون الأصلي، والملفات لحفظ التقرير النهائي على القرص الصلب.",
      requirements: "<ul><li><strong>1. السجلات (Structs):</strong> تعريف هيكل <code>Product</code> يضم (المعرف ID، الاسم Name، السعر Price، والكمية Stock).</li><li><strong>2. الدوال والمؤشرات (Functions & Pointers):</strong> كتابة إجراء <code>SellProduct(Product* P, int qty)</code> يستقبل مؤشراً للمنتج وينقص الكمية المباعة، ودالة لحساب القيمة الإجمالية للمخزون.</li><li><strong>3. الملفات (Files):</strong> حفظ التقرير المحدث للمخزون في ملف نصي <code>inventory.txt</code> وقراءته للتأكد.</li></ul>",
      solutionCode: "#include <iostream>\n#include <fstream>\n#include <string>\nusing namespace std;\n\nstruct Product {\n    int ID;\n    string Name;\n    float Price;\n    int Stock;\n};\n\nvoid SellProduct(Product* P, int Qty) {\n    if (P->Stock >= Qty) {\n        P->Stock -= Qty;\n        cout << \"Sold \" << Qty << \" units of \" << P->Name << endl;\n    } else {\n        cout << \"Insufficient stock for \" << P->Name << endl;\n    }\n}\n\nfloat TotalInventoryValue(Product Arr[], int Size) {\n    float Total = 0;\n    for (int i = 0; i < Size; i++) Total += (Arr[i].Price * Arr[i].Stock);\n    return Total;\n}\n\nint main() {\n    Product Store[3] = {\n        {101, \"Laptop\",  95000, 10},\n        {102, \"Mouse\",   1500,  25},\n        {103, \"Monitor\", 32000, 6}\n    };\n\n    SellProduct(&Store[0], 3);\n    SellProduct(&Store[2], 2);\n\n    ofstream outFile(\"inventory.txt\");\n    outFile << \"=== UPDATED INVENTORY REPORT ===\\n\";\n    for (int i = 0; i < 3; i++) {\n        outFile << Store[i].ID << \" | \" << Store[i].Name << \" | Stock: \" << Store[i].Stock << \"\\n\";\n    }\n    outFile << \"Total Value: \" << TotalInventoryValue(Store, 3) << \" DZD\\n\";\n    outFile.close();\n\n    cout << \"Report saved! Total Remaining Value = \" << TotalInventoryValue(Store, 3) << \" DZD\" << endl;\n    return 0;\n}"
    }
  }
];