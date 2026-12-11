$(function () {
  var $body = $("body");
  var savedTheme = localStorage.getItem("foldFlyTheme");

  if (savedTheme === "dark") {
    $body.addClass("dark");
  }

  function updateThemeControl() {
    var dark = $body.hasClass("dark");
    $(".theme-toggle").attr("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    $(".theme-icon").text(dark ? "☀" : "☾");
  }
  updateThemeControl();

  $(".theme-toggle").on("click", function () {
    $body.toggleClass("dark");
    var theme = $body.hasClass("dark") ? "dark" : "light";
    localStorage.setItem("foldFlyTheme", theme);
    updateThemeControl();
  });

  $(".menu-toggle").on("click", function () {
    var open = $(".nav-links").toggleClass("open").hasClass("open");
    $(this).attr("aria-expanded", open);
  });

  $(".nav-links a").on("click", function () {
    $(".nav-links").removeClass("open");
    $(".menu-toggle").attr("aria-expanded", "false");
  });

  $("#year").text(new Date().getFullYear());

  // Image slideshow
  var $slides = $(".slide");
  if ($slides.length) {
    var slideIndex = 0;
    var slideTimer;

    $slides.each(function (index) {
      $(".slide-dots").append(
        $('<button type="button"></button>')
          .attr("aria-label", "Go to slide " + (index + 1))
          .on("click", function () {
            showSlide(index);
          })
      );
    });

    function showSlide(index) {
      slideIndex = (index + $slides.length) % $slides.length;
      $slides.removeClass("active").eq(slideIndex).addClass("active");
      $(".slide-dots button").removeClass("active").eq(slideIndex).addClass("active");
      clearInterval(slideTimer);
      slideTimer = setInterval(function () { showSlide(slideIndex + 1); }, 6000);
    }

    $(".slide-button.next").on("click", function () { showSlide(slideIndex + 1); });
    $(".slide-button.prev").on("click", function () { showSlide(slideIndex - 1); });
    showSlide(0);
  }

  // jQuery FAQ accordion
  $(".accordion-trigger").on("click", function () {
    var $trigger = $(this);
    var $item = $trigger.closest(".accordion-item");
    var $panel = $item.find(".accordion-panel");

    if ($trigger.attr("aria-expanded") === "true") {
      $panel.slideUp(220);
      $trigger.attr("aria-expanded", "false");
      $trigger.find(".accordion-icon").text("+");
    } else {
      $(".accordion-trigger").attr("aria-expanded", "false");
      $(".accordion-icon").text("+");
      $(".accordion-panel").slideUp(220);
      $trigger.attr("aria-expanded", "true");
      $trigger.find(".accordion-icon").text("−");
      $panel.slideDown(220);
    }
  });

  // Interactive quiz
  $("#quiz-form").on("submit", function (event) {
    event.preventDefault();

    var answers = { q1: "a", q2: "b", q3: "b", q4: "b", q5: "b" };
    var score = 0;
    var unanswered = 0;

    $.each(answers, function (question, correctAnswer) {
      var $checked = $('input[name="' + question + '"]:checked');
      if (!$checked.length) {
        unanswered++;
      } else if ($checked.val() === correctAnswer) {
        score++;
      }
    });

    $("#quiz-score").text(score);

    if (unanswered) {
      $("#quiz-message").text(unanswered + " " + (unanswered === 1 ? "answer" : "answers") + " left");
      $("#quiz-detail").text("Complete every question, then submit again.");
      $("#quiz-result").removeClass("perfect").addClass("incomplete");
      return;
    }

    if (score === 5) {
      $("#quiz-message").text("Flight expert!");
      $("#quiz-detail").text("Perfect score. You are ready to build, test, and tune.");
    } else if (score >= 3) {
      $("#quiz-message").text("Nice flying!");
      $("#quiz-detail").text("You have a strong grasp. Review the missed topics and try again.");
    } else {
      $("#quiz-message").text("Keep practicing");
      $("#quiz-detail").text("Try the instructions and flight tips, then give the quiz another go.");
    }

    $("#quiz-result").removeClass("incomplete");
  });
});
