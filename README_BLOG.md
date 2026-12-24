# PEAKPARK / BLOG MODULE

博客板块已加入站点。下面是日常添加和更新文章的方法。

## 文件结构

```
menatbirth.github.io/
├── index.html              # 主页（已加 BLOG 导航项）
├── page_blog.html          # 博客列表页（新增）
├── blog.js                 # 列表渲染脚本（新增）
├── posts.js                # 文章索引数据 ← 你主要编辑这个
├── style.css               # 全局样式（已扩展博客样式）
├── theme.js                # 主题切换（未改动）
├── script.js               # 主页交互（未改动）
├── page_ticket.html        # 票据页（未改动）
├── page_photo.html         # 照片页（未改动）
├── page_car.html           # 汽车页（未改动）
├── page_music.html         # 音乐页（未改动）
└── posts/                  # 文章目录（新增）
    ├── _template.html      # 文章模板（复制即用）
    ├── hello-peak.html     # 示例文章
    └── images/             # 文章图片
        └── hello-peak-cover.svg
```

## 新增一篇文章（三步）

### 1. 复制模板

把 `posts/_template.html` 复制一份，命名为你的文章名：

```
posts/my-new-post.html
```

### 2. 编辑文章内容

打开新文件，修改这几处：

- `<title>文章标题 / Peakpark</title>` —— 浏览器标签标题
- `<p class="post-detail-date">2026.08.06</p>` —— 发布日期
- `<h1 class="post-detail-title">文章标题</h1>` —— 文章大标题
- `<span class="post-tag">标签</span>` —— 标签（可多个）
- `<div class="post-body"> ... </div>` —— 正文区域

正文支持的内容：

| 元素 | 写法 | 用途 |
|------|------|------|
| 段落 | `<p>文字</p>` | 普通段落 |
| 小标题 | `<h2>标题</h2>` | 二级标题 |
| 小标题 | `<h3>标题</h3>` | 三级标题 |
| 图片 | `<figure class="post-figure"><img src="..." alt="..."/><figcaption>说明</figcaption></figure>` | 带说明的图片 |
| 引用 | `<blockquote>文字</blockquote>` | 引用块 |
| 列表 | `<ul><li>项</li></ul>` | 无序列表 |
| 有序列表 | `<ol><li>项</li></ol>` | 有序列表 |
| 行内代码 | `<code>代码</code>` | 行内代码 |
| 代码块 | `<pre><code>代码</code></pre>` | 代码块 |
| 链接 | `<a href="网址">文字</a>` | 超链接 |

图片放到 `posts/images/` 目录，用绝对路径引用：

```html
<img src="/posts/images/my-photo.jpg" alt="描述" />
```

### 3. 在索引里登记

打开 `posts.js`，在 `POSTS` 数组**顶部**加一条记录（最新的放最上面）：

```javascript
window.PEAKPARK_POSTS = [
  {
    id: "my-new-post",                    // 唯一ID，英文短横线
    title: "MY NEW POST",                 // 标题
    date: "2026.08.10",                   // 日期 YYYY.MM.DD
    summary: "这是一篇文章的摘要。",       // 一句话摘要
    cover: "/posts/images/my-cover.jpg",  // 封面图（可选，留空 "" 则无封面）
    file: "/posts/my-new-post.html",      // 文章文件路径
    tags: ["标签1", "标签2"]              // 标签（可选）
  },
  // ... 其他文章
];
```

保存后提交到 GitHub，博客列表页会自动显示新文章。

## 更新文章

直接编辑对应的 `posts/xxx.html` 文件即可，无需改动 `posts.js`。

如果要修改文章的标题、日期、摘要、封面、标签（列表页显示的信息），
去 `posts.js` 里改对应那条记录。

## 删除文章

1. 删除 `posts/` 下对应的 HTML 文件
2. 在 `posts.js` 里删掉对应那条记录
3. 可选：删除 `posts/images/` 下不再使用的图片

## 风格说明

- 博客页面沿用站点终端美学：等宽字体、扫描线、极简排版
- 自动跟随 DARK / LIGHT 主题
- 列表页卡片 hover 时有左移效果
- 文章正文行高加大，方便长文阅读
- 移动端自适应：封面图在小屏上变为顶部横图

## 版本号

新增/修改博客相关文件时，建议把引用里的 `?v=6` 递增为 `?v=7` 等，
以强制浏览器刷新缓存。当前版本：v6。
