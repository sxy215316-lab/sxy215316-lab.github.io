/* =========================================================
   页面内容配置：改这个文件就能更新网站，不用动 index.html

   · signatures —— 动态签名，可以一直加，页面会逐条轮播
   · works      —— 作品卡片，可增删；img 填图片路径就显示图片
   · stats      —— 关于区的数字
   · marquee    —— 导航下面那条跑马灯文字
   · links      —— 社交链接，可以一直加，留空就不显示
   ========================================================= */
window.SITE = {
  name: '你的名字',
  logo: '创作中心',
  email: 'hello@example.com',
  location: '中国',
  availability: '开放合作',

  // 首屏自我介绍，{name} 会自动替换成上面的 name
  intro: '你好，我是 {name}。这里汇集我的设计、影像、文字与网页作品，一个用来展示创作、也用来连接灵感的地方。',

  // 动态签名：加一条就会多一轮打字机效果
  signatures: [
    '把想法，做成作品。',
    '用好奇，抵达更远的地方。',
    '持续创作，持续生长。'
  ],

  // 作品卡片：img 留空就显示编号；填 'images/work1.jpg' 就显示图片
  works: [
    { no: '01', title: '视觉设计', desc: '品牌识别、海报与视觉系统，让抽象的概念落到看得见的东西上。', tags: '品牌 · 海报 · 版式', img: '' },
    { no: '02', title: '影像创作', desc: '短片、摄影与剪辑，把光、时间和情绪留在画面里。', tags: '短片 · 摄影 · 剪辑', img: '' },
    { no: '03', title: '文字作品', desc: '故事、散文与文案，给说不清的感受找一个出口。', tags: '故事 · 散文 · 文案', img: '' },
    { no: '04', title: '网页互动', desc: '用 HTML 与动效做有手感的页面，把想法直接放进浏览器。', tags: 'HTML · CSS · 动效', img: '' }
  ],

  // 数据（示例数字，改成你的）
  stats: [
    { value: 12, suffix: '+', label: '作品' },
    { value: 30, suffix: '+', label: '合作' },
    { value: 5, suffix: '+', label: '年' }
  ],

  // 跑马灯文字
  marquee: ['DESIGN', 'FILM', 'WRITING', 'CODE', 'AI ART', 'MOTION'],

  // 社交链接：取消注释并填地址即可
  links: [
    // { label: '微博', url: 'https://weibo.com/xxx' },
    // { label: '小红书', url: 'https://www.xiaohongshu.com/user/profile/xxx' },
    // { label: 'Bilibili', url: 'https://space.bilibili.com/xxx' },
    // { label: 'GitHub', url: 'https://github.com/xxx' }
  ]
};
