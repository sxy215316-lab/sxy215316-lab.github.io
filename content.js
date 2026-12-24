/* =========================================================
   页面内容配置：改这个文件就能更新网站，不用动 index.html

   · signatures —— 动态签名，可以一直加，页面会逐条轮播
   · works      —— 作品卡片，可增删；img 填图片路径就显示图片
   · stats      —— 关于区的数字
   · stack      —— 技术栈标签
   · marquee    —— 导航下面那条跑马灯文字
   · links      —— 社交链接，可以一直加，留空就不显示
   ========================================================= */
window.SITE = {
  name: 'zy',
  logo: 'ZY',
  title: 'ZY · 个人作品集',
  email: 'hello@example.com',
  location: '中国',
  availability: '独立创作人',

  // 首屏自我介绍，{name} 会自动替换成上面的 name
  intro: '我是 {name}，独立创作人。设计、影像、文字与网页，都是我的武器。不解释，不追随，只用结果说话。',

  // 动态签名：加一条就会多一轮打字机效果
  signatures: [
    '要么不做，要么做到极致。',
    '我不追潮流，我就是潮流。',
    '不解释，结果会替我说话。',
    '作品是我的底气，也是我的锋芒。'
  ],

  // 作品卡片：img 留空就显示编号；填 'images/work1.jpg' 就显示图片
  works: [
    { no: '01', title: '视觉设计', desc: '用构图和色彩说话。每一次亮相，都要被记住。', tags: '品牌 · 海报 · 视觉', img: '' },
    { no: '02', title: '影像创作', desc: '用镜头截取时间，把普通瞬间拍成作品。', tags: '短片 · 摄影 · 剪辑', img: '' },
    { no: '03', title: '文字作品', desc: '字要克制，立意要狠。写不普通的故事。', tags: '故事 · 散文 · 文案', img: '' },
    { no: '04', title: '网页互动', desc: '让页面有呼吸、有情绪、有手感。', tags: 'HTML · 交互 · 动效', img: '' }
  ],

  // 数据（示例数字，改成你的）
  stats: [
    { value: 12, suffix: '+', label: '作品' },
    { value: 30, suffix: '+', label: '合作' },
    { value: 5, suffix: '+', label: '年' }
  ],

  // 技术栈标签
  stack: ['HTML5', 'CSS3', 'JAVASCRIPT', 'CANVAS 2D', 'RESPONSIVE', 'GIT', 'GITHUB PAGES'],

  // 跑马灯文字
  marquee: ['ZY', 'DESIGN', 'FILM', 'WRITING', 'CODE', 'MOTION'],

  // 社交链接：取消注释并填地址即可
  links: [
    // { label: '微博', url: 'https://weibo.com/xxx' },
    // { label: '小红书', url: 'https://www.xiaohongshu.com/user/profile/xxx' },
    // { label: 'Bilibili', url: 'https://space.bilibili.com/xxx' },
    // { label: 'GitHub', url: 'https://github.com/xxx' }
  ]
};
