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

  $('a[href^="#"]').on("click", function (event) {
    var target = $($(this).attr("href"));
    if (target.length) {
      event.preventDefault();
      $("html, body").animate({ scrollTop: target.offset().top - 76 }, 450);
    }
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

  // Paper airplane design gallery
  var airplanes = [
    ["The Dart", "Easy", "A narrow, precise design for fast straight flights.", "Fold a center crease|Bring both top corners to the center|Fold the nose over once|Fold in half and open the narrow wings", "Fast", "High", "blue"],
    ["Classic Glider", "Easy", "Broad wings create gentle lift and a graceful glide.", "Make a center crease|Fold both corners into a long triangle|Fold the triangle down to the middle|Fold in half and lower wide wings", "Medium", "High", "green"],
    ["Explorer", "Easy", "A forgiving all-rounder that balances control and distance.", "Crease the paper in half lengthwise|Fold the top corners to the center|Make a second narrow nose fold|Fold the body and add short winglets", "Medium", "Medium", "yellow"],
    ["Delta Wing", "Medium", "A triangular wing shape that improves stability in a broad arc.", "Fold a center guide line|Bring the top edges to the guide|Shape a shallow triangular nose|Fold down broad swept wings", "Fast", "Medium", "purple"],
    ["Stunt Plane", "Medium", "Short wings and raised flaps help it perform tight turns.", "Build a standard dart center|Fold the shoulders backward|Fold the wings short and level|Bend each wingtip upward for turns", "Medium", "Medium", "orange"],
    ["Super Dart", "Medium", "A heavier nose and compact wings favor long, direct throws.", "Crease and fold both top corners inward|Fold the nose twice for more weight|Lock the layers at the centerline|Fold compact wings and sharpen all creases", "Very Fast", "Very High", "blue"],
    ["Swallow", "Medium", "An elegant swept design with smooth slow-flight behavior.", "Fold a center crease and classic dart base|Create a diagonal shoulder on each side|Sweep both wings backward|Leave a narrow tail and tune the wing curve", "Medium", "High", "green"],
    ["Stealth Flyer", "Medium", "Wide rear surfaces improve control and reduce drifting.", "Fold a flat central body|Create long diagonal front folds|Shape broad delta-style wings|Add small rear fins for tracking", "Fast", "High", "purple"],
    ["Nakamura Lock", "Hard", "A locked nose and strong center fold produce excellent tracking.", "Fold a nested corner pair on each side|Lock the nose with an inside reverse fold|Close the layers tightly|Fold wide wings and add small elevators", "Fast", "Very High", "orange"],
    ["Bullseye", "Medium", "A balanced center design made for accuracy contests.", "Fold a deep center guide|Create a compact double nose|Fold the lower corners inward|Make equal wings and a blunt nose", "Medium", "Medium", "yellow"],
    ["Hammer", "Hard", "A chunky, stable craft that resists wind and rolls.", "Fold two reinforced nose layers|Shape a thick center spine|Fold the shoulders down evenly|Add broad wings and a center weight crease", "Medium", "High", "green"],
    ["Starship", "Hard", "An advanced four-point shape for dramatic display flights.", "Divide the paper into eighths|Fold alternating corner points inward|Lock opposite edges around the center|Shape four points and balance the nose", "Medium", "Medium", "blue"],
    ["Sky King", "Hard", "A large-span glider tuned for maximum hang time.", "Fold a lightweight narrow center|Create long wing shoulders|Open extra-wide wings symmetrically|Set tiny tail elevators upward", "Slow", "Very High", "purple"],
    ["Interceptor", "Hard", "Angular wings and a sharp nose create a fast competition-style flyer.", "Fold a long double nose|Sweep both shoulders back at matching angles|Fold angular narrow wings|Add vertical fins and straighten the body", "Very Fast", "High", "orange"],
    ["Phoenix", "Hard", "An advanced glider with raised wing tips and a graceful recovery.", "Build a reinforced dart base|Extend broad wings from the shoulders|Fold tall winglets upward|Tune the tail elevator and test in gentle air", "Medium", "Very High", "yellow"]
  ];

  if ($("#airplane-grid").length) {
    $.each(airplanes, function (index, plane) {
      var number = String(index + 1).padStart(2, "0");
      var card = $('<article class="airplane-card"></article>').addClass("plane-" + plane[6]);
      var foldParts = plane[3].split("|");
      var foldList = foldParts.map(function (step, stepIndex) {
        return "<li><strong>" + (stepIndex + 1) + "</strong><span>" + step + ".</span></li>";
      }).join("");
      card.html(
        '<div class="plane-picture" aria-label="Illustration of ' + plane[0] + '"><span class="plane-silhouette">✈</span><span class="plane-number">' + number + '</span></div>' +
        '<div class="airplane-copy"><div class="airplane-meta"><span class="level-badge ' + plane[1].toLowerCase() + '">' + plane[1] + '</span><span>' + plane[4] + ' speed</span></div>' +
        '<h3>' + plane[0] + '</h3><p>' + plane[2] + '</p>' +
        '<button class="fold-toggle" type="button" aria-expanded="false">View folding steps <span>+</span></button>' +
        '<div class="fold-steps"><strong>Folding steps:</strong><ol class="card-step-list">' + foldList + '</ol></div></div>'
      );
      $("#airplane-grid").append(card);
      $("#comparison-body").append('<tr><td><strong>' + plane[0] + '</strong></td><td>' + plane[4] + '</td><td>' + plane[5] + '</td><td><span class="table-level ' + plane[1].toLowerCase() + '">' + plane[1] + '</span></td></tr>');
    });

    $(".fold-toggle").on("click", function () {
      var open = $(this).attr("aria-expanded") === "true";
      $(this).attr("aria-expanded", !open).find("span").text(open ? "+" : "−");
      $(this).siblings(".fold-steps").slideToggle(220);
    });
  }

  // Timed 20-question interactive quiz
  var quizQuestions = [
    ["Easy","Which force pulls a paper airplane toward Earth?","Lift","Thrust","Gravity","Drag",2,"Gravity gives the airplane weight and continuously accelerates it downward."],
    ["Easy","What should a beginner use for a first fold?","Cardboard","Standard printer paper","Wet tissue","Plastic wrap",1,"Standard printer paper is light enough to fold and strong enough to hold a crease."],
    ["Easy","Why are crisp creases important?","They add lift automatically","They preserve the intended shape","They make paper waterproof","They increase gravity",1,"Crisp creases keep the wings and centerline in the shape you designed."],
    ["Easy","Which four forces act on a flying airplane?","Lift, drag, thrust, weight","Speed, height, length, color","Lift, paper, wind, nose","Fold, throw, glide, stop",0,"Lift, weight, thrust, and drag describe the main forces acting on flight."],
    ["Easy","What is the safest place for a test flight?","A busy road","A crowded hallway","An open clear area","A steep stairway",2,"An open clear area keeps people and fragile objects away from the flight path."],
    ["Medium","What does lift primarily depend on?","Wing shape and air flow","Only the color of paper","Only the nose width","The age of the paper",0,"Wing shape and relative airflow affect the pressure difference that produces lift."],
    ["Medium","If a plane turns left, which change is most logical?","Change every fold","Check wing symmetry","Remove the wings","Throw it harder",1,"Unequal left and right wing geometry usually creates unequal lift or drag."],
    ["Medium","What is drag?","An upward force","A sideways fold","Air resistance opposing motion","The plane's weight",2,"Drag is a resistance force acting opposite to the plane's direction of motion."],
    ["Medium","Why might a plane stall?","The nose is too stable","It loses useful airflow over the wings","It has perfect symmetry","It flies too fast",1,"Stalling occurs when airflow over the wing can no longer provide enough lift."],
    ["Medium","What does a small elevator flap adjustment change?","Only the paper weight","Pitch angle","Gravity","Air pressure at the floor",1,"Elevator flaps alter the rear wing angle and therefore the plane's pitch."],
    ["Medium","How does a heavier nose generally affect flight?","It guarantees an immediate loop","It can improve tracking and forward balance","It creates no change","It removes drag",1,"A forward center of mass can improve stability, but too much weight may reduce lift."],
    ["Medium","What happens when wing area becomes much larger?","It always dives","It may increase lift and drag","It removes weight","It always becomes faster",1,"Larger wings increase lift-producing area but also raise the surface area exposed to drag."],
    ["Medium","Why should test changes be made one at a time?","It is required by aerodynamics","It reveals which adjustment caused the result","It makes the nose heavier","It adds thrust",1,"Changing one variable helps you connect a specific fold to a specific flight result."],
    ["Medium","What is yaw?","Rotation around the vertical axis","A forward dive","A paper crease","A weight change",0,"Yaw is left-right rotation around the airplane's vertical axis."],
    ["Hard","What is the center of pressure?","A point where lift forces can be considered balanced","The exact tip of the nose","The center of gravity at the floor","Where a fold is first made",0,"The center of pressure is the average point of distributed aerodynamic pressure."],
    ["Hard","If a dart has a high nose angle and stalls, what adjustment may help?","Lower the nose angle","Increase paper thickness everywhere","Add drag to the nose","Increase the throw upward",0,"Reducing pitch or the nose angle can restore smoother airflow and reduce stalls."],
    ["Hard","Why can dihedral wing angles improve stability?","They create a restoring roll force","They eliminate gravity","They add direct thrust","They make paper heavier",0,"Dihedral makes a tilted wing generate asymmetrical lift that tends to return the plane to level."],
    ["Hard","Which change can reduce induced drag?","Shortening every fold","Improving wing aspect ratio","Making the nose irregular","Adding frontal area",1,"Long, narrow wings generally have a higher aspect ratio and less induced drag."],
    ["Hard","What does symmetric wing loading help prevent?","A roll imbalance","A crease","A weightless nose","A lack of air",0,"Symmetric loading keeps lift and wing response balanced from left to right."],
    ["Hard","What explains a plane that loops downward after launch?","The center of gravity is too far rearward","Excessive forward pitch is likely","A symmetrical left wing","Low surface drag",1,"A nose-down pitch tendency can create a downward arc and a loop-like dive."]
  ];

  if ($("#quiz-form").length) {
    var quizIndex = 0;
    var quizScore = 0;
    var answered = false;

    function renderQuestion() {
      answered = false;
      var q = quizQuestions[quizIndex];
      $("#quiz-count").text("Question " + (quizIndex + 1) + " of " + quizQuestions.length);
      $("#quiz-level").text(q[0]).attr("class", "level-pill " + q[0].toLowerCase());
      $("#progress-bar").css("width", (((quizIndex) / quizQuestions.length) * 100) + "%");
      $("#quiz-question").text(q[1]);
      $("#answer-explanation").hide().removeClass("correct wrong");
      $("#next-question").hide();
      $("#quiz-options").empty();
      for (var i = 2; i <= 5; i++) {
        $("<button type=\"button\" class=\"quiz-option\"></button>").text(q[i]).on("click", { answer: i - 2 }, function (event) {
          chooseAnswer(event.data.answer);
        }).appendTo("#quiz-options");
      }
    }

    function chooseAnswer(selected) {
      if (answered) return;
      answered = true;
      var q = quizQuestions[quizIndex];
      var correct = q[6];
      if (selected === correct) quizScore++;
      $(".quiz-option").prop("disabled", true).each(function (index) {
        if (index === correct) $(this).addClass("correct");
        if (index === selected && selected !== correct) $(this).addClass("wrong");
      });
      $("#answer-explanation").removeClass("correct wrong").addClass(selected === correct ? "correct" : "wrong").html(
        "<strong>" + (selected === correct ? "Correct!" : "Not quite.") + "</strong> " + q[7]
      ).show();
      $("#next-question").text(quizIndex === quizQuestions.length - 1 ? "See my score" : "Next question").show();
      $("#quiz-score").text(quizScore);
      $("#quiz-percent").text(Math.round((quizScore / quizQuestions.length) * 100) + "%");
      $("#quiz-detail").text((quizIndex + 1) + " of " + quizQuestions.length + " answered");
    }

    $("#next-question").on("click", function () {
      quizIndex++;
      if (quizIndex < quizQuestions.length) {
        renderQuestion();
      } else {
        var percent = Math.round((quizScore / quizQuestions.length) * 100);
        $("#quiz-score").text(quizScore);
        $("#quiz-percent").text(percent + "%");
        $("#quiz-form").html('<div class="quiz-final"><span class="quiz-trophy">🏆</span><p class="eyebrow">Mission complete</p><h2>' + (percent >= 80 ? "Master Aviator!" : percent >= 50 ? "Skilled Flyer!" : "Keep Training!") + '</h2><p>You scored ' + quizScore + ' out of 20 (' + percent + '%).</p></div>');
        $("#quiz-message").text(percent >= 80 ? "Excellent flight!" : percent >= 50 ? "Strong performance!" : "Practice makes progress!");
        $("#quiz-detail").text("Review the answers and restart for a new run.");
        $("#restart-quiz").show();
      }
    });

    $("#restart-quiz").on("click", function () {
      window.location.reload();
    });

    renderQuestion();
  }
});

// Survey form validation and personalized thank-you message
document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("survey-form");
  if (!form) return;

  function setError(fieldId, message) {
    var error = document.getElementById(fieldId + "-error");
    if (error) error.textContent = message;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    var name = form.elements["name"].value.trim();
    var email = form.elements["email"].value.trim();
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var valid = true;

    setError("name", "");
    setError("email", "");

    if (!name) {
      setError("name", "Please enter your name.");
      valid = false;
    }

    if (!email) {
      setError("email", "Please enter your email.");
      valid = false;
    } else if (!emailPattern.test(email)) {
      setError("email", "Please enter a valid email address.");
      valid = false;
    }

    if (!valid) {
      var firstError = form.querySelector(".field-error:not(:empty)");
      if (firstError) firstError.previousElementSibling.focus();
      return;
    }

    var thankYou = document.getElementById("thank-you");
    var favorite = form.querySelector('input[name="favorite"]:checked');
    var extra = favorite ? " Your " + favorite.value + " choice is on the flight log!" : "";
    thankYou.textContent = "Thank you, " + name + "! Your survey has been submitted." + extra;
    thankYou.classList.add("show");
    form.reset();
  });

  form.addEventListener("input", function (event) {
    if (event.target.name === "name") setError("name", "");
    if (event.target.name === "email") setError("email", "");
  });
});
