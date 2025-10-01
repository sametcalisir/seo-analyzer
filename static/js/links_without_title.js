document.addEventListener("DOMContentLoaded", function () {
  var linksTitleAccordionBody = document.getElementById(
    "linksTitleAccordionBody"
  );
  var linksTitleAccordionButton = document.getElementById(
    "linksTitleAccordionButton"
  );

  if (
    linksTitleAccordionBody.innerHTML.includes("Title olmayan linkler bulundu:")
  ) {
    // Eğer metin içinde "Title olmayan linkler bulundu:" kelimesi bulunuyorsa, bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-times-circle";
    icon.style.color = "red";
    linksTitleAccordionButton.style.color = "red";
    icon.style.marginRight = "10px";
    linksTitleAccordionButton.insertBefore(
      icon,
      linksTitleAccordionButton.firstChild
    );
  } else {
    // Aksi halde, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-check-circle";
    icon.style.color = "green";
    linksTitleAccordionButton.style.color = "green";
    icon.style.marginRight = "10px";
    linksTitleAccordionButton.insertBefore(
      icon,
      linksTitleAccordionButton.firstChild
    );
  }
});

function toggleInformationLinksTitle() {
  var informationText = document.querySelector(".information-text-links-title");
  var accordionButton = document.getElementById("linksTitleAccordionButton");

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
