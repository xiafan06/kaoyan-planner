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
      title: '第一阶段：体系搭建与基础收尾',
      period: '2026.12 — 2027.03',
      current: true,
      milestones: [
        { id: 'm1-1', text: '数一：张宇26高数基础第18讲收尾 + 前18讲错题/公式复盘', done: false },
        { id: 'm1-2', text: '数一：张宇线性代数基础（行列式/矩阵/向量/方程组/特征值/二次型）', done: false },
        { id: 'm1-3', text: '数一：概率论与数理统计基础课 + 基础例题', done: false },
        { id: 'm1-4', text: '408：数据结构重搭知识框架 + 刷完课后选择题', done: false },
        { id: 'm1-5', text: '408：计组 & 操作系统体系化精学 + 刷完选择题', done: false },
        { id: 'm1-6', text: '英语一：核心词持续打卡 + 掌握语法与长难句分析', done: false }
      ]
    },
    {
      id: 'phase-2',
      title: '第二阶段：强化突破期',
      period: '2027.04 — 2027.06',
      current: false,
      milestones: [
        { id: 'm2-1', text: '数一：强化课程 + 刷完 1000题/880/660 核心题', done: false },
        { id: 'm2-2', text: '408：计网体系精学 + 四科二轮重难点串联', done: false },
        { id: 'm2-3', text: '408：专项练数据结构代码题与计组/OS综合计算大题', done: false },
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
    { title: '英语1883核心词：复习 + 新背 60 词', subject: 'english', minutes: 35, minMode: true, note: '碎片时间可完成，断什么别断单词' },
    { title: '数一：张宇基础课 1 节（线代/概率/高数复盘）', subject: 'math', minutes: 90, minMode: false, note: '边听课边整理核心结论' },
    { title: '数一：对应例题/基础题精练 + 错题订正', subject: 'math', minutes: 60, minMode: true, note: '保底日至少做 3—5 题保持手感' },
    { title: '408：当前章节画知识框架（思维导图）', subject: 'cs408', minutes: 70, minMode: false, note: '从“看过一遍”升级为“能说出脉络”' },
    { title: '408：对应章节选择题刷题 + 订正考点', subject: 'cs408', minutes: 50, minMode: false, note: '错题标回知识框架中' },
    { title: '英语一：语法 / 长难句精析 2 句', subject: 'english', minutes: 30, minMode: false, note: '主谓宾划分 + 翻译对照' },
    { title: '睡前复盘：勾选今日并确认明日弹性模式', subject: 'review', minutes: 10, minMode: true, note: '有安排冲突提前切到「保底 1-2h」' }
  ],
  tasksByDate: {
    '2026-12-25': [
      { id: 't-1225-1', title: '英语1883核心词：复习 + 新背 50 词', subject: 'english', minutes: 35, minMode: true, done: false, note: '先快速混脸熟，不死磕拼写' },
      { id: 't-1225-2', title: '数一：高数最后一章 剩余第1—5讲（共5讲）', subject: 'math', minutes: 130, minMode: false, done: false, note: '最后一章共9讲，今天先完成前5讲' },
      { id: 't-1225-3', title: '数一：今日5讲核心例题与笔记 4 道', subject: 'math', minutes: 45, minMode: true, done: false, note: '保底日至少过完1—2讲例题' },
      { id: 't-1225-4', title: '408：数据结构绪论 + 线性表画思维导图', subject: 'cs408', minutes: 70, minMode: false, done: false, note: '梳理时间复杂度、顺序表与链表对比' },
      { id: 't-1225-5', title: '408：线性表选择题 15 道 + 订正', subject: 'cs408', minutes: 45, minMode: false, done: false, note: '错题写明考的是哪个操作' },
      { id: 't-1225-6', title: '英语一：基础语法（简单句核心结构）复习', subject: 'english', minutes: 30, minMode: false, done: false, note: '为长难句拆分打底' },
      { id: 't-1225-7', title: '睡前复盘 & 确认明天是否去图书馆', subject: 'review', minutes: 10, minMode: true, done: false, note: '有冲突提前切「保底 1-2h」' }
    ],
    '2026-12-26': [
      { id: 't-1226-1', title: '英语1883核心词：复习 + 新背 50 词', subject: 'english', minutes: 35, minMode: true, done: false, note: '' },
      { id: 't-1226-2', title: '数一：高数最后一章 剩余第6—9讲（共4讲收尾）', subject: 'math', minutes: 120, minMode: false, done: false, note: '拿下最后4讲，完成高数基础课！' },
      { id: 't-1226-3', title: '数一：最后4讲配套例题与错题订正', subject: 'math', minutes: 50, minMode: true, done: false, note: '保底日至少过完核心例题' },
      { id: 't-1226-4', title: '408：栈与队列知识框架整理', subject: 'cs408', minutes: 65, minMode: false, done: false, note: '重点：栈的应用、循环队列判空判满' },
      { id: 't-1226-5', title: '408：栈与队列选择题 15 道 + 订正', subject: 'cs408', minutes: 45, minMode: false, done: false, note: '' },
      { id: 't-1226-6', title: '英语一：长难句 2 句（定语从句专题）', subject: 'english', minutes: 30, minMode: false, done: false, note: '' },
      { id: 't-1226-7', title: '睡前复盘：标记高数最后一章难点', subject: 'review', minutes: 10, minMode: true, done: false, note: '' }
    ],
    '2026-12-27': [
      { id: 't-1227-1', title: '英语1883核心词：复习 + 新背 50 词', subject: 'english', minutes: 35, minMode: true, done: false, note: '' },
      { id: 't-1227-2', title: '数一：高数最后一章9讲综合刷题巩固', subject: 'math', minutes: 85, minMode: false, done: false, note: '把两天听完的9讲通过做题消化' },
      { id: 't-1227-3', title: '数一：高数最后一章错题订正与方法总结', subject: 'math', minutes: 50, minMode: true, done: false, note: '' },
      { id: 't-1227-4', title: '408：串与 KMP 模式匹配核心梳理', subject: 'cs408', minutes: 70, minMode: false, done: false, note: '手动推一遍 next 数组' },
      { id: 't-1227-5', title: '408：串/数组选择题 12 道 + 订正', subject: 'cs408', minutes: 35, minMode: false, done: false, note: '' },
      { id: 't-1227-6', title: '英语一：长难句 2 句（状语从句）', subject: 'english', minutes: 30, minMode: false, done: false, note: '' },
      { id: 't-1227-7', title: '周复盘：统计本周完成率 & 顺延清零', subject: 'review', minutes: 15, minMode: true, done: false, note: '' }
    ],
    '2026-12-28': [
      { id: 't-1228-1', title: '英语1883核心词：复习 + 新背 60 词', subject: 'english', minutes: 35, minMode: true, done: false, note: '' },
      { id: 't-1228-2', title: '数一：高数基础1—9讲公式与薄弱点总复盘', subject: 'math', minutes: 90, minMode: true, done: false, note: '保底日至少过完公式清单' },
      { id: 't-1228-3', title: '数一：重做前9讲典型错题 8 道', subject: 'math', minutes: 60, minMode: false, done: false, note: '' },
      { id: 't-1228-4', title: '408：树与二叉树概念及性质框架梳理', subject: 'cs408', minutes: 70, minMode: false, done: false, note: '节点/边/高度关系公式必熟' },
      { id: 't-1228-5', title: '408：二叉树遍历与线索化选择题 15 道', subject: 'cs408', minutes: 45, minMode: false, done: false, note: '' },
      { id: 't-1228-6', title: '英语一：长难句 2 句（名词性从句）', subject: 'english', minutes: 30, minMode: false, done: false, note: '' },
      { id: 't-1228-7', title: '睡前复盘', subject: 'review', minutes: 10, minMode: true, done: false, note: '' }
    ],
    '2026-12-29': [
      { id: 't-1229-1', title: '英语1883核心词：复习 + 新背 60 词', subject: 'english', minutes: 35, minMode: true, done: false, note: '' },
      { id: 't-1229-2', title: '数一：高数基础10—18讲公式与薄弱点复盘', subject: 'math', minutes: 90, minMode: true, done: false, note: '多元微积分/重积分/级数重点标出' },
      { id: 't-1229-3', title: '数一：重做后9讲典型错题 8 道', subject: 'math', minutes: 60, minMode: false, done: false, note: '' },
      { id: 't-1229-4', title: '408：树/森林转换 + 哈夫曼树与并查集梳理', subject: 'cs408', minutes: 70, minMode: false, done: false, note: '整理常考画图与计算步骤' },
      { id: 't-1229-5', title: '408：树应用选择题 15 道 + 订正', subject: 'cs408', minutes: 45, minMode: false, done: false, note: '' },
      { id: 't-1229-6', title: '英语一：长难句 2 句综合拆分', subject: 'english', minutes: 30, minMode: false, done: false, note: '' },
      { id: 't-1229-7', title: '睡前复盘：准备好明天开启线性代数', subject: 'review', minutes: 10, minMode: true, done: false, note: '' }
    ],
    '2026-12-30': [
      { id: 't-1230-1', title: '英语1883核心词：复习 + 新背 60 词', subject: 'english', minutes: 35, minMode: true, done: false, note: '' },
      { id: 't-1230-2', title: '数一：张宇线代第1讲 行列式（基础课）', subject: 'math', minutes: 90, minMode: false, done: false, note: '正式启动线代！' },
      { id: 't-1230-3', title: '数一：行列式基础计算题 6 道 + 高数回顾 2 题', subject: 'math', minutes: 60, minMode: true, done: false, note: '每日带 2 道高数防遗忘' },
      { id: 't-1230-4', title: '408：图的基本概念与存储结构框架梳理', subject: 'cs408', minutes: 70, minMode: false, done: false, note: '邻接矩阵/邻接表/十字链表对比' },
      { id: 't-1230-5', title: '408：图的遍历（BFS/DFS）选择题 15 道', subject: 'cs408', minutes: 45, minMode: false, done: false, note: '' },
      { id: 't-1230-6', title: '英语一：长难句 2 句精析（非谓语动词）', subject: 'english', minutes: 30, minMode: false, done: false, note: '' },
      { id: 't-1230-7', title: '睡前复盘', subject: 'review', minutes: 10, minMode: true, done: false, note: '' }
    ],
    '2026-12-31': [
      { id: 't-1231-1', title: '英语1883核心词：复习 + 新背 60 词', subject: 'english', minutes: 35, minMode: true, done: false, note: '' },
      { id: 't-1231-2', title: '数一：线代第1讲收尾 + 第2讲矩阵引入', subject: 'math', minutes: 90, minMode: false, done: false, note: '' },
      { id: 't-1231-3', title: '数一：行列式错题 + 高数小练 2 题', subject: 'math', minutes: 55, minMode: true, done: false, note: '' },
      { id: 't-1231-4', title: '408：图的应用（最小生成树/最短路径）梳理', subject: 'cs408', minutes: 75, minMode: false, done: false, note: 'Prim/Kruskal/Dijkstra/Floyd 流程对比' },
      { id: 't-1231-5', title: '408：图应用选择题 15 道 + 订正', subject: 'cs408', minutes: 45, minMode: false, done: false, note: '' },
      { id: 't-1231-6', title: '英语一：本周已学长难句回顾 4 句', subject: 'english', minutes: 30, minMode: false, done: false, note: '' },
      { id: 't-1231-7', title: '跨年小结：回顾2026起步进展，定2027年1月目标', subject: 'review', minutes: 15, minMode: true, done: false, note: '' }
    ],
    '2027-01-01': [
      { id: 't-0101-1', title: '英语1883核心词：复习 80 词（元旦保底）', subject: 'english', minutes: 35, minMode: true, done: false, note: '节日安排多可切「保底 1-2h」' },
      { id: 't-0101-2', title: '数一：矩阵基础运算与逆矩阵概念', subject: 'math', minutes: 80, minMode: false, done: false, note: '' },
      { id: 't-0101-3', title: '数一：矩阵例题 5 道 + 高数回顾 2 题', subject: 'math', minutes: 50, minMode: true, done: false, note: '' },
      { id: 't-0101-4', title: '408：拓扑排序 & 关键路径框架梳理', subject: 'cs408', minutes: 60, minMode: false, done: false, note: '关键路径手工算一遍' },
      { id: 't-0101-5', title: '睡前复盘：元旦弹性休息调整状态', subject: 'review', minutes: 10, minMode: true, done: false, note: '' }
    ],
    '2027-01-02': [
      { id: 't-0102-1', title: '英语1883核心词：复习 + 新背 60 词', subject: 'english', minutes: 35, minMode: true, done: false, note: '' },
      { id: 't-0102-2', title: '数一：张宇线代第2讲 矩阵初等变换与秩', subject: 'math', minutes: 90, minMode: false, done: false, note: '线代核心枢纽章节' },
      { id: 't-0102-3', title: '数一：矩阵秩相关例题 6 道 + 高数回顾 2 题', subject: 'math', minutes: 60, minMode: true, done: false, note: '' },
      { id: 't-0102-4', title: '408：查找（顺序/折半/分块/BST/AVL）框架梳理', subject: 'cs408', minutes: 75, minMode: false, done: false, note: 'ASL计算与AVL旋转重点总结' },
      { id: 't-0102-5', title: '408：查找选择题 15 道 + 订正', subject: 'cs408', minutes: 45, minMode: false, done: false, note: '' },
      { id: 't-0102-6', title: '英语一：长难句 2 句精析', subject: 'english', minutes: 30, minMode: false, done: false, note: '' },
      { id: 't-0102-7', title: '睡前复盘', subject: 'review', minutes: 10, minMode: true, done: false, note: '' }
    ],
    '2027-01-03': [
      { id: 't-0103-1', title: '英语1883核心词：复习 + 新背 60 词', subject: 'english', minutes: 35, minMode: true, done: false, note: '' },
      { id: 't-0103-2', title: '数一：矩阵专题巩固与错题订正', subject: 'math', minutes: 80, minMode: true, done: false, note: '' },
      { id: 't-0103-3', title: '数一：高数薄弱章节回头练 5 题', subject: 'math', minutes: 60, minMode: false, done: false, note: '' },
      { id: 't-0103-4', title: '408：B树 / B+树 & 散列表框架整理', subject: 'cs408', minutes: 75, minMode: false, done: false, note: '对比插入删除与冲突处理' },
      { id: 't-0103-5', title: '408：散列表/B树选择题 15 道', subject: 'cs408', minutes: 45, minMode: false, done: false, note: '' },
      { id: 't-0103-6', title: '英语一：长难句 2 句精析', subject: 'english', minutes: 30, minMode: false, note: '' },
      { id: 't-0103-7', title: '周复盘：清理未完任务 & 下周节奏微调', subject: 'review', minutes: 15, minMode: true, done: false, note: '' }
    ],
    '2027-01-04': [
      { id: 't-0104-1', title: '英语1883核心词：复习 + 新背 60 词', subject: 'english', minutes: 35, minMode: true, done: false, note: '' },
      { id: 't-0104-2', title: '数一：张宇线代第3讲 向量组线性相关性', subject: 'math', minutes: 90, minMode: false, done: false, note: '' },
      { id: 't-0104-3', title: '数一：向量组例题 5 道 + 高数回顾 2 题', subject: 'math', minutes: 60, minMode: true, done: false, note: '' },
      { id: 't-0104-4', title: '408：排序算法总表整理（插/选/交/归/基）', subject: 'cs408', minutes: 80, minMode: false, note: '背熟时间/空间复杂度与稳定性表格' },
      { id: 't-0104-5', title: '408：排序选择题 15 道 + 订正', subject: 'cs408', minutes: 45, minMode: false, done: false, note: '' },
      { id: 't-0104-6', title: '英语一：长难句 2 句精析', subject: 'english', minutes: 30, minMode: false, done: false, note: '' },
      { id: 't-0104-7', title: '睡前复盘', subject: 'review', minutes: 10, minMode: true, done: false, note: '' }
    ],
    '2027-01-05': [
      { id: 't-0105-1', title: '英语1883核心词：复习 + 新背 60 词', subject: 'english', minutes: 35, minMode: true, done: false, note: '' },
      { id: 't-0105-2', title: '数一：线代第3讲收尾（极大无关组与秩）', subject: 'math', minutes: 90, minMode: false, done: false, note: '' },
      { id: 't-0105-3', title: '数一：向量组错题复盘 + 高数回顾 2 题', subject: 'math', minutes: 55, minMode: true, done: false, note: '' },
      { id: 't-0105-4', title: '408：数据结构整本书知识框架总串联', subject: 'cs408', minutes: 85, minMode: false, done: false, note: '把零散知识点串成一张大图' },
      { id: 't-0105-5', title: '408：数据结构高频错题二刷', subject: 'cs408', minutes: 45, minMode: false, done: false, note: '' },
      { id: 't-0105-6', title: '英语一：长难句 2 句精析', subject: 'english', minutes: 30, minMode: false, done: false, note: '' },
      { id: 't-0105-7', title: '睡前复盘：明天起衔接计组体系精学', subject: 'review', minutes: 10, minMode: true, done: false, note: '' }
    ],
    '2027-01-06': [
      { id: 't-0106-1', title: '英语1883核心词：复习 + 新背 60 词', subject: 'english', minutes: 35, minMode: true, done: false, note: '' },
      { id: 't-0106-2', title: '数一：张宇线代第4讲 线性方程组基础课', subject: 'math', minutes: 90, minMode: false, done: false, note: '' },
      { id: 't-0106-3', title: '数一：齐次/非齐次方程组例题 5 道', subject: 'math', minutes: 55, minMode: true, done: false, note: '' },
      { id: 't-0106-4', title: '408：计算机组成原理第1章（系统概述/性能指标）框架', subject: 'cs408', minutes: 70, minMode: false, done: false, note: 'CPI/MIPS/主频公式梳理' },
      { id: 't-0106-5', title: '408：计组第1章选择题 15 道 + 订正', subject: 'cs408', minutes: 45, minMode: false, done: false, note: '' },
      { id: 't-0106-6', title: '英语一：长难句 2 句精析', subject: 'english', minutes: 30, minMode: false, done: false, note: '' },
      { id: 't-0106-7', title: '睡前复盘', subject: 'review', minutes: 10, minMode: true, done: false, note: '' }
    ],
    '2027-01-07': [
      { id: 't-0107-1', title: '英语1883核心词：复习 + 新背 60 词', subject: 'english', minutes: 35, minMode: true, done: false, note: '' },
      { id: 't-0107-2', title: '数一：线性方程组公共解/同解专题练习', subject: 'math', minutes: 90, minMode: false, done: false, note: '' },
      { id: 't-0107-3', title: '数一：近两周线代错题小汇总 + 高数回顾 2 题', subject: 'math', minutes: 55, minMode: true, done: false, note: '' },
      { id: 't-0107-4', title: '408：计组第2章 数据的表示与运算（原/反/补/移码）', subject: 'cs408', minutes: 75, minMode: false, done: false, note: '补码加减与溢出判断必须练熟' },
      { id: 't-0107-5', title: '408：计组第2章选择题 15 道 + 订正', subject: 'cs408', minutes: 45, minMode: false, done: false, note: '' },
      { id: 't-0107-6', title: '英语一：两周长难句复习 + 评估是否开始刷早期阅读', subject: 'english', minutes: 35, minMode: false, done: false, note: '' },
      { id: 't-0107-7', title: '双周复盘：把进度反馈给我，更新下一批14天计划', subject: 'review', minutes: 15, minMode: true, done: false, note: '' }
    ]
  }
};
