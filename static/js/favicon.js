document.addEventListener("DOMContentLoaded", function () {
  var faviconAccordionBody = document.getElementById("faviconAccordionBody");
  var faviconAccordionButton = document.getElementById(
    "faviconAccordionButton"
  );

  if (faviconAccordionBody.innerHTML.includes("Favicon kullanılmıyor")) {
    // Eğer metin içinde "Favicon kullanılmıyor, bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-times-circle";
    icon.style.color = "red";
    faviconAccordionButton.style.color = "red";
    icon.style.marginRight = "10px";
    faviconAccordionButton.insertBefore(
      icon,
      faviconAccordionButton.firstChild
    );
  } else {
    // Aksi halde, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-check-circle";
    icon.style.color = "green";
    faviconAccordionButton.style.color = "green";
    icon.style.marginRight = "10px";
    faviconAccordionButton.insertBefore(
      icon,
      faviconAccordionButton.firstChild
    );
  }
});

function toggleInformationFavicon() {
  var informationText = document.querySelector(".information-text-favicon");
  var accordionButton = document.getElementById("faviconAccordionButton");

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
