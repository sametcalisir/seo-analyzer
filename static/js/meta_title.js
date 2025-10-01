document.addEventListener("DOMContentLoaded", function () {
  var metaTitleAccordionBody = document.getElementById(
    "metaTitleAccordionBody"
  );
  var metaTitleAccordionButton = document.getElementById(
    "metaTitleAccordionButton"
  );

  // Aranacak metinler

  // URL içerisinde "longURL" kontrolü için bir metin
  var longURL = "Meta Title içeriği çok uzun";

  // URL içerisinde "shortURL" kontrolü için bir metin
  var shortURL = "Meta Title içeriği çok kısa";

  // URL içerisinde "prefix" kontrolü için bir metin
  var prefixText = "Meta Title etiketi yok";

  if (metaTitleAccordionBody.innerHTML.includes(longURL)) {
    // Eğer kullanıcı dostu yazı içeriyorsa, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-times-circle";
    icon.style.color = "red";
    metaTitleAccordionButton.style.color = "red";
    icon.style.marginRight = "10px";
    metaTitleAccordionButton.insertBefore(
      icon,
      metaTitleAccordionButton.firstChild
    );
  } else if (metaTitleAccordionBody.innerHTML.includes(shortURL)) {
    // Varsayılan durum, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-times-circle";
    icon.style.color = "red";
    metaTitleAccordionButton.style.color = "red";
    icon.style.marginRight = "10px";
    metaTitleAccordionButton.insertBefore(
      icon,
      metaTitleAccordionButton.firstChild
    );
  } else if (metaTitleAccordionBody.innerHTML.includes(prefixText)) {
    // Varsayılan durum, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-times-circle";
    icon.style.color = "red";
    metaTitleAccordionButton.style.color = "red";
    icon.style.marginRight = "10px";
    metaTitleAccordionButton.insertBefore(
      icon,
      metaTitleAccordionButton.firstChild
    );
  } else {
    // Aksi halde, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-check-circle";
    icon.style.color = "green";
    metaTitleAccordionButton.style.color = "green";
    icon.style.marginRight = "10px";
    metaTitleAccordionButton.insertBefore(
      icon,
      metaTitleAccordionButton.firstChild
    );
  }
});

function toggleInformationTitle() {
  var informationText = document.querySelector(".information-text-title");
  var accordionButton = document.getElementById("metaTitleAccordionButton");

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
