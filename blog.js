/**
 * PEAKPARK / BLOG LIST RENDERER
 * 动态加载 posts.js（带时间戳参数，绕过浏览器/CDN 缓存），
 * 渲染文章列表。支持通过 URL 参数 ?p=文章id 直接打开文章。
 *
 * 文章更新可见性机制：
 *   - posts.js 每次页面打开都重新拉取，新文章立刻上架
 *   - 文章链接自动附加 ?v=版本（updated 或 date），修改文章时
 *     在 posts.js 对应条目加/改 updated 字段即可让读者看到新版
 */
(function () {
  "use strict";

  var script = document.createElement("script");
  script.src = "/posts.js?t=" + Date.now();
  script.onload = renderList;
  script.onerror = renderList;
  document.head.appendChild(script);

  function sortedPosts() {
    return (window.PEAKPARK_POSTS || []).slice().sort(function (a, b) {
      return b.date < a.date ? -1 : b.date > a.date ? 1 : 0;
    });
  }

  function escapeHTML(text) {
    return String(text).replace(/[&<>"']/g, function (ch) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      }[ch];
    });
  }

  // 文章版本号：updated 优先，否则用发布日期；点号去掉作 URL 参数
  function versionOf(post) {
    return String(post.updated || post.date || "").replace(/\./g, "");
  }

  function renderList() {
    var list = document.querySelector(".post-list");
    var empty = document.querySelector(".post-empty");
    var count = document.querySelector(".blog-count");
    var skeleton = document.querySelector(".post-card--skeleton");
    var POSTS = sortedPosts();

    if (skeleton) skeleton.remove();

    if (!POSTS.length) {
      if (empty) empty.hidden = false;
      if (count) count.textContent = "0 RECORDS";
      return;
    }

    if (count) {
      count.textContent =
        POSTS.length + " RECORD" + (POSTS.length > 1 ? "S" : "");
    }

    var html = POSTS.map(function (post) {
      var v = versionOf(post);
      var file = escapeHTML(post.file) + "?v=" + escapeHTML(v);

      var cover = post.cover && post.cover.trim()
        ? '<img class="post-cover" src="' +
          escapeHTML(post.cover) +
          "?v=" + escapeHTML(v) +
          '" alt="" loading="lazy" />'
        : "";

      var tags = (post.tags || [])
        .map(function (tag) {
          return '<span class="post-tag">' + escapeHTML(tag) + "</span>";
        })
        .join("");

      return (
        '<article class="post-card">' +
        '<a class="post-card-link" href="' +
        file +
        '">' +
        cover +
        '<div class="post-meta">' +
        '<p class="post-date">' +
        escapeHTML(post.date) +
        "</p>" +
        '<h2 class="post-title">' +
        escapeHTML(post.title) +
        "</h2>" +
        '<p class="post-summary">' +
        escapeHTML(post.summary) +
        "</p>" +
        (tags ? '<div class="post-tags">' + tags + "</div>" : "") +
        '<span class="post-read">READ &gt;</span>' +
        "</div>" +
        "</a>" +
        "</article>"
      );
    }).join("");

    if (list) list.innerHTML = html;
  }
})();
