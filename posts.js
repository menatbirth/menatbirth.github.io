/**
 * PEAKPARK / BLOG ARCHIVE INDEX
 * ----------------------------------------------------------------------------
 * 这里是博客文章的索引。新增或更新文章只需：
 *
 *   1. 复制 posts/_template.html 为 posts/你的文章名.html
 *   2. 在文件里写好标题、正文、图片
 *   3. 在下面 POSTS 数组顶部加一条记录
 *
 * 字段说明：
 *   id      —— 文章唯一标识，用于 URL（如 ?p=last-camera），英文短横线即可
 *   title   —— 文章标题（会显示在列表和详情页）
 *   date    —— 发布日期，格式 YYYY.MM.DD
 *   summary —— 一句话摘要，显示在列表卡片上
 *   cover   —— 封面图路径（可选，留空字符串 "" 则不显示封面）
 *   file    —— 文章 HTML 文件路径（相对网站根目录，如 /posts/last-camera.html）
 *   sections —— 栏目 ID 数组，可跨栏目。en 为英文标题和摘要。related 为关联文章 ID 数组。
 *   tags    —— 标签数组（可选，如 ["记录", "城市"]）
 *   updated —— 内容修改日期（可选，格式 YYYY.MM.DD）。改了某篇文章的
 *              正文/图片后，更新这个字段，读者端会自动拉到新版
 * ----------------------------------------------------------------------------
 */
window.PEAKPARK_POSTS = [
  {
    id: "lcd-1602",
    sections: ["lab"],
    en: {"title": "A six-year DIY project", "summary": "Rebuilding my 1602 LCD demo box six years later."},
    title: "横跨 6 年的 DIY 项目",
    date: "2026.12.02",
    summary: "给六年前的 1602 演示盒做一次史诗级 2.0 升级。",
    cover: "/posts/images/lcd-1602/lcd-01.jpg",
    file: "/posts/lcd-1602.html",
    tags: ["DIY", "硬件"]
  },
  {
    id: "titan-v",
    sections: ["lab"],
    en: {"title": "A $2,999 GPU for 1,500 yuan", "summary": "Putting an old flagship, the Titan V, back to work."},
    title: "2999美元的显卡，1500元下车",
    date: "2026.10.01",
    summary: "十年前的老卡皇TITAN V，如今千元就能请进机箱。",
    cover: "/posts/images/titan-v/gpu-02.jpg",
    file: "/posts/titan-v.html",
    tags: ["硬件", "数码"]
  },
  {
    id: "last-camera",
    sections: ["photo"],
    en: {"title": "This might be my last camera", "summary": "From the D5300 to the Nikon Df, one camera at a time."},
    title: "这可能是我最后一台相机了",
    date: "2026.04.18",
    summary: "从D5300到尼康Df，一个器材党的换机编年史。",
    cover: "/posts/images/camera-last/cam-29.jpg",
    file: "/posts/last-camera.html",
    tags: ["摄影", "器材"]
  },
  {
    id: "z4-e86",
    sections: ["car"],
    en: {"title": "A year with a rare BMW Z4", "summary": "Looking back at 2025 with a 17-year-old E86."},
    title: "买了全球只有一万多台的跑车",
    date: "2026.01.31",
    summary: "一台17岁的宝马Z4 E86，和它陪我度过的2025。",
    cover: "/posts/images/z4-e86/car-01.jpg",
    file: "/posts/z4-e86.html",
    tags: ["汽车", "记录"]
  },
  {
    id: "kl-39h",
    sections: ["travel", "music", "ticket"],
    en: {"title": "39 hours in Kuala Lumpur", "summary": "A whirlwind trip to Malaysia for Green Day."},
    title: "吉隆坡39小时",
    date: "2025.03.12",
    summary: "为GreenDay飞了趟吉隆坡，39小时极速南洋纪行。",
    cover: "/posts/images/kl-39h/kl-20.jpg",
    file: "/posts/kl-39h.html",
    tags: ["旅行", "马来西亚"]
  },
  {
    id: "beijing-2025",
    sections: ["travel"],
    en: {"title": "Off to Beijing", "summary": "A long diary of the city that topped my sightseeing list."},
    title: "北京我来啦",
    date: "2025.02.03",
    summary: "清单里北京景点断崖式领先，于是有了这篇超长流水账。",
    cover: "/posts/images/beijing-2025/bj-78.jpg",
    file: "/posts/beijing-2025.html",
    tags: ["旅行", "北京"]
  }

  // 新增文章在这里上方添加，最新的放最上面
  // 例如：
  // ,{
  //   id: "city-walk-shanghai",
  //   title: "SHANGHAI CITY WALK",
  //   date: "2026.08.01",
  //   summary: "夏末的上海街道，胶片与光。",
  //   cover: "/posts/images/shanghai-walk.jpg",
  //   file: "/posts/city-walk-shanghai.html",
  //   tags: ["摄影", "上海"]
  // }
];
