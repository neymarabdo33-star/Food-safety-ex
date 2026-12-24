// Food Safety EX - النسخة الأولية المحلية
// ملاحظة: الحفظ هنا داخل المتصفح الحالي فقط. يلزم ربط Google Sheets قبل الاستخدام الفعلي على عدة أجهزة.
const PASS_MARK = 80;
const QUESTION_SECONDS = 90;
const ADMIN_PIN = "2468"; // غيّر الرمز قبل النشر، ولا تعتبره حماية آمنة في النسخة المحلية.

const tf = [
["من فوائد تطبيق السلامة الغذائية حماية المستهلكين وحماية العاملين",true],
["من أضرار عدم تطبيق السلامة الغذائية انتشار حالات التسمم الغذائي وسوء السمعة",true],
["البكتيريا كائنات في غاية الصغر بحيث لا يمكن رؤيتها بالعين المجردة",true],
["كل أنواع البكتيريا ضارة",false],
["تعتبر الحيوانات والذباب مصدراً لبكتيريا التسمم الغذائي",true],
["من الممكن استلام عبوات منتفخة أو بها خدوش",false],
["قفازات اليد تتلوث مثل الأيدي تماماً ومن الممكن أن تنقل البكتيريا",true],
["من طرق إدارة ومكافحة الآفات: الصيانة الجيدة، شركة مكافحة الحشرات، النظافة",true],
["يتكون نظام الهاسب HACCP من 10 مبادئ أساسية",false],
["من الضروري غسل اليدين باستمرار حتى يحدث التسمم الغذائي",false],
["أفضل طريقة لفك المنتجات المجمدة هي الفك بالمياه",false],
["سلامة الغذاء هي الإصابة بالتسمم نتيجة تناول طعام ملوث أو سام",false],
["تحتاج البكتيريا إلى الطعام والرطوبة والوقت والحرارة لكي تنمو",true],
["توجد بكتيريا السالمونيلا في اللحم المطهي",false],
["توجد بكتيريا العنقود الذهبي بالجروح والأنف والفم",true],
["يجب تغطية الرأس بغطاء الرأس حتى نمنع حدوث التلوث الفيزيائي",true],
["يمكن تذوق المواد الكيميائية وأيضاً خلطها ببعض للحصول على مادة أخرى",false],
["مادة سوما جريل هي الصحيحة لإزالة الشحوم من على الاستانلس",false],
["مادة سوفت كير بلس تستخدم لغسيل الأيدي للعاملين",true],
["يجب غسيل الأيدي باستمرار لمنع حدوث التلوث الكيميائي",false]
];

const mcq = [
["ما هو مفهوم السلامة الغذائية؟",["وجود أو التعرض لإحدى المخاطر","إجراءات الوقاية لضمان سلامة الغذاء","طعام ملوث","لا توجد إجابة صحيحة"],1],
["من أنواع المخاطر الفيزيائية (المادية):",["تناول المنتجات التي تسبب الحساسية كالمكسرات","عدم غسيل وتطهير الأيدي","ارتداء دبابيس أو مجوهرات","عمل الطعام وبجانبك مواد النظافة"],2],
["من أنواع المخاطر الكيميائية:",["تناول المنتجات التي تسبب الحساسية كالمكسرات","عدم غسيل وتطهير الأيدي","ارتداء دبابيس أو مجوهرات","عمل الطعام وبجانبك مواد النظافة"],3],
["من أنواع المخاطر البيولوجية:",["تناول المنتجات التي تسبب الحساسية كالمكسرات","عدم غسيل وتطهير الأيدي","ارتداء دبابيس أو مجوهرات","عمل الطعام وبجانبك مواد النظافة"],1],
["من أنواع المخاطر المسببة للحساسية:",["تناول المنتجات التي تسبب الحساسية كالمكسرات","عدم غسيل وتطهير الأيدي","ارتداء دبابيس أو مجوهرات","عمل الطعام وبجانبك مواد النظافة"],0],
["الفئات الأكثر عرضة للخطر هي:",["كبار السن والرضع والحوامل","الشباب","الأجانب","لا توجد إجابة صحيحة"],0],
["أيّاً مما يلي لا يجب فعله بالمطعم؟",["غسيل الأيدي","ارتداء الجوانتي عند عملية التنظيف","لمس الشعر أثناء العمل","ارتداء ملابس العمل"],2],
["يتطلب لنمو البكتيريا التي تسبب التسمم الغذائي كل ما يلي ما عدا:",["الدفء","الرطوبة","الطعام","درجة الحرارة المثالية لوقف نمو البكتيريا"],3],
["تتكاثر البكتيريا بشكل سريع ويتم التكاثر بالانقسام:",["الانقسام الأحادي","الانقسام الثنائي","الانقسام الثلاثي","الانقسام الرباعي"],1],
["درجة الطهي المثالية هي أعلى من ........ درجة مئوية",["63.5","65","75","83","37","25"],2],
["درجة إعادة الطهي المثالية هي ...... درجة مئوية",["63.5","65","75","83","37","25"],3],
["درجة الحرارة الخطرة هي ...... درجة مئوية",["5 إلى 63","65","75","83","37","25"],0],
["درجة الحرارة الأكثر خطورة هي ...... درجة مئوية",["63.5","65","75","83","37","25"],4],
["درجة حفظ الطعام الساخن هي أعلى من ...... درجة مئوية",["63.5","65","75","83","37","25"],1],
["درجة حرارة المخزن يجب أن تكون أقل من ...... درجة مئوية",["63.5","65","75","83","37","25"],5],
["درجة حرارة الخامات المجمدة (الفريزر)",["63.5","65","75","-18","37","25"],3],
["درجة حرارة الخامات المبردة (الثلاجة)",["63.5","65","75","-18","37","1 إلى 4"],5],
["من علامات تلف المنتج:",["اللزوجة","تلف التغليف","انعدام الرائحة","التعفن","جميع ما سبق"],4],
["التلوث العكسي هو:",["انتقال البكتيريا من منتج إلى آخر عن طريق وسيط (عائل)","تلوث ينتج من استخدام بلانشة خضراء لتقطيع الخضروات","تلوث ينتج من استخدام بلانشة صفراء لتقطيع الدواجن","الإجابة الأولى والثالثة صحيحة","لا توجد إجابة صحيحة"],0],
["تستخدم البلانشة ........ لتقطيع اللحوم",["الحمراء","الصفراء","الزرقاء","الخضراء","البيضاء"],0],
["تستخدم البلانشة ........ لتقطيع الدواجن",["الحمراء","الصفراء","الزرقاء","الخضراء","البيضاء"],1],
["تستخدم البلانشة ........ لتقطيع الأسماك",["الحمراء","الصفراء","الزرقاء","الخضراء","البيضاء"],2],
["تستخدم البلانشة ........ لتقطيع المطهيات من اللحوم والدواجن",["البنية","الصفراء","الزرقاء","الخضراء","البيضاء"],0],
["متى يجب غسيل اليدين (بالمنظف والمطهر)؟",["عند الخروج من الحمام","قبل التعامل مع المنتج","بعد العطس أو الكحة","جميع ما سبق"],3],
["من وسائل نقل التلوث كل ما يلي ما عدا:",["الأيدي","الملابس","البلانشات","غسيل الأيدي","الأواني"],3],
["يجب تخزين الطعام النيئ والطعام المطهي بشكل منفصل لأن:",["الحاجة تدعو لاستخدامها في جزأين مختلفين من المطبخ","الطعام النيئ ربما يلوث الطعام المطهي","الطعام المطهي يجب تخزينه في درجة حرارة أقل من الطعام النيئ","الطعام النيئ يجب تخزينه في درجة حرارة أكثر من الطعام المطهي","للتعقيم"],1],
["يجب عدم ارتداء .......... بالمطعم؟",["الخواتم","السلاسل","الأساور","جميع ما سبق"],3],
["ماذا ينبغي فعله إذا تجاوز الطعام تاريخ الصلاحية؟",["يجب طهي الطعام في ذلك اليوم","يجب نقل الطعام إلى الفريزر حتى يتم استعماله","يجب التخلص من الطعام","هناك ثلاثة أيام متاحة للطعام بعد تاريخ الصلاحية"],2],
["يقصد بقاعدة 20/20 أن ......؟",["غسيل الأواني والأيدي كل 20 دقيقة لمدة 20 دقيقة","غسيل الأيدي كل 20 ثانية لمدة 20 دقيقة","غسيل الأيدي كل 20 دقيقة لمدة 20 ثانية","غسيل الأواني والأيدي كل 20 ثانية لمدة 20 ثانية"],2],
["أي مما يلي هو السبب الرئيسي لارتداء ملابس العمل؟",["للحفاظ على ملابسك الخاصة نظيفة","لكي تبدو أنيقاً عند التفتيش","لتوضيح أن وظيفتك إعداد الطعام","لحماية الطعام من البكتيريا وأنواع التلوث الأخرى"],3],
["الوقت الأقصى لتبريد المنتج خارج الثلاجة باستخدام الحمام الثلجي؟",["30 دقيقة","60 دقيقة","90 دقيقة","120 دقيقة","140 دقيقة"],2],
["المقصود بقاعدة FIFO؟",["الأقرب على الانتهاء يصرف أولاً","المستلم أخيراً يصرف أولاً","المستلم أولاً يصرف أولاً","لا توجد إجابة صحيحة","كل ما سبق"],2],
["المقصود بقاعدة FEFO؟",["الأقرب على الانتهاء يصرف أولاً","المستلم أخيراً يصرف أولاً","المستلم أولاً يصرف أولاً","لا توجد إجابة صحيحة","كل ما سبق"],0],
["مادة إند باك تابلت تستخدم في:",["تطهير الخضار","تطهير البالوعات","إزالة الشحوم من على الجريل","لا توجد إجابة صحيحة","كل ما سبق"],0],
["سوما فورس مادة كيميائية تستخدم في:",["إزالة الشحوم من على الاستانلس","تنظيف الأرضيات","تطهير أدوات المطبخ","إزالة الصدأ والأملاح","تجفيف المعدات"],0],
["مادة .......... تستخدم لتطهير البالوعات؟",["سوما أوا وان وان","سوما ستريب","سوما سبيشيال","سوما فورس","سوما كومبي"],1]
];

const essays = [
{title:"اذكر خطوات التنظيف الستة",max:3,parts:["الخطوات الستة بالترتيب"]},
{title:"ماذا تفعل في الحالات الآتية؟",max:3,parts:["إذا استلمت طعاماً مجمداً وهو في طريقه للذوبان","اذكر أعراض التسمم الغذائي","عند استلام الطلبية وجدت منتجاً فاسداً"]},
{title:"اذكر أربعة أشياء غير مسموح فعلها بالمطعم",max:3,parts:["أربعة أمثلة"]},
{title:"قم بترتيب المنتجات بالترتيب الصحيح من الأعلى إلى الأسفل",max:3,parts:["الطعام الجاهز، الخضروات، الأسماك، اللحوم، اللحوم المصنعة، الدواجن"]},
{title:"اذكر الإجراءات الصحيحة لاستلام وتخزين المنتجات",max:3,parts:["الإجراءات الصحيحة"]},
{title:"اذكر دائرة الطعام (Food Cycle)",max:5,parts:["مراحل دورة الطعام"]},
{title:"اذكر المنتجات المسببة للحساسية",max:6,parts:["اذكر المنتجات"]},
];

let questions = [];
let current = 0, secondsLeft = QUESTION_SECONDS, timerId = null, locked = false;
let answers = {};
let employee = {};
let attemptId = null;

const $ = id => document.getElementById(id);
const show = id => $(id).classList.remove("hidden");
const hide = id => $(id).classList.add("hidden");
function buildQuestions(){
  questions = [];
  tf.forEach((q,i)=>questions.push({type:"tf",section:"القسم الأول: صح وخطأ",text:q[0],options:["صح","خطأ"],correct:q[1]?0:1,points:1,key:"tf"+i}));
  mcq.forEach((q,i)=>questions.push({type:"mcq",section:"القسم الثاني: اختر الإجابة الصحيحة",text:q[0],options:q[1],correct:q[2],points:1.5,key:"mcq"+i}));
  essays.forEach((q,i)=>questions.push({type:"essay",section:"القسم الثالث: الأسئلة المقالية",text:q.title,parts:q.parts,max:q.max,points:q.max,key:"essay"+i}));
}
function startExam(){
  const name=$("employeeName").value.trim(), code=$("employeeCode").value.trim(), role=$("employeeRole").value.trim(), branch=$("branch").value.trim();
  if(!name||!code||!role||!branch){alert("من فضلك أكمل الاسم والكود والوظيفة والفرع.");return;}
  employee={name,code,role,department:$("department").value.trim(),branch,date:new Date().toLocaleString("ar-EG")};
  attemptId="FSE-"+Date.now()+"-"+Math.random().toString(36).slice(2,7);
  buildQuestions(); current=0; answers={}; hide("intro"); hide("submitted"); show("exam"); renderQuestion();
}
function renderQuestion(){
  locked=false; clearInterval(timerId); secondsLeft=QUESTION_SECONDS;
  const q=questions[current], total=questions.length;
  $("sectionPill").textContent=q.section;
  $("progressLabel").textContent=`السؤال ${current+1} من ${total}`;
  $("qNumber").textContent=`السؤال ${current+1}`;
  $("questionText").textContent=q.text;
  $("progressBar").style.width=((current)/total*100)+"%";
  $("answerArea").innerHTML="";
  if(q.type==="essay"){
    const wrap=document.createElement("div");
    q.parts.forEach((part,i)=>{
      const label=document.createElement("label"); label.className="essay-part";
      label.style.cssText="display:block;font-weight:700;font-size:13px;margin:12px 0 6px";
      label.textContent=part;
      const ta=document.createElement("textarea");ta.className="essay-input";ta.placeholder="اكتب إجابتك هنا...";
      ta.value=(answers[q.key]||[])[i]||"";
      ta.addEventListener("input",()=>{const a=answers[q.key]||[];a[i]=ta.value;answers[q.key]=a;});
      wrap.append(label,ta);
    });
    $("answerArea").append(wrap);
  }else{
    const list=document.createElement("div");list.className="options";
    q.options.forEach((opt,i)=>{
      const label=document.createElement("label");label.className="option";
      const radio=document.createElement("input");radio.type="radio";radio.name="answer";radio.value=i;
      if(answers[q.key]===i){radio.checked=true;label.classList.add("selected");}
      radio.addEventListener("change",()=>{
        answers[q.key]=i;list.querySelectorAll(".option").forEach(x=>x.classList.remove("selected"));label.classList.add("selected");
      });
      const span=document.createElement("span");span.textContent=opt;label.append(radio,span);list.append(label);
    });
    $("answerArea").append(list);
  }
  $("nextBtn").textContent=current===total-1?"تسليم الامتحان":"التالي";
  updateTimer(); timerId=setInterval(()=>{secondsLeft--;updateTimer();if(secondsLeft<=0)advance();},1000);
}
function updateTimer(){
  $("timer").textContent=`${String(Math.floor(secondsLeft/60)).padStart(2,"0")}:${String(secondsLeft%60).padStart(2,"0")}`;
  $("timer").classList.toggle("warning",secondsLeft<=15);
}
function advance(){
  if(locked)return;locked=true;clearInterval(timerId);
  if(current<questions.length-1){current++;renderQuestion();}
  else submitExam();
}
function calculateObjective(){
  let score=0,correct=0,total=0;
  questions.forEach(q=>{if(q.type==="essay")return;total++;if(answers[q.key]===q.correct){score+=q.points;correct++;}});
  return {score,correct,total};
}
function submitExam(){
  clearInterval(timerId);
  const obj=calculateObjective();
  const attempt={id:attemptId,employee,answers,objectiveScore:obj.score,correct:obj.correct,objectiveCount:obj.total,essayScores:null,status:"pending",submittedAt:new Date().toISOString()};
  const all=JSON.parse(localStorage.getItem("foodSafetyAttempts")||"[]");all.push(attempt);localStorage.setItem("foodSafetyAttempts",JSON.stringify(all));
  hide("exam");show("submitted");
}
$("startBtn").addEventListener("click",startExam);
$("nextBtn").addEventListener("click",advance);
$("adminOpen").addEventListener("click",()=>{hide("intro");hide("exam");hide("submitted");show("admin");hide("adminContent");show("adminLogin");$("adminPin").value="";});
$("adminClose").addEventListener("click",()=>{hide("admin");if(!employee.name)show("intro");});
$("loginBtn").addEventListener("click",()=>{
  if($("adminPin").value!==ADMIN_PIN){alert("رمز الدخول غير صحيح.");return;}
  hide("adminLogin");show("adminContent");renderAttempts();
});
function renderAttempts(){
  const all=JSON.parse(localStorage.getItem("foodSafetyAttempts")||"[]");
  $("attemptList").innerHTML="";
  if(!all.length){$("attemptList").innerHTML="<p>لا توجد امتحانات محفوظة على هذا المتصفح حتى الآن.</p>";return;}
  all.slice().reverse().forEach(a=>{
    const card=document.createElement("div");card.className="attempt-card";
    const h=document.createElement("h3");h.textContent=a.employee.name+" — "+a.employee.code;
    const p=document.createElement("p");p.textContent=`${a.employee.role} | ${a.employee.branch} | ${a.status==="graded"?"تم التصحيح":"في انتظار التصحيح"}`;
    const p2=document.createElement("p");p2.textContent=`الدرجة الموضوعية: ${a.objectiveScore} من 74`;
    const btn=document.createElement("button");btn.className="primary";btn.textContent=a.status==="graded"?"عرض التصحيح":"تصحيح الإجابات المقالية";btn.addEventListener("click",()=>openGrading(a.id));
    card.append(h,p,p2,btn);$("attemptList").append(card);
  });
}
function openGrading(id){
  const all=JSON.parse(localStorage.getItem("foodSafetyAttempts")||"[]"),a=all.find(x=>x.id===id);if(!a)return;
  const area=$("gradingArea");area.innerHTML="";show("gradingArea");
  const head=document.createElement("h3");head.textContent=`تصحيح: ${a.employee.name} — الدرجة الموضوعية ${a.objectiveScore}/74`;area.append(head);
  essays.forEach((e,i)=>{
    const row=document.createElement("div");row.className="grade-row";
    const h=document.createElement("h4");h.textContent=`${i+1}. ${e.title} (من ${e.max})`;row.append(h);
    const vals=Array.isArray(a.answers["essay"+i])?a.answers["essay"+i]:[];
    vals.forEach((v,j)=>{const p=document.createElement("p");p.textContent=(e.parts[j]||"الإجابة")+": "+(v||"لم تتم الإجابة");row.append(p);});
    const lab=document.createElement("label");lab.textContent="الدرجة المستحقة: ";
    const input=document.createElement("input");input.type="number";input.min="0";input.max=String(e.max);input.step="0.5";input.value=a.essayScores?a.essayScores[i]:"0";input.dataset.index=i;lab.append(input);row.append(lab);area.append(row);
  });
  const save=document.createElement("button");save.className="primary";save.textContent="حفظ التصحيح واعتماد النتيجة";
  save.addEventListener("click",()=>{
    const scores=[...area.querySelectorAll("input[data-index]")].map(x=>Number(x.value));
    if(scores.some((v,i)=>!Number.isFinite(v)||v<0||v>essays[i].max)){alert("راجع الدرجات؛ يوجد رقم خارج الحد المسموح.");return;}
    const essayTotal=scores.reduce((s,v)=>s+v,0),finalScore=a.objectiveScore+essayTotal;
    a.essayScores=scores;a.essayTotal=essayTotal;a.finalScore=finalScore;a.status="graded";a.pass=finalScore>=80;a.gradedAt=new Date().toISOString();
    localStorage.setItem("foodSafetyAttempts",JSON.stringify(all));
    alert(`تم حفظ التصحيح. الدرجة النهائية: ${finalScore}/100 — ${a.pass?"ناجح":"لم يجتز"}`);
    hide("gradingArea");renderAttempts();
  });
  const cancel=document.createElement("button");cancel.className="secondary";cancel.textContent="إغلاق";cancel.addEventListener("click",()=>hide("gradingArea"));
  const actions=document.createElement("div");actions.className="grade-actions";actions.append(save,cancel);area.append(actions);
}
$("exportBtn").addEventListener("click",()=>{
  const all=JSON.parse(localStorage.getItem("foodSafetyAttempts")||"[]");
  const rows=[["الاسم","الكود","الوظيفة","القسم","الفرع","الدرجة الموضوعية","درجة المقالي","الدرجة النهائية","الحالة"]];
  all.forEach(a=>rows.push([a.employee.name,a.employee.code,a.employee.role,a.employee.department,a.employee.branch,a.objectiveScore,a.essayTotal??"",a.finalScore??"",a.status==="graded"?(a.pass?"ناجح":"لم يجتز"):"في انتظار التصحيح"]));
  const csv="\uFEFF"+rows.map(r=>r.map(v=>'"'+String(v??"").replaceAll('"','""')+'"').join(",")).join("\n");
  const blob=new Blob([csv],{type:"text/csv;charset=utf-8"}),url=URL.createObjectURL(blob),link=document.createElement("a");link.href=url;link.download="Food_Safety_Results.csv";link.click();URL.revokeObjectURL(url);
});
$("clearBtn").addEventListener("click",()=>{
  if(confirm("هل أنت متأكد من مسح كل بيانات الامتحانات المحفوظة على هذا المتصفح؟")){localStorage.removeItem("foodSafetyAttempts");renderAttempts();}
});
