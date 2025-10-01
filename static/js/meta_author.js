document.addEventListener("DOMContentLoaded", function () {
  var metaAuthorAccordionBody = document.getElementById(
    "metaAuthorAccordionBody"
  );
  var metaAuthorAccordionButton = document.getElementById(
    "metaAuthorAccordionButton"
  );

  if (metaAuthorAccordionBody.innerHTML.includes("Meta Author kullanılmıyor")) {
    // Eğer metin içinde "Meta Author kullanılmıyor" kelimesi bulunuyorsa, bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-times-circle";
    icon.style.color = "red";
    metaAuthorAccordionButton.style.color = "red";
    icon.style.marginRight = "10px";
    metaAuthorAccordionButton.insertBefore(
      icon,
      metaAuthorAccordionButton.firstChild
    );
  } else {
    // Aksi halde, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-times-circle";
    icon.style.color = "green";
    metaAuthorAccordionButton.style.color = "green";
    icon.style.marginRight = "10px";
    metaAuthorAccordionButton.insertBefore(
      icon,
      metaAuthorAccordionButton.firstChild
    );
  }
});

function toggleInformationAuthor() {
  var informationText = document.querySelector(".information-text-author");
  var accordionButton = document.getElementById("metaAuthorAccordionButton");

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
