document.addEventListener("DOMContentLoaded", function () {
  var robotsTxtAccordionBody = document.getElementById(
    "robotsTxtAccordionBody"
  );
  var robotsTxtAccordionButton = document.getElementById(
    "robotsTxtAccordionButton"
  );

  if (
    robotsTxtAccordionBody.innerHTML.includes("Robots.txt dosyası bulunamadı")
  ) {
    // Eğer metin içinde "Robots.txt dosyası bulunamadı" kelimesi bulunuyorsa, bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-times-circle";
    icon.style.color = "red";
    robotsTxtAccordionButton.style.color = "red";
    icon.style.marginRight = "10px";
    robotsTxtAccordionButton.insertBefore(
      icon,
      robotsTxtAccordionButton.firstChild
    );
  } else {
    // Aksi halde, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-check-circle";
    icon.style.color = "green";
    robotsTxtAccordionButton.style.color = "green";
    icon.style.marginRight = "10px";
    robotsTxtAccordionButton.insertBefore(
      icon,
      robotsTxtAccordionButton.firstChild
    );
  }
});

function toggleInformationRobotsTxt() {
  var informationText = document.querySelector(".information-text-robots-txt");
  var accordionButton = document.getElementById("robotsTxtAccordionButton");

  // Toggle the fade-in class
  informationText.classList.toggle("fade-in");

  informationText.style.display =
    informationText.style.display === "none" ||
    informationText.style.display === ""
      ? "block"
      : "none";

  // Eğer içinde fas fa-times-circle ikonu varsa, kırmızı arka plan rengini uygula; yoksa yeşil uygula.
  if (accordionButton.innerHTML.includes("fas fa-times-circle")) {
    informationText.classList.toggle("red-bg");
    informationText.classList.remove("green-bg");
  } else {
    informationText.classList.toggle("green-bg");
    informationText.classList.remove("red-bg");
  }
}
