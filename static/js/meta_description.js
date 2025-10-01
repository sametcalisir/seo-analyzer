document.addEventListener("DOMContentLoaded", function () {
  var metaDescriptionAccordionBody = document.getElementById(
    "metaDescriptionAccordionBody"
  );
  var metaDescriptionAccordionButton = document.getElementById(
    "metaDescriptionAccordionButton"
  );

  // Aranacak metinler

  // URL içerisinde "longURL" kontrolü için bir metin
  var longURL = "Meta Description içeriği çok uzun";

  // URL içerisinde "shortURL" kontrolü için bir metin
  var shortURL = "Meta Description içeriği çok kısa";

  // URL içerisinde "prefix" kontrolü için bir metin
  var prefixText = "Meta Description etiketi yok";

  if (metaDescriptionAccordionBody.innerHTML.includes(longURL)) {
    // Eğer kullanıcı dostu yazı içeriyorsa, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-times-circle";
    icon.style.color = "red";
    metaDescriptionAccordionButton.style.color = "red";
    icon.style.marginRight = "10px";
    metaDescriptionAccordionButton.insertBefore(
      icon,
      metaDescriptionAccordionButton.firstChild
    );
  } else if (metaDescriptionAccordionBody.innerHTML.includes(shortURL)) {
    // Varsayılan durum, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-times-circle";
    icon.style.color = "red";
    metaDescriptionAccordionButton.style.color = "red";
    icon.style.marginRight = "10px";
    metaDescriptionAccordionButton.insertBefore(
      icon,
      metaDescriptionAccordionButton.firstChild
    );
  } else if (metaDescriptionAccordionBody.innerHTML.includes(prefixText)) {
    // Varsayılan durum, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-times-circle";
    icon.style.color = "red";
    metaDescriptionAccordionButton.style.color = "red";
    icon.style.marginRight = "10px";
    metaDescriptionAccordionButton.insertBefore(
      icon,
      metaDescriptionAccordionButton.firstChild
    );
  } else {
    // Aksi halde, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-check-circle";
    icon.style.color = "green";
    metaDescriptionAccordionButton.style.color = "green";
    icon.style.marginRight = "10px";
    metaDescriptionAccordionButton.insertBefore(
      icon,
      metaDescriptionAccordionButton.firstChild
    );
  }
});

function toggleInformationDescription() {
  var informationText = document.querySelector(".information-text-description");
  var accordionButton = document.getElementById(
    "metaDescriptionAccordionButton"
  );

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
