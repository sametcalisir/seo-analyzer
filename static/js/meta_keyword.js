document.addEventListener("DOMContentLoaded", function () {
  var metaKeywordAccordionBody = document.getElementById(
    "metaKeywordAccordionBody"
  );
  var metaKeywordAccordionButton = document.getElementById(
    "metaKeywordAccordionButton"
  );

  if (
    metaKeywordAccordionBody.innerHTML.includes("Meta Keyword kullanılmıyor")
  ) {
    // Eğer metin içinde "Meta Keyword kullanılmıyor" kelimesi bulunuyorsa, bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-times-circle";
    icon.style.color = "red";
    metaKeywordAccordionButton.style.color = "red";
    icon.style.marginRight = "10px";
    metaKeywordAccordionButton.insertBefore(
      icon,
      metaKeywordAccordionButton.firstChild
    );
  } else {
    // Aksi halde, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-check-circle";
    icon.style.color = "green";
    metaKeywordAccordionButton.style.color = "green";
    icon.style.marginRight = "10px";
    metaKeywordAccordionButton.insertBefore(
      icon,
      metaKeywordAccordionButton.firstChild
    );
  }
});

function toggleInformationKeyword() {
  var informationText = document.querySelector(".information-text-keyword");
  var accordionButton = document.getElementById("metaKeywordAccordionButton");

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
