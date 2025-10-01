document.addEventListener("DOMContentLoaded", function () {
  var facebookOpenGraphAccordionBody = document.getElementById(
    "facebookOpenGraphAccordionBody"
  );
  var facebookOpenGraphAccordionButton = document.getElementById(
    "facebookOpenGraphAccordionButton"
  );

  if (
    facebookOpenGraphAccordionBody.innerHTML.includes("Open Graph etiketi yok")
  ) {
    // Eğer metin içinde "Open Graph etiketi yok" kelimesi bulunuyorsa, bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-times-circle";
    icon.style.color = "red";
    facebookOpenGraphAccordionButton.style.color = "red";
    icon.style.marginRight = "10px";
    facebookOpenGraphAccordionButton.insertBefore(
      icon,
      facebookOpenGraphAccordionButton.firstChild
    );
  } else {
    // Aksi halde, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-check-circle";
    icon.style.color = "green";
    facebookOpenGraphAccordionButton.style.color = "green";
    icon.style.marginRight = "10px";
    facebookOpenGraphAccordionButton.insertBefore(
      icon,
      facebookOpenGraphAccordionButton.firstChild
    );
  }
});

function toggleInformationFacebook() {
  var informationText = document.querySelector(".information-text-facebook");
  var accordionButton = document.getElementById(
    "facebookOpenGraphAccordionButton"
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
