window.SUBJECT_META = {
  math: { label: '数学一', badgeClass: 'badge-math', color: '#2563eb' },
  cs408: { label: '408', badgeClass: 'badge-cs408', color: '#4f46e5' },
  english: { label: '英语一', badgeClass: 'badge-english', color: '#16a34a' },
  politics: { label: '政治', badgeClass: 'badge-politics', color: '#dc2626' },
  review: { label: '复盘', badgeClass: 'badge-review', color: '#d97706' }
};

window.DEFAULT_DATA = {
  examDate: '2027-12-25',
  theme: 'light',
  modeByDate: {},
  roadmap: [
    {
      id: 'phase-1',
      title: '第一阶段：补全基础期',
      period: '2026.12 — 2027.03',
      current: true,
      milestones: [
        { id: 'm1-1', text: '数一：高等数学收尾并整理薄弱章节错题', done: false },
        { id: 'm1-2', text: '数一：学完线性代数基础课 + 配套基础题', done: false },
        { id: 'm1-3', text: '数一：学完概率论与数理统计基础课 + 基础题', done: false },
        { id: 'm1-4', text: '408：数据结构精学 + 刷完选择题', done: false },
        { id: 'm1-5', text: '408：计组 & 操作系统精学 + 刷完选择题', done: false },
        { id: 'm1-6', text: '英语一：核心词过完第一轮 + 掌握基础长难句', done: false }
      ]
    },
    {
      id: 'phase-2',
      title: '第二阶段：强化突破期',
      period: '2027.04 — 2027.06',
      current: false,
      milestones: [
        { id: 'm2-1', text: '数一：强化课程 + 刷完 660/880/1800 核心题', done: false },
        { id: 'm2-2', text: '408：计算机网络精学 + 四科二轮重难点突破', done: false },
        { id: 'm2-3', text: '408：开始专项练数据结构代码题与计组/OS大题', done: false },
        { id: 'm2-4', text: '英语一：精读近 15 年阅读真题（逐篇拆解生词与长难句）', done: false }
      ]
    },
    {
      id: 'phase-3',
      title: '第三阶段：真题攻坚期',
      period: '2027.07 — 2027.09',
      current: false,
      milestones: [
        { id: 'm3-1', text: '数一：成套刷近 15 年真题 + 二刷高频错题', done: false },
        { id: 'm3-2', text: '408：成套刷历年真题 + 整理综合应用题套路', done: false },
        { id: 'm3-3', text: '英语一：二刷阅读 + 启动完型、新题型、翻译', done: false },
        { id: 'm3-4', text: '政治：7—8月启动，刷强化课并做完肖1000题', done: false }
      ]
    },
    {
      id: 'phase-4',
      title: '第四阶段：冲刺模考期',
      period: '2027.10 — 2027.12',
      current: false,
      milestones: [
        { id: 'm4-1', text: '数一 & 408：按考试时间全真模拟卷训练', done: false },
        { id: 'm4-2', text: '英语一：定型大小作文模板并限时演练', done: false },
        { id: 'm4-3', text: '政治：刷肖八选择题，集中背诵肖四分析题', done: false },
        { id: 'm4-4', text: '考前回归错题本、调整作息稳住心态', done: false }
      ]
    }
  ],
  dailyTemplate: [
    { title: '英语核心词背诵 + 复习 60 词', subject: 'english', minutes: 35, minMode: true, note: '手机端碎片时间就能完成，断什么别断单词' },
    { title: '数学一：高数收尾 / 线代新课 1 节', subject: 'math', minutes: 90, minMode: false, note: '看课 + 记核心结论' },
    { title: '数学一：课后例题与错题复盘 8 题', subject: 'math', minutes: 60, minMode: true, note: '保底日至少做 3—5 题保持手感' },
    { title: '408：当前科目精学 1 小节', subject: 'cs408', minutes: 75, minMode: false, note: '按 数据结构→计组→OS→计网 推进' },
    { title: '408：配套选择题刷题与订正', subject: 'cs408', minutes: 45, minMode: false, note: '错题标出对应知识点' },
    { title: '英语一：长难句精析 2 句', subject: 'english', minutes: 30, minMode: false, note: '主谓宾划分 + 翻译对照' },
    { title: '睡前复盘 & 明日弹性安排', subject: 'review', minutes: 10, minMode: true, note: '勾选已完成，未完成可一键顺延' }
  ],
  tasksByDate: {
    '2026-12-25': [
      { id: 't-1225-1', title: '英语核心词启动：新背 50 词', subject: 'english', minutes: 35, minMode: true, done: false, note: '先建立每日打卡惯性' },
      { id: 't-1225-2', title: '数一：梳理高数剩余未完章节清单', subject: 'math', minutes: 45, minMode: true, done: false, note: '明确收尾需要几天' },
      { id: 't-1225-3', title: '数一：高数收尾推进 + 配套基础题', subject: 'math', minutes: 90, minMode: false, done: false, note: '理想日专注完成' },
      { id: 't-1225-4', title: '408：数据结构第1—2章精学（绪论/线性表）', subject: 'cs408', minutes: 90, minMode: false, done: false, note: '重点关注时间复杂度与顺序表/链表' },
      { id: 't-1225-5', title: '408：线性表选择题 15 道 + 订正', subject: 'cs408', minutes: 40, minMode: false, done: false, note: '刷题比纯看书更抓重点' },
      { id: 't-1225-6', title: '英语一：长难句 2 句拆分练习', subject: 'english', minutes: 30, minMode: false, done: false, note: '不用追求数量，吃透结构' },
      { id: 't-1225-7', title: '睡前复盘 & 确认明天是否有行程冲突', subject: 'review', minutes: 10, minMode: true, done: false, note: '有冲突提前切到「保底 1-2h」模式' }
    ],
    '2026-12-26': [
      { id: 't-1226-1', title: '英语核心词复习 + 新背 50 词', subject: 'english', minutes: 40, minMode: true, done: false, note: '先复习昨日生词再背新词' },
      { id: 't-1226-2', title: '数一：高数薄弱题回顾 + 收尾推进', subject: 'math', minutes: 90, minMode: true, done: false, note: '保底日做 5 道核心题即可' },
      { id: 't-1226-3', title: '数一：预习线性代数第一章（行列式）', subject: 'math', minutes: 60, minMode: false, done: false, note: '衔接下一阶段' },
      { id: 't-1226-4', title: '408：数据结构栈与队列精学 + 选择题', subject: 'cs408', minutes: 90, minMode: false, done: false, note: '重点掌握栈的应用与循环队列' },
      { id: 't-1226-5', title: '英语一：长难句 2 句精析', subject: 'english', minutes: 30, minMode: false, done: false, note: '' },
      { id: 't-1226-6', title: '睡前复盘：标记本周未完项', subject: 'review', minutes: 10, minMode: true, done: false, note: '' }
    ]
  }
};
