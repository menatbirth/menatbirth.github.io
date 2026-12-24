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
 *   id      —— 文章唯一标识，用于 URL（如 ?p=hello-peak），英文短横线即可
 *   title   —— 文章标题（会显示在列表和详情页）
 *   date    —— 发布日期，格式 YYYY.MM.DD
 *   summary —— 一句话摘要，显示在列表卡片上
 *   cover   —— 封面图路径（可选，留空字符串 "" 则不显示封面）
 *   file    —— 文章 HTML 文件路径（相对网站根目录，如 /posts/hello-peak.html）
 *   tags    —— 标签数组（可选，如 ["记录", "城市"]）
 * ----------------------------------------------------------------------------
 */
window.PEAKPARK_POSTS = [
  {
    id: "hello-peak",
    title: "HELLO, PEAK",
    date: "2026.08.06",
    summary: "站点博客上线。记录、观察、留存。",
    cover: "/posts/images/hello-peak-cover.svg",
    file: "/posts/hello-peak.html",
    tags: ["公告", "站点"]
  },
  {
    id: "last-camera",
    title: "这可能是我最后一台相机了",
    date: "2026.04.18",
    summary: "从D5300到尼康Df，一个器材党的换机编年史。（搬运自公众号「Disenchant」）",
    cover: "/posts/images/camera-last/cam-29.jpg",
    file: "/posts/last-camera.html",
    tags: ["摄影", "器材", "转载"]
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
