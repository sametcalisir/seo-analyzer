document.addEventListener("DOMContentLoaded", function () {
  var headingTitleAccordionBody = document.getElementById(
    "headingTitleAccordionBody"
  );
  var headingTitleAccordionButton = document.getElementById(
    "headingTitleAccordionButton"
  );

  // Aranacak metinler
  var userFriendlyText = "Sayfada birden fazla H1 etiketi bulundu";

  // URL içerisinde "longURL" kontrolü için bir metin
  var longURL = "İÇERİK YOK";

  // URL içerisinde "shortURL" kontrolü için bir metin
  var shortURL = "Sayfada başlık etiketi bulunamadı";

  if (headingTitleAccordionBody.innerHTML.includes(userFriendlyText)) {
    // Eğer sayfa içerisinde "Sayfada birden fazla H1 etiketi bulundu" yazı içeriyorsa, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-times-circle";
    icon.style.color = "red";
    headingTitleAccordionButton.style.color = "red";
    icon.style.marginRight = "10px";
    headingTitleAccordionButton.insertBefore(
      icon,
      headingTitleAccordionButton.firstChild
    );
  } else if (headingTitleAccordionBody.innerHTML.includes(longURL)) {
    // Varsayılan durum, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-times-circle";
    icon.style.color = "red";
    headingTitleAccordionButton.style.color = "red";
    icon.style.marginRight = "10px";
    headingTitleAccordionButton.insertBefore(
      icon,
      headingTitleAccordionButton.firstChild
    );
  } else if (headingTitleAccordionBody.innerHTML.includes(shortURL)) {
    // Varsayılan durum, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-times-circle";
    icon.style.color = "red";
    headingTitleAccordionButton.style.color = "red";
    icon.style.marginRight = "10px";
    headingTitleAccordionButton.insertBefore(
      icon,
      headingTitleAccordionButton.firstChild
    );
  } else {
    // Aksi halde, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-check-circle";
    icon.style.color = "green";
    headingTitleAccordionButton.style.color = "green";
    icon.style.marginRight = "10px";
    headingTitleAccordionButton.insertBefore(
      icon,
      headingTitleAccordionButton.firstChild
    );
  }
});

function toggleInformationHeadingTitle() {
  var informationText = document.querySelector(
    ".information-text-heading-title"
  );
  var accordionButton = document.getElementById("headingTitleAccordionButton");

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
