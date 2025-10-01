document.addEventListener("DOMContentLoaded", function () {
  var errorMessage = document.querySelector(".error-message");

  if (errorMessage) {
    var scoreElements = document.querySelectorAll(".score");

    scoreElements.forEach(function (element) {
      element.style.display = "none";
    });
  }
});
