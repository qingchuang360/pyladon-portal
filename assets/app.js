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
  // ── 移动端抽屉：只在小屏出现，桌面宽度下自动复位 ──
  var burger = document.getElementById("burger");
  var mnav = document.getElementById("mnav");
  if (burger && mnav) {
    var navOpen = false;
    var setNav = function (open) {
      navOpen = open;
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "关闭菜单" : "打开菜单");
      mnav.classList.toggle("open", open);
      document.body.classList.toggle("nav-open", open);
      if (open) {
        // 聚焦面板而不是第一个链接：键盘 Tab 仍能进入，但不会画一个突兀的焦点框
        var panel = mnav.querySelector(".mnav-panel");
        if (panel) panel.focus({ preventScroll: true });
      }
    };

    burger.addEventListener("click", function () { setNav(!navOpen); });

    // 点遮罩、关闭按钮、任一菜单项都收起
    mnav.addEventListener("click", function (e) {
      if (e.target.closest("[data-close]") || e.target.closest("a")) setNav(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && navOpen) { setNav(false); burger.focus(); }
    });

    // 转屏或拉宽到桌面尺寸时收起，避免留下一个不可见的锁滚动状态
    window.addEventListener("resize", function () {
      if (window.innerWidth > 720 && navOpen) setNav(false);
    });
  }
})();
