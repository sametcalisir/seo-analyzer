document.addEventListener("DOMContentLoaded", function () {
  var mobileCompatibleAccordionBody = document.getElementById(
    "mobileCompatibleAccordionBody"
  );
  var mobileCompatibleAccordionButton = document.getElementById(
    "mobileCompatibleAccordionButton"
  );

  if (mobileCompatibleAccordionBody.innerHTML.includes("Sayfa mobil uyumlu")) {
    // Eğer metin içinde "Sayfa mobil uyumlu" kelimesi bulunuyorsa, bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-check-circle";
    icon.style.color = "green";
    mobileCompatibleAccordionButton.style.color = "green";
    icon.style.marginRight = "10px";
    mobileCompatibleAccordionButton.insertBefore(
      icon,
      mobileCompatibleAccordionButton.firstChild
    );
  } else {
    // Aksi halde, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-times-circle";
    icon.style.color = "red";
    mobileCompatibleAccordionButton.style.color = "red";
    icon.style.marginRight = "10px";
    mobileCompatibleAccordionButton.insertBefore(
      icon,
      mobileCompatibleAccordionButton.firstChild
    );
  }
});

function toggleInformationMobile() {
  var informationText = document.querySelector(".information-text-mobile");
  var accordionButton = document.getElementById(
    "mobileCompatibleAccordionButton"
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
