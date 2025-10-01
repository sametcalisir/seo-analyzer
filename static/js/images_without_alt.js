document.addEventListener("DOMContentLoaded", function () {
  var findImagesAccordionBody = document.getElementById(
    "findImagesAccordionBody"
  );
  var findImagesAccordionButton = document.getElementById(
    "findImagesAccordionButton"
  );

  if (
    findImagesAccordionBody.innerHTML.includes(
      "Alt etiketi olmayan görsel bulunamadı"
    )
  ) {
    // Eğer metin içinde "Alt etiketi olmayan görsel bulunamadı" kelimesi bulunuyorsa, bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-check-circle";
    icon.style.color = "green";
    findImagesAccordionButton.style.color = "green";
    icon.style.marginRight = "10px";
    findImagesAccordionButton.insertBefore(
      icon,
      findImagesAccordionButton.firstChild
    );
  } else {
    // Aksi halde, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-times-circle";
    icon.style.color = "red";
    findImagesAccordionButton.style.color = "red";
    icon.style.marginRight = "10px";
    findImagesAccordionButton.insertBefore(
      icon,
      findImagesAccordionButton.firstChild
    );
  }
});

function toggleInformationImages() {
  var informationText = document.querySelector(".information-text-images");
  var accordionButton = document.getElementById("findImagesAccordionButton");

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
