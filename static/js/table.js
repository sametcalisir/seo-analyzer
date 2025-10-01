document.addEventListener("DOMContentLoaded", function () {
  var tableAccordionBody = document.getElementById("tableAccordionBody");
  var tableAccordionButton = document.getElementById("tableAccordionButton");

  if (
    tableAccordionBody.innerHTML.includes(
      "Sayfada 0 adet table etiketi bulunmaktadır"
    )
  ) {
    // Eğer metin içinde "Sayfada 0 adet table etiketi bulunmaktadır" kelimesi bulunuyorsa, bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-check-circle";
    icon.style.color = "green";
    tableAccordionButton.style.color = "green";
    icon.style.marginRight = "10px";
    tableAccordionButton.insertBefore(icon, tableAccordionButton.firstChild);
  } else {
    // Aksi halde, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-times-circle";
    icon.style.color = "red";
    tableAccordionButton.style.color = "red";
    icon.style.marginRight = "10px";
    tableAccordionButton.insertBefore(icon, tableAccordionButton.firstChild);
  }
});

function toggleInformationTable() {
  var informationText = document.querySelector(".information-text-table");
  var accordionButton = document.getElementById("tableAccordionButton");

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
