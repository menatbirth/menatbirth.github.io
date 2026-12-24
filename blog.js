/**
 * PEAKPARK / BLOG LIST RENDERER
 * 读取 posts.js 中的 window.PEAKPARK_POSTS，渲染文章列表。
 * 支持通过 URL 参数 ?p=文章id 直接打开文章。
 */
(function () {
  "use strict";

  var POSTS = (window.PEAKPARK_POSTS || []).slice().sort(function (a, b) {
    return b.date < a.date ? -1 : b.date > a.date ? 1 : 0;
  });

  var list = document.querySelector(".post-list");
  var empty = document.querySelector(".post-empty");
  var count = document.querySelector(".blog-count");
  var skeleton = document.querySelector(".post-card--skeleton");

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

  function renderList() {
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
      var cover = post.cover && post.cover.trim()
        ? '<img class="post-cover" src="' +
          escapeHTML(post.cover) +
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
        escapeHTML(post.file) +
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

  document.addEventListener("DOMContentLoaded", renderList);
})();
