/* 官网交互：只有两件事——顶栏吸顶描边、导航当前页高亮。
 * 不引任何库，也不做动画排队。 */
(function () {
  "use strict";

  var top = document.getElementById("top");
  if (top) {
    var stuck = false;
    var onScroll = function () {
      var s = window.scrollY > 6;
      if (s !== stuck) { stuck = s; top.classList.toggle("stuck", s); }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // 锚点跳转时给一行"落点偏移"，避免被吸顶栏盖住
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var id = a.getAttribute("href").slice(1);
      if (!id) return;
      var el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();
      var y = el.getBoundingClientRect().top + window.scrollY - 74;
      window.scrollTo({ top: y, behavior: "smooth" });
      history.replaceState(null, "", "#" + id);
    });
  });

  // 当前页高亮（子页对齐到对应导航项）
  var here = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a").forEach(function (a) {
    var href = a.getAttribute("href") || "";
    if (href === here) a.classList.add("on");
  });
})();
