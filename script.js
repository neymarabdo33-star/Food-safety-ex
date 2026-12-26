const API_URL = "https://script.google.com/macros/s/AKfycbwRj0y7E9BI6guVTTL7OdsrlpjmuzGAJwFsybY9DJfTam0yZWLWCp4tEK6sXeUILWO9Tw/exec";

const PASS_MARK = 80;
const QUESTION_SECONDS = 90;

const $ = id => document.getElementById(id);

const show = id => $(id)?.classList.remove("hidden");
const hide = id => $(id)?.classList.add("hidden");

let questions = [];
let current = 0;
let secondsLeft = QUESTION_SECONDS;
let timerId = null;
let answers = {};
let employee = {};
let attemptId = null;
let startedAt = null;
let trainerPin = "";
let trainerName = "";
let currentAttempt = null;
let isSubmitting = false;

/* =====================================================
   1. ORIGINAL QUESTIONS
   ===================================================== */

const tf = [
  ["من فوائد تطبيق السلامة الغذائية حماية المستهلكين وحماية العاملين", true],
  ["من أضرار عدم تطبيق السلامة الغذائية انتشار حالات التسمم الغذائي وسوء السمعة", true],
  ["البكتيريا كائنات في غاية الصغر بحيث لا يمكن رؤيتها بالعين المجردة", true],
  ["كل أنواع البكتيريا ضارة", false],
  ["تعتبر الحيوانات والذباب مصدراً لبكتيريا التسمم الغذائي", true],
  ["من الممكن استلام عبوات منتفخة أو بها خدوش", false],
  ["قفازات اليد تتلوث مثل الأيدي تماماً ومن الممكن أن تنقل البكتيريا", true],
  ["من طرق إدارة ومكافحة الآفات: الصيانة الجيدة، شركة مكافحة الحشرات، النظافة", true],
  ["يتكون نظام الهاسب HACCP من 10 مبادئ أساسية", false],
  ["من الضروري غسل اليدين باستمرار حتى يحدث التسمم الغذائي", false],
  ["أفضل طريقة لفك المنتجات المجمدة هي الفك بالمياه", false],
  ["سلامة الغذاء هي الإصابة بالتسمم نتيجة تناول طعام ملوث أو سام", false],
  ["تحتاج البكتيريا إلى الطعام والرطوبة والوقت والحرارة لكي تنمو", true],
  ["توجد بكتيريا السالمونيلا في اللحم المطهي", false],
  ["توجد بكتيريا العنقود الذهبي بالجروح والأنف والفم", true],
  ["يجب تغطية الرأس بغطاء الرأس حتى نمنع حدوث التلوث الفيزيائي", true],
  ["يمكن تذوق المواد الكيميائية وأيضاً خلطها ببعض للحصول على مادة أخرى", false],
  ["مادة سوما جريل هي الصحيحة لإزالة الشحوم من على الاستانلس", false],
  ["مادة سوفت كير بلس تستخدم لغسيل الأيدي للعاملين", true],
  ["يجب غسيل الأيدي باستمرار لمنع حدوث التلوث الكيميائي", false]
];

const mcq = [
  ["ما هو مفهوم السلامة الغذائية؟",
    ["وجود أو التعرض لإحدى المخاطر", "إجراءات الوقاية لضمان سلامة الغذاء", "طعام ملوث", "لا توجد إجابة صحيحة"], 1],

  ["من أنواع المخاطر الفيزيائية (المادية):",
    ["تناول المنتجات التي تسبب الحساسية كالمكسرات", "عدم غسيل وتطهير الأيدي", "ارتداء دبابيس أو مجوهرات", "عمل الطعام وبجانبك مواد النظافة"], 2],

  ["من أنواع المخاطر الكيميائية:",
    ["تناول المنتجات التي تسبب الحساسية كالمكسرات", "عدم غسيل وتطهير الأيدي", "ارتداء دبابيس أو مجوهرات", "عمل الطعام وبجانبك مواد النظافة"], 3],

  ["من أنواع المخاطر البيولوجية:",
    ["تناول المنتجات التي تسبب الحساسية كالمكسرات", "عدم غسيل وتطهير الأيدي", "ارتداء دبابيس أو مجوهرات", "عمل الطعام وبجانبك مواد النظافة"], 1],

  ["من أنواع المخاطر المسببة للحساسية:",
    ["تناول المنتجات التي تسبب الحساسية كالمكسرات", "عدم غسيل وتطهير الأيدي", "ارتداء دبابيس أو مجوهرات", "عمل الطعام وبجانبك مواد النظافة"], 0],

  ["الفئات الأكثر عرضة للخطر هي:",
    ["كبار السن والرضع والحوامل", "الشباب", "الأجانب", "لا توجد إجابة صحيحة"], 0],

  ["أيّاً مما يلي لا يجب فعله بالمطعم؟",
    ["غسيل الأيدي", "ارتداء الجوانتي عند عملية التنظيف", "لمس الشعر أثناء العمل", "ارتداء ملابس العمل"], 2],

  ["يتطلب لنمو البكتيريا التي تسبب التسمم الغذائي كل ما يلي ما عدا:",
    ["الدفء", "الرطوبة", "الطعام", "درجة الحرارة المثالية لوقف نمو البكتيريا"], 3],

  ["تتكاثر البكتيريا بشكل سريع ويتم التكاثر بالانقسام:",
    ["الانقسام الأحادي", "الانقسام الثنائي", "الانقسام الثلاثي", "الانقسام الرباعي"], 1],

  ["درجة الطهي المثالية هي أعلى من ........ درجة مئوية",
    ["63.5", "65", "75", "83", "37", "25"], 2],

  ["درجة إعادة الطهي المثالية هي ...... درجة مئوية",
    ["63.5", "65", "75", "83", "37", "25"], 3],

  ["درجة الحرارة الخطرة هي ...... درجة مئوية",
    ["5 إلى 63", "65", "75", "83", "37", "25"], 0],

  ["درجة الحرارة الأكثر خطورة هي ...... درجة مئوية",
    ["63.5", "65", "75", "83", "37", "25"], 4],

  ["درجة حفظ الطعام الساخن هي أعلى من ...... درجة مئوية",
    ["63.5", "65", "75", "83", "37", "25"], 1],

  ["درجة حرارة المخزن يجب أن تكون أقل من ...... درجة مئوية",
    ["63.5", "65", "75", "83", "37", "25"], 5],

  ["درجة حرارة الخامات المجمدة (الفريزر)",
    ["63.5", "65", "75", "-18", "37", "25"], 3],

  ["درجة حرارة الخامات المبردة (الثلاجة)",
    ["63.5", "65", "75", "-18", "37", "1 إلى 4"], 5],

  ["من علامات تلف المنتج:",
    ["اللزوجة", "تلف التغليف", "انعدام الرائحة", "التعفن", "جميع ما سبق"], 4],

  ["التلوث العكسي هو:",
    ["انتقال البكتيريا من منتج إلى آخر عن طريق وسيط (عائل)", "تلوث ينتج من استخدام بلانشة خضراء لتقطيع الخضروات", "تلوث ينتج من استخدام بلانشة صفراء لتقطيع الدواجن", "الإجابة الأولى والثالثة صحيحة", "لا توجد إجابة صحيحة"], 0],

  ["تستخدم البلانشة ........ لتقطيع اللحوم",
    ["الحمراء", "الصفراء", "الزرقاء", "الخضراء", "البيضاء"], 0],

  ["تستخدم البلانشة ........ لتقطيع الدواجن",
    ["الحمراء", "الصفراء", "الزرقاء", "الخضراء", "البيضاء"], 1],

  ["تستخدم البلانشة ........ لتقطيع الأسماك",
    ["الحمراء", "الصفراء", "الزرقاء", "الخضراء", "البيضاء"], 2],

  ["تستخدم البلانشة ........ لتقطيع المطهيات من اللحوم والدواجن",
    ["البنية", "الصفراء", "الزرقاء", "الخضراء", "البيضاء"], 0],

  ["متى يجب غسيل اليدين (بالمنظف والمطهر)؟",
    ["عند الخروج من الحمام", "قبل التعامل مع المنتج", "بعد العطس أو الكحة", "جميع ما سبق"], 3],

  ["من وسائل نقل التلوث كل ما يلي ما عدا:",
    ["الأيدي", "الملابس", "البلانشات", "غسيل الأيدي", "الأواني"], 3],

  ["يجب تخزين الطعام النيئ والطعام المطهي بشكل منفصل لأن:",
    ["الحاجة تدعو لاستخدامها في جزأين مختلفين من المطبخ", "الطعام النيئ ربما يلوث الطعام المطهي", "الطعام المطهي يجب تخزينه في درجة حرارة أقل من الطعام النيئ", "الطعام النيئ يجب تخزينه في درجة حرارة أكثر من الطعام المطهي", "للتعقيم"], 1],

  ["يجب عدم ارتداء .......... بالمطعم؟",
    ["الخواتم", "السلاسل", "الأساور", "جميع ما سبق"], 3],

  ["ماذا ينبغي فعله إذا تجاوز الطعام تاريخ الصلاحية؟",
    ["يجب طهي الطعام في ذلك اليوم", "يجب نقل الطعام إلى الفريزر حتى يتم استعماله", "يجب التخلص من الطعام", "هناك ثلاثة أيام متاحة للطعام بعد تاريخ الصلاحية"], 2],

  ["يقصد بقاعدة 20/20 أن ......؟",
    ["غسيل الأواني والأيدي كل 20 دقيقة لمدة 20 دقيقة", "غسيل الأيدي كل 20 ثانية لمدة 20 دقيقة", "غسيل الأيدي كل 20 دقيقة لمدة 20 ثانية", "غسيل الأواني والأيدي كل 20 ثانية لمدة 20 ثانية"], 2],

  ["أي مما يلي هو السبب الرئيسي لارتداء ملابس العمل؟",
    ["للحفاظ على ملابسك الخاصة نظيفة", "لكي تبدو أنيقاً عند التفتيش", "لتوضيح أن وظيفتك إعداد الطعام", "لحماية الطعام من البكتيريا وأنواع التلوث الأخرى"], 3],

  ["الوقت الأقصى لتبريد المنتج خارج الثلاجة باستخدام الحمام الثلجي؟",
    ["30 دقيقة", "60 دقيقة", "90 دقيقة", "120 دقيقة", "140 دقيقة"], 2],

  ["المقصود بقاعدة FIFO؟",
    ["الأقرب على الانتهاء يصرف أولاً", "المستلم أخيراً يصرف أولاً", "المستلم أولاً يصرف أولاً", "لا توجد إجابة صحيحة", "كل ما سبق"], 2],

  ["المقصود بقاعدة FEFO؟",
    ["الأقرب على الانتهاء يصرف أولاً", "المستلم أخيراً يصرف أولاً", "المستلم أولاً يصرف أولاً", "لا توجد إجابة صحيحة", "كل ما سبق"], 0],

  ["مادة إند باك تابلت تستخدم في:",
    ["تطهير الخضار", "تطهير البالوعات", "إزالة الشحوم من على الجريل", "لا توجد إجابة صحيحة", "كل ما سبق"], 0],

  ["سوما فورس مادة كيميائية تستخدم في:",
    ["إزالة الشحوم من على الاستانلس", "تنظيف الأرضيات", "تطهير أدوات المطبخ", "إزالة الصدأ والأملاح", "تجفيف المعدات"], 0],

  ["مادة .......... تستخدم لتطهير البالوعات؟",
    ["سوما أوا وان وان", "سوما ستريب", "سوما سبيشيال", "سوما فورس", "سوما كومبي"], 1]
];

const essays = [
  {
    title: "اذكر خطوات التنظيف الستة",
    max: 3,
    parts: ["الخطوات الستة بالترتيب"]
  },
  {
    title: "ماذا تفعل في الحالات الآتية؟",
    max: 3,
    parts: [
      "إذا استلمت طعاماً مجمداً وهو في طريقه للذوبان",
      "اذكر أعراض التسمم الغذائي",
      "عند استلام الطلبية وجدت منتجاً فاسداً"
    ]
  },
  {
    title: "اذكر أربعة أشياء غير مسموح فعلها بالمطعم",
    max: 3,
    parts: ["أربعة أمثلة"]
  },
  {
    title: "قم بترتيب المنتجات بالترتيب الصحيح من الأعلى إلى الأسفل",
    max: 3,
    parts: ["الطعام الجاهز، الخضروات، الأسماك، اللحوم، اللحوم المصنعة، الدواجن"]
  },
  {
    title: "اذكر الإجراءات الصحيحة لاستلام وتخزين المنتجات",
    max: 3,
    parts: ["الإجراءات الصحيحة"]
  },
  {
    title: "اذكر دائرة الطعام (Food Cycle)",
    max: 5,
    parts: ["مراحل دورة الطعام"]
  },
  {
    title: "اذكر المنتجات المسببة للحساسية",
    max: 6,
    parts: ["اذكر المنتجات"]
  }
];

/* =====================================================
   2. DEPARTMENT AUTO-SELECTION
   ===================================================== */

function getDepartment(role) {
  const frontOfHouse = [
    "مدير مطعم",
    "م مدير مطعم",
    "مدير صالة",
    "مشرف صالة",
    "كابتن",
    "هوست",
    "ويتر",
    "بار بوى",
    "باريستا",
    "هيد بار",
    "م هيد بار",
    "تيكر"
  ];

  const delivery = [
    "مشرف دليفرى",
    "مدير دليفرى"
  ];

  const kitchen = [
    "مدير مطبخ",
    "م مدير مطبخ",
    "مشرف مطبخ",
    "طباخ",
    "مساعد طابخ",
    "ستيورد"
  ];

  if (role === "شيف مصنع") return "مصنع";
  if (delivery.includes(role)) return "دليفري";
  if (frontOfHouse.includes(role)) return "صالة";
  if (kitchen.includes(role)) return "مطبخ";

  return "";
}$("employeeRole").addEventListener("change", () => {
  $("department").value = getDepartment($("employeeRole").value);
});

/* =====================================================
   3. HELPERS
   ===================================================== */

function shuffleArray(array) {
  const result = [...array];

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result;
}

function buildQuestions() {
  const tfQuestions = shuffleArray(tf.map((q, i) => ({
    id: "tf" + i,
    type: "tf",
    section: "القسم الأول: صح وخطأ",
    text: q[0],
    options: ["صح", "خطأ"],
    correct: q[1] ? 0 : 1,
    points: 1
  })));

  const mcqQuestions = shuffleArray(mcq.map((q, i) => ({
    id: "mcq" + i,
    type: "mcq",
    section: "القسم الثاني: اختر الإجابة الصحيحة",
    text: q[0],
    options: q[1],
    correct: q[2],
    points: 1.5
  })));

  const essayQuestions = essays.map((q, i) => ({
    id: "essay" + i,
    type: "essay",
    section: "القسم الثالث: الأسئلة المقالية",
    text: q.title,
    parts: q.parts,
    max: q.max,
    points: q.max
  }));

  questions = [
    ...tfQuestions,
    ...mcqQuestions,
    ...essayQuestions
  ];
}

/* =====================================================
   4. START EXAM
   ===================================================== */

function startExam() {
  const name = $("employeeName").value.trim();
  const code = $("employeeCode").value.trim();
  const businessUnit = $("businessUnit").value;
  const role = $("employeeRole").value;
  const department = $("department").value;
  const branch = $("branch").value;

  $("startError").textContent = "";

  if (!name || !code || !businessUnit || !role || !department || !branch) {
    $("startError").textContent = "من فضلك أكمل جميع بيانات الموظف قبل بدء الامتحان.";
    return;
  }

  employee = {
    name,
    code,
    businessUnit,
    role,
    department,
    branch
  };

  attemptId = "FSE-" + Date.now() + "-" +
    Math.random().toString(36).slice(2, 8).toUpperCase();

  startedAt = Date.now();

  buildQuestions();

  current = 0;
  answers = {};
  isSubmitting = false;

  hide("intro");
  hide("submitted");
  hide("admin");
  show("exam");

  renderQuestion();
}

/* =====================================================
   5. RENDER QUESTION
   ===================================================== */

function renderQuestion() {
  clearInterval(timerId);

  secondsLeft = QUESTION_SECONDS;

  const q = questions[current];
  const total = questions.length;

  $("sectionPill").textContent = q.section;
  $("progressLabel").textContent = `السؤال ${current + 1} من ${total}`;
  $("qNumber").textContent = `السؤال ${current + 1}`;
  $("questionText").textContent = q.text;

  $("progressBar").style.width = ((current / total) * 100) + "%";

  $("answerArea").innerHTML = "";
  $("answerError").textContent = "";

  if (q.type === "essay") {
    renderEssay(q);
  } else {
    renderOptions(q);
  }

  $("nextBtn").textContent =
    current === total - 1 ? "تسليم الامتحان" : "التالي";

  $("nextBtn").disabled = false;

  updateTimer();

  timerId = setInterval(() => {
    if (secondsLeft > 0) {
      secondsLeft--;
      updateTimer();
    }

    if (secondsLeft <= 0) {
      clearInterval(timerId);
      $("examHint").textContent =
        "انتهى الوقت المخصص للسؤال. يرجى الإجابة للمتابعة.";
      $("answerError").textContent =
        "انتهى وقت السؤال. السؤال ما زال متاحاً للإجابة.";
    }
  }, 1000);

  $("examHint").textContent =
    "يرجى الإجابة عن السؤال قبل الانتقال للسؤال التالي.";
}

function renderOptions(q) {
  const list = document.createElement("div");
  list.className = "options";

  q.options.forEach((option, index) => {
    const label = document.createElement("label");
    label.className = "answer-option";

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = "answer";
    radio.value = index;

    if (answers[q.id] === index) {
      radio.checked = true;
      label.classList.add("selected");
    }

    radio.addEventListener("change", () => {
      answers[q.id] = index;

      list.querySelectorAll(".answer-option").forEach(item => {
        item.classList.remove("selected");
      });

      label.classList.add("selected");
      $("answerError").textContent = "";
    });

    const span = document.createElement("span");
    span.textContent = option;

    label.append(radio, span);
    list.append(label);
  });

  $("answerArea").append(list);
}

function renderEssay(q) {
  const wrap = document.createElement("div");

  q.parts.forEach((part, index) => {
    const label = document.createElement("label");
    label.className = "essay-part";
    label.textContent = part;

    const textarea = document.createElement("textarea");
    textarea.className = "essay-input";
    textarea.placeholder = "اكتب إجابتك هنا...";

    textarea.value = (answers[q.id] || [])[index] || "";

    textarea.addEventListener("input", () => {
      const values = answers[q.id] || [];
      values[index] = textarea.value;
      answers[q.id] = values;
      $("answerError").textContent = "";
    });

    wrap.append(label, textarea);
  });

  $("answerArea").append(wrap);
}

/* =====================================================
   6. TIMER
   ===================================================== */

function updateTimer() {
  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;

  $("timer").textContent =
    `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  $("timer").classList.toggle("danger", secondsLeft <= 15);
}

/* =====================================================
   7. VALIDATE AND ADVANCE
   ===================================================== */

function validateCurrentAnswer() {
  const q = questions[current];

  if (q.type === "essay") {
    const values = answers[q.id] || [];
    const missing = q.parts.some((part, index) =>
      !String(values[index] || "").trim()
    );

    if (missing) {
      $("answerError").textContent =
        "من فضلك أجب عن جميع أجزاء السؤال قبل الانتقال.";
      return false;
    }

    return true;
  }

  if (answers[q.id] === undefined || answers[q.id] === null) {
    $("answerError").textContent =
      "من فضلك اختر إجابة قبل الانتقال للسؤال التالي.";
    return false;
  }

  return true;
}

function advance() {
  if (isSubmitting) return;

  if (!validateCurrentAnswer()) return;

  clearInterval(timerId);

  if (current < questions.length - 1) {
    current++;
    renderQuestion();
  } else {
    submitExam();
  }
}

/* =====================================================
   8. CALCULATE OBJECTIVE SCORE
   ===================================================== */

function calculateObjective() {
  let score = 0;
  let correct = 0;
  let total = 0;

  questions.forEach(q => {
    if (q.type === "essay") return;

    total++;

    if (answers[q.id] === q.correct) {
      score += q.points;
      correct++;
    }
  });

  return {
    score: Number(score.toFixed(2)),
    correct,
    total
  };
}/* =====================================================
   12. DASHBOARD
   ===================================================== */

function getAttemptArray(result) {
  if (Array.isArray(result.attempts)) return result.attempts;
  if (Array.isArray(result.data?.attempts)) return result.data.attempts;
  if (Array.isArray(result.data)) return result.data;
  return [];
}

function renderDashboard(result) {
  const attempts = getAttemptArray(result);

  $("totalAttempts").textContent =
    result.totalAttempts ?? result.counts?.total ?? attempts.length;

  $("pendingAttempts").textContent =
    result.pendingAttempts ??
    result.counts?.pending ??
    attempts.filter(a => a.result === "قيد التصحيح" || a.status === "pending").length;

  $("averageScore").textContent =
    (result.averagePercentage ?? result.averageScore ?? 0) + "%";

  $("attemptList").innerHTML = "";

  if (!attempts.length) {
    $("attemptList").textContent = "لا توجد امتحانات مسجلة حتى الآن.";
    return;
  }

  attempts.forEach(attempt => {
    const card = document.createElement("div");
    card.className = "attempt-card";

    const name = document.createElement("h4");
    name.textContent =
      attempt.employeeName || attempt.name || "موظف";

    const details = document.createElement("p");
    details.textContent = [
      attempt.employeeCode || attempt.code || "",
      attempt.jobTitle || attempt.role || "",
      attempt.branch || ""
    ].filter(Boolean).join(" | ");

    const status = document.createElement("p");
    status.textContent =
      attempt.result || attempt.status || "غير محدد";

    const button = document.createElement("button");
    button.className = "primary";
    button.type = "button";
    button.textContent = "فتح بيانات المحاولة";

    button.addEventListener("click", () => {
      openGrading(attempt);
    });

    card.append(name, details, status, button);
    $("attemptList").append(card);
  });
}

async function refreshDashboard() {
  $("dashboardError").textContent = "";

  try {
    const result = await callAPI({
      action: "getDashboard",
      trainerPin
    });

    renderDashboard(result);
  } catch (error) {
    $("dashboardError").textContent = error.message;
  }
}

/* =====================================================
   13. ESSAY GRADING
   ===================================================== */

async function openGrading(attempt) {
  currentAttempt = attempt;

  const area = $("gradingArea");
  area.innerHTML = "";
  show("gradingArea");

  const title = document.createElement("h3");
  title.textContent =
    "تصحيح الأسئلة المقالية - " +
    (attempt.employeeName || attempt.name || "الموظف");
  area.append(title);

  const loading = document.createElement("p");
  loading.textContent = "جارٍ تحميل إجابات الموظف...";
  area.append(loading);

  const attemptKey = attempt.attemptId || attempt.id;
  if (!attemptKey) {
    loading.textContent = "لم يتم العثور على رقم المحاولة.";
    return;
  }

  try {
    const result = await callAPI({
      action: "getAttemptDetails",
      trainerPin,
      attemptId: attemptKey
    });

    if (!result || !Array.isArray(result.essays)) {
      throw new Error("لم تصل إجابات الأسئلة المقالية من الخادم.");
    }

    area.innerHTML = "";
    area.append(title);

    const employeeInfo = document.createElement("p");
    employeeInfo.className = "small-note";
    employeeInfo.textContent = [
      result.attempt?.employeeName || attempt.employeeName || "",
      result.attempt?.employeeCode || attempt.employeeCode || "",
      result.attempt?.jobTitle || attempt.jobTitle || "",
      result.attempt?.branch || attempt.branch || ""
    ].filter(Boolean).join(" | ");
    area.append(employeeInfo);

    const note = document.createElement("p");
    note.className = "small-note";
    note.textContent =
      "راجع إجابة الموظف لكل سؤال، ثم أدخل الدرجة التي يستحقها. لن تظهر النتيجة النهائية إلا بعد حفظ درجات الأسئلة السبعة.";
    area.append(note);

    const essayRecords = [...result.essays].sort((a, b) => {
      const ai = Number(String(a.questionId || "").replace("essay", ""));
      const bi = Number(String(b.questionId || "").replace("essay", ""));
      return ai - bi;
    });

    if (essayRecords.length !== essays.length) {
      throw new Error(
        `عدد الإجابات المقالية المسترجعة ${essayRecords.length}، والمتوقع ${essays.length}.`
      );
    }

    essayRecords.forEach((record, index) => {
      const essayIndex = Number(
        String(record.questionId || "").replace("essay", "")
      );
      const essay = essays[Number.isInteger(essayIndex) ? essayIndex : index];

      const row = document.createElement("div");
      row.className = "attempt-card";

      const heading = document.createElement("h4");
      heading.textContent =
        `${index + 1}. ${record.questionText || essay.title} - من ${record.maxPoints ?? essay.max} درجات`;
      row.append(heading);

      const answerLabel = document.createElement("strong");
      answerLabel.textContent = "إجابة الموظف:";
      row.append(answerLabel);

      const answer = document.createElement("pre");
      answer.style.whiteSpace = "pre-wrap";
      answer.style.wordBreak = "break-word";
      answer.style.fontFamily = "inherit";
      answer.style.margin = "8px 0 14px";
      answer.style.padding = "12px";
      answer.style.borderRadius = "10px";
      answer.style.background = "#FCEFE6";
      answer.style.color = "#302820";
      answer.textContent =
        String(record.employeeAnswer || "").trim() || "لم يتم تسجيل إجابة.";
      row.append(answer);

      const label = document.createElement("label");
      label.textContent = `الدرجة المستحقة (من ${record.maxPoints ?? essay.max}):`;

      const input = document.createElement("input");
      input.type = "number";
      input.min = "0";
      input.max = String(record.maxPoints ?? essay.max);
      input.step = "0.5";
      input.value =
        record.awardedPoints !== "" &&
        record.awardedPoints !== null &&
        record.awardedPoints !== undefined
          ? String(record.awardedPoints)
          : "0";
      input.dataset.index = index;
      input.dataset.max = String(record.maxPoints ?? essay.max);

      label.append(input);
      row.append(label);
      area.append(row);
    });

    const save = document.createElement("button");
    save.className = "primary";
    save.type = "button";
    save.textContent = "حفظ التصحيح واعتماد النتيجة";
    save.addEventListener("click", saveGrading);

    const close = document.createElement("button");
    close.className = "secondary";
    close.type = "button";
    close.textContent = "إغلاق";
    close.addEventListener("click", () => hide("gradingArea"));

    const actions = document.createElement("div");
    actions.className = "admin-tools";
    actions.append(save, close);
    area.append(actions);

  } catch (error) {
    loading.textContent =
      "تعذر تحميل الإجابات: " + (error.message || error);
  }
}

async function saveGrading() {
  if (!currentAttempt) return;

  const area = $("gradingArea");
  const inputs = [...area.querySelectorAll("input[data-index]")];

  if (inputs.length !== essays.length) {
    alert("لا يمكن حفظ التصحيح قبل تحميل إجابات الأسئلة السبعة.");
    return;
  }

  const scores = inputs.map(input => Number(input.value));

  const invalid = scores.some((score, index) =>
    !Number.isFinite(score) ||
    score < 0 ||
    score > Number(inputs[index].dataset.max)
  );

  if (invalid) {
    alert("راجع الدرجات. يوجد رقم خارج الحد المسموح.");
    return;
  }

  const essayTotal = scores.reduce((sum, value) => sum + value, 0);

  if (scores.length !== 7 || essayTotal > 26) {
    alert("تأكد من إدخال درجات الأسئلة المقالية السبعة، بإجمالي لا يتجاوز 26 درجة.");
    return;
  }

  const attemptKey = currentAttempt.attemptId || currentAttempt.id;
  if (!attemptKey) {
    alert("لم يتم العثور على رقم المحاولة.");
    return;
  }

  const saveButton = area.querySelector("button.primary");
  if (saveButton) {
    saveButton.disabled = true;
    saveButton.textContent = "جارٍ حفظ التصحيح...";
  }

  try {
    const result = await callAPI({
      action: "gradeEssay",
      trainerPin,
      attemptId: attemptKey,
      scores
    });

    alert(
      `تم حفظ التصحيح بنجاح.\n` +
      `درجة الموضوعي: ${result.objectiveScore ?? "-"} من 74\n` +
      `درجة المقالي: ${result.essayScore ?? essayTotal} من 26\n` +
      `الدرجة النهائية: ${result.finalScore ?? "-"} من 100\n` +
      `النتيجة: ${result.result || "تم الحفظ"}`
    );

    hide("gradingArea");
    await refreshDashboard();

  } catch (error) {
    alert("لم يتم تأكيد حفظ التصحيح: " + error.message);
    if (saveButton) {
      saveButton.disabled = false;
      saveButton.textContent = "حفظ التصحيح واعتماد النتيجة";
    }
  }
}

/* =====================================================
   14. EXPORT CSV
   ===================================================== */

async function exportCSV() {
  try {
    const result = await callAPI({
      action: "getDashboard",
      trainerPin
    });

    const attempts = getAttemptArray(result);

    const rows = [[
      "الاسم",
      "كود الموظف",
      "الوظيفة",
      "القسم",
      "جهة العمل",
      "الفرع",
      "الدرجة",
      "النسبة",
      "الحالة"
    ]];

    attempts.forEach(a => {
      rows.push([
        a.employeeName || a.name || "",
        a.employeeCode || a.code || "",
        a.jobTitle || a.role || "",
        a.department || "",
        a.businessUnit || "",
        a.branch || "",
        a.score ?? "",
        a.percentage ?? "",
        a.result || a.status || ""
      ]);
    });

    const csv = "\uFEFF" + rows.map(row =>
      row.map(value =>
        '"' + String(value ?? "").replaceAll('"', '""') + '"'
      ).join(",")
    ).join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Food_Safety_EX_Results.csv";

    document.body.append(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  } catch (error) {
    alert("تعذر تصدير البيانات: " + error.message);
  }
}

/* =====================================================
   15. EVENT LISTENERS
   ===================================================== */

$("startBtn").addEventListener("click", startExam);
$("nextBtn").addEventListener("click", advance);

$("adminOpen").addEventListener("click", openAdmin);
$("adminClose").addEventListener("click", closeAdmin);

$("loginBtn").addEventListener("click", trainerLogin);

$("adminPin").addEventListener("keydown", event => {
  if (event.key === "Enter") trainerLogin();
});

$("refreshDashboard").addEventListener("click", refreshDashboard);
$("exportBtn").addEventListener("click", exportCSV);

/* =====================================================
   16. INITIAL STATE
   ===================================================== */

hide("exam");
hide("submitted");
hide("admin");
hide("adminContent");
hide("gradingArea");

$("department").value = "";
$("startError").textContent = "";

console.log("Food Safety EX is ready.");
console.log("Questions:", tf.length + mcq.length + essays.length);
console.log("Total score: 100");
/* =====================================================
   9. SERVER CONNECTION
   ===================================================== */

async function callAPI(payload) {
  let result;
  try {
    // text/plain avoids the CORS preflight that Apps Script cannot answer
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    result = await response.json();
  } catch (e) {
    throw new Error("تعذر الاتصال بالخادم. تأكد من الإنترنت وحاول مرة أخرى.");
  }
  if (!result.ok) throw new Error(result.message || "حدث خطأ في الخادم.");
  return result;
}

/* =====================================================
   10. SUBMIT + AUTO SAVE
   ===================================================== */

const SAVE_KEY = "foodSafetyEX";

function saveProgress() {
  if ($("exam").classList.contains("hidden")) return;
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(
      { employee, attemptId, startedAt, questions, current, answers }));
  } catch (e) {}
}

function clearProgress() {
  try { localStorage.removeItem(SAVE_KEY); } catch (e) {}
}

function restoreProgress() {
  let data = null;
  try { data = JSON.parse(localStorage.getItem(SAVE_KEY)); } catch (e) {}
  if (!data || !data.questions?.[data.current]) return;

  ({ employee, attemptId, startedAt, questions, current, answers } = data);
  hide("intro");
  show("exam");
  renderQuestion();
}

async function submitExam() {
  if (isSubmitting) return;
  isSubmitting = true;
  clearInterval(timerId);

  const button = $("nextBtn");
  button.disabled = true;
  button.textContent = "جارٍ تسليم الامتحان...";
  $("answerError").textContent = "";

  const list = questions.map(q => {
    const essay = q.type === "essay";
    const isCorrect = !essay && answers[q.id] === q.correct;
    return {
      questionId: q.id,
      questionType: q.type,
      questionText: q.text,
      employeeAnswer: essay
        ? q.parts.map((p, i) => p + ": " + (answers[q.id]?.[i] || "")).join("\n")
        : q.options[answers[q.id]],
      correctAnswer: essay ? "" : q.options[q.correct],
      maxPoints: q.points,
      awardedPoints: isCorrect ? q.points : 0
    };
  });

  try {
    await callAPI({
      action: "submitAttempt",
      attemptId,
      employee,
      answers: list,
      objectiveScore: calculateObjective().score,
      duration: Math.round((Date.now() - startedAt) / 1000),
      questionOrder: questions.map(q => q.id)
    });
  } catch (error) {
    // "Already recorded" means an earlier try reached the sheet
    if (!error.message.includes("مسجلة بالفعل")) {
      isSubmitting = false;
      button.disabled = false;
      button.textContent = "إعادة التسليم";
      $("answerError").textContent = "لم يتم التسليم: " + error.message;
      return;
    }
  }

  clearProgress();
  hide("exam");
  show("submitted");
}

/* =====================================================
   11. TRAINER PANEL
   ===================================================== */

let screenBeforeAdmin = "intro";

function openAdmin() {
  if (!$("exam").classList.contains("hidden")) {
    alert("لا يمكن فتح لوحة المدربين أثناء الامتحان.");
    return;
  }
  if ($("admin").classList.contains("hidden")) {
    screenBeforeAdmin =
      $("submitted").classList.contains("hidden") ? "intro" : "submitted";
  }
  hide("intro");
  hide("submitted");
  show("admin");
}

function closeAdmin() {
  trainerPin = "";
  trainerName = "";
  $("adminPin").value = "";
  $("loginError").textContent = "";
  hide("admin");
  hide("adminContent");
  hide("gradingArea");
  show("adminLogin");
  show(screenBeforeAdmin);
}

async function trainerLogin() {
  const pin = $("adminPin").value.trim();
  $("loginError").textContent = "";
  if (!pin) {
    $("loginError").textContent = "أدخل رمز الدخول.";
    return;
  }

  $("loginBtn").disabled = true;
  try {
    const result = await callAPI({ action: "getDashboard", trainerPin: pin });
    trainerPin = pin;
    trainerName = result.trainerName;
    $("trainerName").textContent = "المدرب: " + trainerName;
    hide("adminLogin");
    show("adminContent");
    renderDashboard(result);
  } catch (error) {
    $("loginError").textContent = error.message;
  }
  $("loginBtn").disabled = false;
}

["startBtn", "nextBtn"].forEach(id =>
  $(id).addEventListener("click", saveProgress));
["input", "change"].forEach(type =>
  $("answerArea").addEventListener(type, saveProgress));

// Runs after the original script has set the initial screen
setTimeout(restoreProgress, 0);