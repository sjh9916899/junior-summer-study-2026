const SUBJECTS = {
  chinese: {
    name: "语文",
    short: "语",
    color: "#d85d55",
    soft: "#fdebe9",
    icon: "文",
    focus: "阅读方法与写作表达",
    outline: [
      "第一单元：四季美景与观察表达",
      "第二单元：亲情记忆与记事方法",
      "第三单元：学习成长与中心突出",
      "第四单元：人生意义与思路清晰",
      "第五单元：人与动物的关系",
      "第六单元：联想、想象与寓言"
    ]
  },
  math: {
    name: "数学",
    short: "数",
    color: "#3f6bdc",
    soft: "#e8efff",
    icon: "∑",
    focus: "基础概念、应用与思维挑战",
    outline: [
      "第一章：有理数",
      "第二章：有理数的运算",
      "第三章：代数式",
      "第四章：整式的加减",
      "第五章：一元一次方程",
      "第六章：几何图形初步"
    ]
  },
  english: {
    name: "英语",
    short: "英",
    color: "#d59120",
    soft: "#fff3d7",
    icon: "Aa",
    focus: "音标拼读、听说与单元表达",
    outline: [
      "Starter Unit 1：Hello!",
      "Starter Unit 2：Keep Tidy!",
      "Starter Unit 3：Welcome!",
      "Unit 1：You and Me",
      "Unit 2：We're Family!",
      "Unit 3：My School",
      "Unit 4：My Favourite Subject",
      "Unit 5：Fun Clubs",
      "Unit 6：A Day in the Life",
      "Unit 7：Happy Birthday!"
    ]
  },
  daofa: {
    name: "道德与法治",
    short: "道",
    color: "#9462cf",
    soft: "#f1e8fb",
    icon: "心",
    focus: "生活情境、观点与行动",
    outline: [
      "第一单元：少年有梦",
      "第二单元：成长的时空",
      "第三单元：珍爱我们的生命",
      "第四单元：追求美好人生"
    ]
  },
  history: {
    name: "历史",
    short: "史",
    color: "#b36a3c",
    soft: "#f8eadf",
    icon: "史",
    focus: "时间轴、因果与史料证据",
    outline: [
      "第一单元：史前时期",
      "第二单元：夏商周时期",
      "第三单元：秦汉时期",
      "第四单元：三国两晋南北朝时期",
      "学史方法：文物、纪年法与历史地图"
    ]
  },
  geography: {
    name: "地理",
    short: "地",
    color: "#2d9a83",
    soft: "#e3f6f1",
    icon: "◎",
    focus: "地图、空间关系与生活观察",
    outline: [
      "地理第一课：与同学们谈地理",
      "第一章：地球",
      "第二章：地图",
      "第三章：陆地和海洋",
      "第四章：天气与气候",
      "第五章：居民与文化",
      "第六章：发展与合作"
    ]
  },
  biology: {
    name: "生物学",
    short: "生",
    color: "#5a9f3b",
    soft: "#eaf6e3",
    icon: "叶",
    focus: "观察、实验与结构层次",
    outline: [
      "第一单元：生物和细胞",
      "第一章：认识生物",
      "第二章：认识细胞",
      "第三章：从细胞到生物体",
      "第二单元：多种多样的生物",
      "第一章：藻类与植物的类群",
      "第二章：动物的类群",
      "第三章：微生物",
      "第四章：生物分类的方法"
    ]
  },
  review: {
    name: "综合复盘",
    short: "复",
    color: "#69708a",
    soft: "#edf0f5",
    icon: "✓",
    focus: "回忆、订正与下周准备",
    outline: []
  }
};

const WEEK_DATA = [
  {
    title: "平稳过渡，建立初中学习方法",
    description: "先学会怎么预习，再进入具体知识。英语重点补音标入口，数学建立有理数概念，语文学习景物阅读。",
    math: ["正数和负数", "有理数及大小比较", "数轴、相反数与绝对值", "第一章基础应用", "第一章思维挑战"],
    english: ["26个字母与问候", "元音字母初步拼读", "常见短元音辨音", "Starter Unit 1 至 3表达", "音标第一周闯关"],
    chinese: ["《春》：抓住景物特征", "《济南的冬天》：体会景物层次", "古代诗歌：从意象读情感", "阅读方法：圈画与概括", "写作：热爱写作，学会观察"],
    rotation: {
      geography: "与同学们谈地理：学会用地理眼光观察",
      biology: "观察周边环境中的生物",
      history: "远古时期的人类活动",
      daofa: "开启初中生活",
      review: "四科新课第一次回忆测试"
    }
  },
  {
    title: "夯实基础，把新概念连成线",
    description: "数学进入运算规则，英语开始正式单元，语文练习记事，四门新课建立第一张知识地图。",
    math: ["有理数的加法", "有理数的减法", "加减混合运算", "有理数的乘除法", "运算律与错因整理"],
    english: ["Unit 1 自我介绍与be动词", "Unit 1 人称代词与阅读", "Unit 2 家庭成员与描述", "Unit 2 一般现在时", "单元口语与听力复盘"],
    chinese: ["《秋天的怀念》：人物情感", "《散步》：事件与主题", "《世说新语》：文言入门", "阅读方法：概括事件", "写作：学会记事"],
    rotation: {
      geography: "地球的宇宙环境",
      biology: "生物的特征",
      history: "原始农业与中华文明起源",
      daofa: "正确认识自我",
      review: "用思维导图整理四科知识"
    }
  },
  {
    title: "从算术迈向代数",
    description: "数学开始用字母表示数量关系，英语转入校园主题，语文强化中心意识，新课关注工具和时间线。",
    math: ["乘方与运算顺序", "科学记数法初步", "列代数式表示数量关系", "代数式的值", "从算术到代数思维挑战"],
    english: ["Unit 3 学校场所词汇", "There be结构", "方位介词", "描述校园的阅读与写作", "Unit 3综合表达"],
    chinese: ["《从百草园到三味书屋》", "《往事依依》：成长回忆", "《论语》十二章：学习方法", "阅读方法：突出中心", "写作：如何突出中心"],
    rotation: {
      geography: "地球与地球仪",
      biology: "学习使用显微镜",
      history: "夏商西周王朝的更替",
      daofa: "梦想始于当下",
      review: "地图、显微镜与时间轴方法复盘"
    }
  },
  {
    title: "形成结构，提升迁移能力",
    description: "数学学习整式，英语表达学科与社团，语文进入人生主题，四科新课训练解释原因。",
    math: ["整式与单项式", "多项式与同类项", "合并同类项", "去括号与整式加减", "整式综合挑战"],
    english: ["Unit 4 学科与喜好", "连词and、but、because", "Unit 5 社团与能力", "情态动词can", "学科与社团项目表达"],
    chinese: ["《纪念白求恩》：提炼观点", "《回忆我的母亲》：选材", "《诫子书》：文言理解", "阅读方法：梳理思路", "写作：思路要清晰"],
    rotation: {
      geography: "地球的运动",
      biology: "植物细胞和动物细胞",
      history: "春秋战国的社会变化",
      daofa: "幸福和睦的家庭",
      review: "因果关系与观点表达复盘"
    }
  },
  {
    title: "解决问题，强化表达",
    description: "数学用方程解决实际问题，英语表达日常生活，语文研读人与动物，四科新课突出应用。",
    math: ["从算式到方程", "等式的性质", "解一元一次方程", "实际问题与一元一次方程", "方程建模挑战"],
    english: ["Unit 6 日常作息", "时间表达与特殊疑问句", "Unit 7 生日与日期", "序数词与综合问答", "生活主题口语输出"],
    chinese: ["《猫》：多角度理解", "《我的白鸽》：细节描写", "《狼》：文言叙事", "阅读方法：比较与评价", "活动探究：人与动物"],
    rotation: {
      geography: "地图的阅读与地形图判读",
      biology: "细胞的生活与分裂",
      history: "秦统一中国与秦末农民起义",
      daofa: "和谐的师生关系与集体成长",
      review: "应用题、材料题与图表题复盘"
    }
  },
  {
    title: "整合复习，带着底气进初中",
    description: "用项目、测试和错题回看六周学习成果，不追求抢跑全册，重点留下可持续的学习方法。",
    math: ["几何图形与立体图形", "直线、射线、线段", "角的认识与度量", "六章核心概念串联", "数学结营挑战"],
    english: ["音标总复习与拼读", "核心词汇分类复习", "核心语法情境复习", "听说读写综合任务", "英语结营展示"],
    chinese: ["寓言与联想想象", "古诗文分类复习", "六单元阅读方法回顾", "作文素材库整理", "语文结营写作"],
    rotation: {
      geography: "天气与气候核心概念复盘",
      biology: "从细胞到生物体复盘",
      history: "秦汉时期时间轴复盘",
      daofa: "生命安全与美好人生预览",
      review: "七科结营报告与开学准备"
    }
  }
];

const ROTATION = ["geography", "biology", "history", "daofa", "review"];
const DAY_NAMES = ["星期一", "星期二", "星期三", "星期四", "星期五"];

const schedule = WEEK_DATA.flatMap((week, weekIndex) =>
  DAY_NAMES.map((dayName, dayIndex) => {
    const rotationSubject = ROTATION[dayIndex];
    const tasks = [
      makeTask(weekIndex, dayIndex, "math", week.math[dayIndex], 40),
      makeTask(weekIndex, dayIndex, "english", week.english[dayIndex], 40),
      makeTask(weekIndex, dayIndex, "chinese", week.chinese[dayIndex], 35),
      makeTask(weekIndex, dayIndex, rotationSubject, week.rotation[rotationSubject], 35),
      makeTask(weekIndex, dayIndex, "review", "今日回忆、订正与自我评价", 10)
    ];
    return {
      id: weekIndex * 5 + dayIndex + 1,
      week: weekIndex + 1,
      dayName,
      title: week.title,
      tasks
    };
  })
);

function makeTask(weekIndex, dayIndex, subject, topic, minutes) {
  return {
    id: `w${weekIndex + 1}d${dayIndex + 1}-${subject}`,
    subject,
    topic,
    minutes
  };
}

const SAMPLE_LESSONS = {
  "正数和负数": {
    goals: ["理解正数、负数用来表示具有相反意义的量", "会判断一个数是正数、负数还是0", "能用正负数描述生活中的变化"],
    points: [
      ["相反意义的量", "上升与下降、收入与支出、零上与零下，都需要先确定一个方向为正，另一个方向为负。"],
      ["0的角色", "0既不是正数，也不是负数。它常常是正负数的分界或某个现实标准。"],
      ["先定标准再写数", "题目中的正负号不是好坏，而是方向。写答案前先找清楚题目规定的正方向。"]
    ],
    quiz: [
      { q: "如果向东走5米记作+5米，那么向西走3米应记作？", options: ["+3米", "-3米", "0米"], answer: 1 },
      { q: "下面说法正确的是？", options: ["0是最小的正数", "0是负数", "0既不是正数也不是负数"], answer: 2 }
    ],
    challenge: "某水库以警戒水位为0米，上午水位为+0.3米，下午下降0.5米。请用正负数表示下午水位，并说出你的计算过程。"
  },
  "26个字母与问候": {
    goals: ["准确辨认并读出26个英文字母", "掌握常用问候表达", "开始建立字母名称与单词发音的区别"],
    points: [
      ["字母名不等于字母音", "字母A的名称读音和它在不同单词中的发音可能不同。先会读字母名，再逐步学习音标和拼读。"],
      ["问候要看时间和场景", "Good morning用于早晨，Hello和Hi比较通用，Nice to meet you常用于初次见面。"],
      ["开口比默记更重要", "每个句子朗读三遍：慢速读清楚、正常速度读顺、看中文提示独立说出。"]
    ],
    speak: ["Hello!", "Good morning!", "How are you?", "Nice to meet you."],
    quiz: [
      { q: "初次见到新同学，哪句最合适？", options: ["Good night.", "Nice to meet you.", "See you yesterday."], answer: 1 },
      { q: "关于字母和音标，正确的是？", options: ["字母名就是单词中的唯一发音", "学音标能帮助我们拼读生词", "只看单词不需要开口"], answer: 1 }
    ],
    challenge: "用三句话完成一次自我介绍：问候、说出名字、表达很高兴认识对方。"
  },
  "《春》：抓住景物特征": {
    goals: ["知道阅读写景文章要抓住对象、特征和顺序", "能圈画带有感官体验的词句", "尝试用一段话描写夏日清晨"],
    points: [
      ["先找写了什么", "把文中出现的景物分组，看看作者选择了哪些有代表性的对象。"],
      ["再看有什么特点", "关注颜色、声音、动作、气味、触感等词语，理解景物怎样变得鲜活。"],
      ["最后看怎么组织", "文章可能按远近、时间或观察角度展开。理清顺序，概括才不会漏。"]
    ],
    quiz: [
      { q: "概括写景段落时，最完整的思路是？", options: ["只抄优美句子", "景物对象、主要特征、描写顺序", "只找修辞手法"], answer: 1 },
      { q: "“鸟儿将窠巢安在繁花嫩叶当中”主要调动了哪种感官？", options: ["视觉", "味觉", "触觉"], answer: 0 }
    ],
    challenge: "观察窗外或阳台，用80至120字描写一个夏日景物，至少写出两种感官体验。"
  },
  "与同学们谈地理：学会用地理眼光观察": {
    goals: ["知道地理关注位置、环境与人类活动", "能从生活现象中提出地理问题", "尝试用地图表达空间关系"],
    points: [
      ["在哪里", "地理学习首先关心位置。一个地方在哪儿，离我们多远，周围有什么。"],
      ["为什么在那里", "自然条件、交通、资源和人类选择会共同影响事物的分布。"],
      ["与生活有什么关系", "天气影响出行，地形影响城市，地图帮助我们规划路线。地理就在日常生活里。"]
    ],
    quiz: [
      { q: "下面哪个问题最有地理味？", options: ["这个字怎么写", "厦门为什么夏季台风较多", "一首诗有几句"], answer: 1 },
      { q: "表达两个地点空间关系最合适的工具是？", options: ["地图", "成语词典", "计算器"], answer: 0 }
    ],
    challenge: "画一张从家到常去地点的简图，标出方向、主要道路和两个地标。"
  },
  "观察周边环境中的生物": {
    goals: ["区分生物与非生物", "学习有目的、有记录的观察", "能描述环境与生物之间的联系"],
    points: [
      ["观察不是随便看", "观察前要明确对象和问题，观察时记录时间、地点、数量、形态与行为。"],
      ["判断要有证据", "生物通常表现出生长、繁殖、应激、代谢等生命现象，不能只凭会不会移动判断。"],
      ["尊重生命与安全", "户外观察不随意捕捉、不品尝陌生生物、不进入危险区域。"]
    ],
    quiz: [
      { q: "下面哪项最能说明植物是生物？", options: ["颜色是绿色", "能生长并繁殖", "不会快速移动"], answer: 1 },
      { q: "科学观察记录应该包括？", options: ["只写喜欢或不喜欢", "时间、地点和具体特征", "凭印象回忆"], answer: 1 }
    ],
    challenge: "选择阳台或小区里一种生物，连续观察10分钟，记录它的形态、行为和周围环境。"
  },
  "远古时期的人类活动": {
    goals: ["理解历史结论需要证据", "知道考古发现是认识远古人类的重要依据", "初步建立时间先后意识"],
    points: [
      ["史料是历史学习的证据", "遗址、化石、石器等实物资料可以帮助我们认识没有文字记录的时代。"],
      ["年代越早，距今越远", "阅读时间轴时要先看方向和单位，再判断事件的先后。"],
      ["结论要对应证据", "发现用火遗迹可以推测人类使用火，但不能凭一个证据无限扩大结论。"]
    ],
    quiz: [
      { q: "研究远古人类生活最直接的重要资料是？", options: ["现代小说", "考古遗址和遗物", "网络传说"], answer: 1 },
      { q: "距今170万年和距今70万年相比，哪个更早？", options: ["距今170万年", "距今70万年", "一样早"], answer: 0 }
    ],
    challenge: "用“证据、推测、结论”三个词，说明考古学家怎样认识远古人类的生活。"
  },
  "开启初中生活": {
    goals: ["认识小学到初中的变化", "找到新阶段可以主动把握的机会", "制定一个具体、可执行的适应目标"],
    points: [
      ["变化本身并不可怕", "科目增加、节奏加快、同学和老师变化，都是新阶段的正常现象。"],
      ["把担心变成行动", "担心科目多，可以使用任务清单；担心跟不上，可以提前预习并及时提问。"],
      ["目标要具体", "“我要努力”太模糊。可以改成“每天整理一次任务清单，睡前检查完成情况”。"]
    ],
    quiz: [
      { q: "面对初中新科目，哪种做法更有效？", options: ["先担心一个暑假", "建立计划并逐步尝试", "遇到不会就放弃"], answer: 1 },
      { q: "下面哪个目标最具体？", options: ["我要变优秀", "我要认真", "每天晚饭后整理第二天的学习用品"], answer: 2 }
    ],
    challenge: "写下一件你对初中生活的期待、一件担心，以及一个可以马上采取的行动。"
  }
};

Object.assign(SAMPLE_LESSONS, window.WEEK_ONE_LESSONS || {});

const GENERIC_GUIDANCE = {
  chinese: ["先通读，标出不理解的词句", "用一句话概括主要内容", "圈画关键句并写下自己的疑问", "完成一个50至100字的小表达"],
  math: ["先读概念，找出关键词和条件", "模仿例题完成一道基础题", "说清每一步为什么这样做", "完成一道变式或生活应用题"],
  english: ["先听或朗读核心词句三遍", "标出不会读的单词和发音", "理解本课表达使用的场景", "脱离课本完成一次口头输出"],
  geography: ["找位置和空间关系", "读图例、方向与关键信息", "解释现象形成的原因", "联系一个身边的地理现象"],
  biology: ["明确观察或实验问题", "找出结构、功能和层次关系", "用图或表整理概念", "用证据解释一个生命现象"],
  history: ["把事件放到时间轴上", "找人物、事件、原因和影响", "区分史实与评价", "用史料证据支持结论"],
  daofa: ["阅读生活情境", "找出情境中的问题与观点", "说明判断理由", "提出一个可以执行的行动"],
  review: ["合上资料回忆今天学了什么", "检查错题并写下错因", "用一句话说出最重要的收获", "给今天的专注度打分"]
};

const STORAGE_KEY = "junior-preview-2026-state-v1";
let state = loadState();
let currentRoute = "home";
let previewDay = getProgramState().dayIndex;

const mainContent = document.querySelector("#mainContent");
const lessonDialog = document.querySelector("#lessonDialog");
const lessonContent = document.querySelector("#lessonContent");
const toast = document.querySelector("#toast");

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved && saved.completed ? saved : { completed: {}, quizResults: {} };
  } catch {
    return { completed: {}, quizResults: {} };
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getProgramState() {
  const now = new Date();
  now.setHours(12, 0, 0, 0);
  const start = new Date(2026, 6, 6, 12);
  const end = new Date(2026, 7, 15, 12);
  if (now < start) {
    const daysAway = Math.ceil((start - now) / 86400000);
    return { phase: "before", dayIndex: 0, message: `距离开营还有${daysAway}天` };
  }
  if (now > end) {
    return { phase: "after", dayIndex: 29, message: "暑假计划已结束，可以继续巩固" };
  }
  let studyDays = 0;
  const cursor = new Date(start);
  while (cursor <= now) {
    const weekday = cursor.getDay();
    if (weekday >= 1 && weekday <= 5) studyDays += 1;
    cursor.setDate(cursor.getDate() + 1);
  }
  return {
    phase: "during",
    dayIndex: Math.max(0, Math.min(29, studyDays - 1)),
    message: `第${Math.max(1, studyDays)}个学习日`
  };
}

function render(route = currentRoute) {
  currentRoute = route;
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.classList.toggle("active", button.dataset.route === route);
  });
  const renderers = {
    home: renderHome,
    plan: renderPlan,
    subjects: renderSubjects,
    report: renderReport
  };
  mainContent.innerHTML = renderers[route]();
  mainContent.focus({ preventScroll: true });
}

function renderHome() {
  const program = getProgramState();
  const day = schedule[previewDay];
  const done = day.tasks.filter((task) => state.completed[task.id]).length;
  const minutes = day.tasks.filter((task) => state.completed[task.id]).reduce((sum, task) => sum + task.minutes, 0);
  const overall = getOverallStats();
  const heroTitle = program.phase === "before" ? "先熟悉方法，7月6日从容出发" : `今天是第${day.id}个学习日`;
  const heroCopy = program.phase === "before"
    ? "首日内容已经准备好。现在可以先试学，正式开营后网站会自动切换到当天任务。"
    : `${day.title}。完成三科主课、一门轮换新课和10分钟复盘。`;

  return `
    <section class="page-section">
      <div class="hero">
        <div class="hero-main">
          <p class="eyebrow">${program.message} · 第${day.week}周</p>
          <h1>${heroTitle}</h1>
          <p class="hero-copy">${heroCopy}</p>
          <div class="hero-actions">
            <button class="button button-light" data-open-task="${day.tasks.find((task) => !state.completed[task.id])?.id || day.tasks[0].id}">开始今天的学习</button>
            <button class="button button-ghost" data-route="plan">查看六周计划</button>
          </div>
        </div>
        <div class="hero-side">
          <div class="stat-card">
            <span class="stat-icon">✓</span>
            <div><small>今日完成</small><strong>${done} / ${day.tasks.length}</strong></div>
          </div>
          <div class="stat-card">
            <span class="stat-icon">◷</span>
            <div><small>已完成专注</small><strong>${minutes} 分钟</strong></div>
          </div>
        </div>
      </div>

      <div class="content-grid">
        <section class="panel">
          <div class="panel-heading">
            <div>
              <h2>今日学习清单</h2>
              <p>第${day.id}个学习日 · ${day.dayName} · 有效学习160分钟</p>
            </div>
            <div class="hero-actions">
              <button class="button button-soft" data-day-shift="-1" ${previewDay === 0 ? "disabled" : ""}>上一日</button>
              <button class="button button-soft" data-day-shift="1" ${previewDay === schedule.length - 1 ? "disabled" : ""}>下一日</button>
            </div>
          </div>
          <div class="progress-track" aria-label="今日完成进度">
            <div class="progress-bar" style="width:${(done / day.tasks.length) * 100}%"></div>
          </div>
          <div class="task-list" style="margin-top:20px">${day.tasks.map(renderTask).join("")}</div>
        </section>

        <aside class="panel">
          <div class="panel-heading">
            <div><h2>七科进度</h2><p>完成任务后自动保存</p></div>
            <strong>${overall.percent}%</strong>
          </div>
          <div class="mini-subjects">${Object.keys(SUBJECTS).filter((key) => key !== "review").map(renderMiniSubject).join("")}</div>
          <div class="tip-card">
            <strong>平板学习提醒</strong>
            <p>每完成一个40分钟模块，起身活动5分钟。语文朗读、英语跟读和草稿演算尽量离开屏幕完成。</p>
          </div>
        </aside>
      </div>
    </section>`;
}

function renderTask(task) {
  const subject = SUBJECTS[task.subject];
  const completed = Boolean(state.completed[task.id]);
  return `
    <article class="task-item ${completed ? "completed" : ""}" style="--subject:${subject.color};--subject-soft:${subject.soft}">
      <button class="task-check" data-complete="${task.id}" aria-label="${completed ? "取消完成" : "标记完成"}">${completed ? "✓" : ""}</button>
      <div class="task-main">
        <strong>${task.topic}</strong>
        <small>${subject.focus}</small>
      </div>
      <div class="task-meta">
        <span class="subject-pill">${subject.name}</span>
        <span class="task-time">${task.minutes}分钟</span>
        <button class="task-open" data-open-task="${task.id}" aria-label="打开课程">›</button>
      </div>
    </article>`;
}

function renderMiniSubject(key) {
  const subject = SUBJECTS[key];
  const stats = getSubjectStats(key);
  return `
    <div class="mini-subject" style="--subject:${subject.color};--subject-soft:${subject.soft}">
      <span class="subject-dot">${subject.short}</span>
      <div><strong>${subject.name}</strong><small>${subject.focus}</small></div>
      <span>${stats.percent}%</span>
    </div>`;
}

function renderPlan() {
  const currentWeek = schedule[previewDay].week;
  return `
    <section class="page-section">
      <div class="section-heading">
        <div>
          <h1>六周学习计划</h1>
          <p>2026年7月6日至8月15日，每周学习5天，共30个学习日。</p>
        </div>
        <button class="button button-soft" data-jump-today>回到今日任务</button>
      </div>
      <div class="week-grid">
        ${WEEK_DATA.map((week, index) => {
          const days = schedule.slice(index * 5, index * 5 + 5);
          const tasks = days.flatMap((day) => day.tasks);
          const done = tasks.filter((task) => state.completed[task.id]).length;
          return `
            <article class="week-card ${currentWeek === index + 1 ? "current" : ""}">
              <div class="week-top">
                <span class="week-number">${index + 1}</span>
                <span class="week-status">${done} / ${tasks.length}项</span>
              </div>
              <h3>${week.title}</h3>
              <p>${week.description}</p>
              <ul class="week-goals">
                <li>数学：${week.math[0]}至${week.math[4]}</li>
                <li>英语：${week.english[0]}至${week.english[4]}</li>
                <li>语文：${week.chinese[0]}至${week.chinese[4]}</li>
                <li>新课：地理、生物、历史、道法各一次</li>
              </ul>
              <div class="progress-track" style="margin-top:18px"><div class="progress-bar" style="width:${(done / tasks.length) * 100}%"></div></div>
              <button class="button button-soft" style="margin-top:18px" data-preview-day="${index * 5}">查看本周第一天</button>
            </article>`;
        }).join("")}
      </div>
    </section>`;
}

function renderSubjects() {
  return `
    <section class="page-section">
      <div class="section-heading">
        <div>
          <h1>七科学习地图</h1>
          <p>课程结构已按提供的2024年审核通过教材目录整理，内容采用原创讲解和练习。</p>
        </div>
      </div>
      <div class="subject-grid">
        ${Object.keys(SUBJECTS).filter((key) => key !== "review").map((key) => {
          const subject = SUBJECTS[key];
          const stats = getSubjectStats(key);
          return `
            <article class="subject-card" style="--subject:${subject.color};--subject-soft:${subject.soft}" data-open-subject="${key}">
              <div class="subject-top">
                <span class="subject-icon">${subject.icon}</span>
                <strong>${stats.percent}%</strong>
              </div>
              <h3>${subject.name}</h3>
              <p>${subject.focus}。全册学习地图共${subject.outline.length}个主题节点。</p>
              <div class="progress-track"><div class="progress-bar" style="width:${stats.percent}%;background:${subject.color}"></div></div>
              <button class="button button-soft">打开学习地图</button>
            </article>`;
        }).join("")}
      </div>
    </section>`;
}

function renderReport() {
  const overall = getOverallStats();
  const streak = getStreak();
  const totalMistakes = Object.values(state.quizResults).filter((result) => result && result.score < result.total).length;
  return `
    <section class="page-section">
      <div class="section-heading">
        <div>
          <h1>家长学习报告</h1>
          <p>所有数据仅保存在当前平板浏览器中，不上传到网络。</p>
        </div>
      </div>
      <div class="report-grid">
        <article class="report-card">
          <h3>总任务完成率</h3>
          <p class="report-value">${overall.percent}% <small>${overall.done}/${overall.total}项</small></p>
        </article>
        <article class="report-card">
          <h3>累计有效学习</h3>
          <p class="report-value">${overall.minutes} <small>分钟</small></p>
        </article>
        <article class="report-card">
          <h3>连续完整学习</h3>
          <p class="report-value">${streak} <small>天</small></p>
        </article>
        <article class="report-card">
          <h3>需要回看的测验</h3>
          <p class="report-value">${totalMistakes} <small>课</small></p>
        </article>
        <article class="report-card report-wide">
          <h3>各科任务进度</h3>
          <div class="bar-chart">
            ${Object.keys(SUBJECTS).filter((key) => key !== "review").map((key) => {
              const subject = SUBJECTS[key];
              const stats = getSubjectStats(key);
              return `
                <div class="bar-row" style="--subject:${subject.color}">
                  <strong>${subject.name}</strong>
                  <div class="progress-track"><div class="bar-fill" style="width:${stats.percent}%"></div></div>
                  <span>${stats.percent}%</span>
                </div>`;
            }).join("")}
          </div>
        </article>
      </div>
    </section>`;
}

function getOverallStats() {
  const tasks = schedule.flatMap((day) => day.tasks);
  const doneTasks = tasks.filter((task) => state.completed[task.id]);
  return {
    total: tasks.length,
    done: doneTasks.length,
    percent: Math.round((doneTasks.length / tasks.length) * 100),
    minutes: doneTasks.reduce((sum, task) => sum + task.minutes, 0)
  };
}

function getSubjectStats(subjectKey) {
  const tasks = schedule.flatMap((day) => day.tasks).filter((task) => task.subject === subjectKey);
  const done = tasks.filter((task) => state.completed[task.id]).length;
  return { total: tasks.length, done, percent: tasks.length ? Math.round((done / tasks.length) * 100) : 0 };
}

function getStreak() {
  let streak = 0;
  for (const day of schedule) {
    if (day.tasks.every((task) => state.completed[task.id])) streak += 1;
    else break;
  }
  return streak;
}

function findTask(taskId) {
  for (const day of schedule) {
    const task = day.tasks.find((item) => item.id === taskId);
    if (task) return { task, day };
  }
  return null;
}

function openTask(taskId) {
  const found = findTask(taskId);
  if (!found) return;
  const { task, day } = found;
  const subject = SUBJECTS[task.subject];
  const lesson = SAMPLE_LESSONS[task.topic];
  lessonContent.innerHTML = `
    <div style="--subject:${subject.color};--subject-soft:${subject.soft}">
      <header class="lesson-head">
        <div><small>${subject.name} · 第${day.id}个学习日</small><h2>${task.topic}</h2></div>
        <button class="dialog-close" data-close-dialog aria-label="关闭">×</button>
      </header>
      <div class="lesson-body">
        ${lesson ? renderDetailedLesson(task, lesson) : renderGenericLesson(task)}
      </div>
      <footer class="lesson-footer">
        <button class="button button-soft" data-close-dialog>稍后继续</button>
        <button class="button ${state.completed[task.id] ? "button-success" : ""}" data-finish-lesson="${task.id}">${state.completed[task.id] ? "已完成本课" : "完成本课"}</button>
      </footer>
    </div>`;
  lessonDialog.showModal();
}

function renderDetailedLesson(task, lesson) {
  return `
    <section class="lesson-block">
      <h3>本课目标</h3>
      <ul>${lesson.goals.map((goal) => `<li>${goal}</li>`).join("")}</ul>
    </section>
    <section class="lesson-block">
      <h3>核心讲解</h3>
      <div class="quiz-list">
        ${lesson.points.map(([title, copy]) => `<div class="knowledge-card"><strong>${title}</strong><p>${copy}</p></div>`).join("")}
      </div>
    </section>
    ${lesson.speak ? `
      <section class="lesson-block">
        <h3>开口跟读</h3>
        <div class="hero-actions">${lesson.speak.map((text) => `<button class="button button-soft" data-speak="${text}">🔊 ${text}</button>`).join("")}</div>
      </section>` : ""}
    <section class="lesson-block">
      <h3>随堂检查</h3>
      <div class="quiz-list">
        ${lesson.quiz.map((item, index) => `
          <div class="quiz-item">
            <p>${index + 1}. ${item.q}</p>
            <div class="quiz-options">
              ${item.options.map((option, optionIndex) => `
                <label class="quiz-option">
                  <input type="radio" name="quiz-${task.id}-${index}" value="${optionIndex}" />
                  <span>${option}</span>
                </label>`).join("")}
            </div>
          </div>`).join("")}
      </div>
      <button class="button button-soft" style="margin-top:14px" data-check-quiz="${task.id}">提交检查</button>
    </section>
    <section class="lesson-block">
      <h3>离屏挑战</h3>
      <div class="knowledge-card"><p>${lesson.challenge}</p></div>
    </section>`;
}

function renderGenericLesson(task) {
  const steps = GENERIC_GUIDANCE[task.subject] || GENERIC_GUIDANCE.review;
  return `
    <section class="lesson-block">
      <h3>本课预习流程</h3>
      <div class="knowledge-card"><p>这一课先不追求全部记住。目标是看懂基本内容、发现不理解的地方，并完成一次主动表达。</p></div>
    </section>
    <section class="lesson-block">
      <h3>四步学习法</h3>
      <ol>${steps.map((step) => `<li>${step}</li>`).join("")}</ol>
    </section>
    <section class="lesson-block">
      <h3>完成标准</h3>
      <ul>
        <li>能够不看资料，说出本课两个核心词。</li>
        <li>能够提出一个自己还不理解的问题。</li>
        <li>完成纸笔练习或口头表达后，再标记本课完成。</li>
      </ul>
    </section>`;
}

function openSubject(subjectKey) {
  const subject = SUBJECTS[subjectKey];
  const stats = getSubjectStats(subjectKey);
  lessonContent.innerHTML = `
    <div style="--subject:${subject.color};--subject-soft:${subject.soft}">
      <header class="lesson-head">
        <div><small>七年级上册学习地图</small><h2>${subject.name}</h2></div>
        <button class="dialog-close" data-close-dialog aria-label="关闭">×</button>
      </header>
      <div class="lesson-body">
        <section class="lesson-block">
          <div class="knowledge-card"><strong>暑假学习重点</strong><p>${subject.focus}。当前计划完成${stats.done}/${stats.total}项任务。</p></div>
        </section>
        <section class="lesson-block">
          <h3>教材结构</h3>
          <ul class="outline-list">${subject.outline.map((item, index) => `<li><span>${item}</span><span>${index + 1}</span></li>`).join("")}</ul>
        </section>
      </div>
      <footer class="lesson-footer"><button class="button" data-close-dialog>知道了</button></footer>
    </div>`;
  lessonDialog.showModal();
}

function checkQuiz(taskId) {
  const found = findTask(taskId);
  if (!found) return;
  const lesson = SAMPLE_LESSONS[found.task.topic];
  if (!lesson) return;
  let score = 0;
  let answered = 0;
  lesson.quiz.forEach((item, index) => {
    const selected = lessonContent.querySelector(`input[name="quiz-${taskId}-${index}"]:checked`);
    if (selected) {
      answered += 1;
      if (Number(selected.value) === item.answer) score += 1;
    }
  });
  if (answered < lesson.quiz.length) {
    showToast("还有题目没有作答");
    return;
  }
  state.quizResults[taskId] = { score, total: lesson.quiz.length };
  saveState();
  showToast(score === lesson.quiz.length ? "全部答对，很棒" : `答对${score}/${lesson.quiz.length}题，建议回看核心讲解`);
}

function toggleTask(taskId, forceComplete = null) {
  const next = forceComplete === null ? !state.completed[taskId] : forceComplete;
  if (next) state.completed[taskId] = true;
  else delete state.completed[taskId];
  saveState();
  render();
  showToast(next ? "已记录本课完成" : "已取消完成标记");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 1800);
}

document.addEventListener("click", (event) => {
  const routeButton = event.target.closest("[data-route]");
  if (routeButton) {
    render(routeButton.dataset.route);
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const completeButton = event.target.closest("[data-complete]");
  if (completeButton) {
    toggleTask(completeButton.dataset.complete);
    return;
  }

  const openTaskButton = event.target.closest("[data-open-task]");
  if (openTaskButton) {
    openTask(openTaskButton.dataset.openTask);
    return;
  }

  const openSubjectButton = event.target.closest("[data-open-subject]");
  if (openSubjectButton) {
    openSubject(openSubjectButton.dataset.openSubject);
    return;
  }

  const previewButton = event.target.closest("[data-preview-day]");
  if (previewButton) {
    previewDay = Number(previewButton.dataset.previewDay);
    render("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const dayShiftButton = event.target.closest("[data-day-shift]");
  if (dayShiftButton) {
    previewDay = Math.max(0, Math.min(schedule.length - 1, previewDay + Number(dayShiftButton.dataset.dayShift)));
    render("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  if (event.target.closest("[data-jump-today]")) {
    previewDay = getProgramState().dayIndex;
    render("home");
    return;
  }

  if (event.target.closest("[data-close-dialog]")) {
    lessonDialog.close();
    return;
  }

  const finishButton = event.target.closest("[data-finish-lesson]");
  if (finishButton) {
    lessonDialog.close();
    toggleTask(finishButton.dataset.finishLesson, true);
    return;
  }

  const quizButton = event.target.closest("[data-check-quiz]");
  if (quizButton) {
    checkQuiz(quizButton.dataset.checkQuiz);
    return;
  }

  const speakButton = event.target.closest("[data-speak]");
  if (speakButton && "speechSynthesis" in window) {
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(speakButton.dataset.speak);
    utterance.lang = "en-US";
    utterance.rate = 0.82;
    speechSynthesis.speak(utterance);
  }
});

document.querySelector("#resetDemo").addEventListener("click", () => {
  if (!window.confirm("确定清空当前平板上保存的学习进度吗？")) return;
  state = { completed: {}, quizResults: {} };
  saveState();
  render();
  showToast("学习进度已清空");
});

lessonDialog.addEventListener("click", (event) => {
  if (event.target === lessonDialog) lessonDialog.close();
});

render();
