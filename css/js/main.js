// Aarogya Labs - main.js
$(function () {

  // navbar shrinks after scrolling
  $(window).on("scroll", function () {
    $(".navbar").toggleClass("scrolled", $(this).scrollTop() > 30);
  }).trigger("scroll");

  // close the mobile menu after clicking a link
  $(".navbar-nav a").on("click", function () {
    var menu = document.getElementById("menu");
    bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
  });

  // count-up numbers
  function countUp($b) {
    var target = Number($b.data("target"));
    var suffix = $b.data("suffix") || "";
    $({ n: 0 }).animate({ n: target }, {
      duration: 1600,
      step: function () { $b.text(Math.floor(this.n).toLocaleString("en-IN") + suffix); },
      complete: function () { $b.text(target.toLocaleString("en-IN") + suffix); }
    });
  }

  // reveal sections when they scroll into view
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      if ($(e.target).hasClass("stat")) countUp($(e.target).find("b"));
      io.unobserve(e.target);
    });
  }, { threshold: 0.2 });

  $(".reveal").each(function () { io.observe(this); });

  // product filter with a little stagger
  $(".filters").on("click", "button", function () {
    $(".filters button").removeClass("on");
    $(this).addClass("on");
    var cat = $(this).data("c");

    $("#grid .pcol").stop(true, true).each(function (i) {
      var show = cat === "all" || $(this).data("cat") === cat;
      if (show) $(this).delay(i * 60).fadeIn(300);
      else $(this).fadeOut(150);
    });
  });

  // contact form
  $("#contactForm").on("submit", function (e) {
    e.preventDefault();
    var ok = true;

    $(this).find("[required]").each(function () {
      var v = $.trim(this.value);
      var good = v.length > 0;
      if (this.type === "email") good = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
      $(this).toggleClass("is-invalid", !good);
      if (!good) ok = false;
    });

    if (ok) {
      // TODO: send to a backend (PHP / Node) with $.ajax
      this.reset();
      $("#thanks").slideDown(300).delay(4000).slideUp(300);
    }
  });
});