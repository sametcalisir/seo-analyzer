document.addEventListener("DOMContentLoaded", function () {
  var metaPublisherAccordionBody = document.getElementById(
    "metaPublisherAccordionBody"
  );
  var metaPublisherAccordionButton = document.getElementById(
    "metaPublisherAccordionButton"
  );

  if (
    metaPublisherAccordionBody.innerHTML.includes(
      "Meta Publisher etiketi kullanılmıyor"
    )
  ) {
    // Eğer metin içinde "Meta Publisher etiketi kullanılmıyor" kelimesi bulunuyorsa, bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-times-circle";
    icon.style.color = "red";
    metaPublisherAccordionButton.style.color = "red";
    icon.style.marginRight = "10px";
    metaPublisherAccordionButton.insertBefore(
      icon,
      metaPublisherAccordionButton.firstChild
    );
  } else {
    // Aksi halde, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-check-circle";
    icon.style.color = "green";
    metaPublisherAccordionButton.style.color = "green";
    icon.style.marginRight = "10px";
    metaPublisherAccordionButton.insertBefore(
      icon,
      metaPublisherAccordionButton.firstChild
    );
  }
});

function toggleInformationPublisher() {
  var informationText = document.querySelector(".information-text-publisher");
  var accordionButton = document.getElementById("metaPublisherAccordionButton");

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
