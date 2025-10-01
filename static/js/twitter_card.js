document.addEventListener("DOMContentLoaded", function () {
  var twitterCardAccordionBody = document.getElementById(
    "twitterCardAccordionBody"
  );
  var twitterCardAccordionButton = document.getElementById(
    "twitterCardAccordionButton"
  );

  if (twitterCardAccordionBody.innerHTML.includes("Twitter Card etiketi yok")) {
    // Eğer metin içinde "Twitter Card etiketi yok" kelimesi bulunuyorsa, bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-times-circle";
    icon.style.color = "red";
    twitterCardAccordionButton.style.color = "red";
    icon.style.marginRight = "10px";
    twitterCardAccordionButton.insertBefore(
      icon,
      twitterCardAccordionButton.firstChild
    );
  } else {
    // Aksi halde, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-check-circle";
    icon.style.color = "green";
    twitterCardAccordionButton.style.color = "green";
    icon.style.marginRight = "10px";
    twitterCardAccordionButton.insertBefore(
      icon,
      twitterCardAccordionButton.firstChild
    );
  }
});

function toggleInformationTwitter() {
  var informationText = document.querySelector(".information-text-twitter");
  var accordionButton = document.getElementById("twitterCardAccordionButton");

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
