document.addEventListener("DOMContentLoaded", function () {
  var URLAccordionBody = document.getElementById("URLAccordionBody");
  var URLAccordionButton = document.getElementById("URLAccordionButton");

  // Aranacak metinler
  var userFriendlyText = "Harika URL adresiniz kullanıcı dostu!";

  // URL içerisinde "longURL" kontrolü için bir metin
  var longURL = "URL çok uzun!";

  // URL içerisinde "shortURL" kontrolü için bir metin
  var shortURL = "URL çok kısa!";

  // URL içerisinde "prefix" kontrolü için bir metin
  var prefixText = "URL belirtilen öneklerden biriyle başlamıyor";

  if (URLAccordionBody.innerHTML.includes(userFriendlyText)) {
    // Eğer sayfa içerisinde "Harika URL adresiniz kullanıcı dostu!"" yazı içeriyorsa, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-check-circle";
    icon.style.color = "green";
    URLAccordionButton.style.color = "green";
    icon.style.marginRight = "10px";
    URLAccordionButton.insertBefore(icon, URLAccordionButton.firstChild);
  } else if (URLAccordionBody.innerHTML.includes(longURL)) {
    // Varsayılan durum, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-times-circle";
    icon.style.color = "red";
    URLAccordionButton.style.color = "red";
    icon.style.marginRight = "10px";
    URLAccordionButton.insertBefore(icon, URLAccordionButton.firstChild);
  } else if (URLAccordionBody.innerHTML.includes(shortURL)) {
    // Varsayılan durum, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-times-circle";
    icon.style.color = "red";
    URLAccordionButton.style.color = "red";
    icon.style.marginRight = "10px";
    URLAccordionButton.insertBefore(icon, URLAccordionButton.firstChild);
  } else if (URLAccordionBody.innerHTML.includes(prefixText)) {
    // Varsayılan durum, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-times-circle";
    icon.style.color = "red";
    URLAccordionButton.style.color = "red";
    icon.style.marginRight = "10px";
    URLAccordionButton.insertBefore(icon, URLAccordionButton.firstChild);
  } else {
    // Aksi halde, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-check-circle";
    icon.style.color = "green";
    URLAccordionButton.style.color = "green";
    icon.style.marginRight = "10px";
    URLAccordionButton.insertBefore(icon, URLAccordionButton.firstChild);
  }
});

function toggleInformationURL() {
  var informationText = document.querySelector(".information-text-url");
  var accordionButton = document.getElementById("URLAccordionButton");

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
