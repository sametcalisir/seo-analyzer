document.addEventListener("DOMContentLoaded", function () {
  var responsiveDesignAccordionBody = document.getElementById(
    "responsiveDesignAccordionBody"
  );
  var responsiveDesignAccordionButton = document.getElementById(
    "responsiveDesignAccordionButton"
  );

  if (
    responsiveDesignAccordionBody.innerHTML.includes(
      "Sayfa responsive tasarıma uygun"
    )
  ) {
    // Eğer metin içinde "Sayfa responsive tasarıma uygun" kelimesi bulunuyorsa, bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-check-circle";
    icon.style.color = "green";
    responsiveDesignAccordionButton.style.color = "green";
    icon.style.marginRight = "10px";
    responsiveDesignAccordionButton.insertBefore(
      icon,
      responsiveDesignAccordionButton.firstChild
    );
  } else {
    // Aksi halde, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-times-circle";
    icon.style.color = "red";
    responsiveDesignAccordionButton.style.color = "red";
    icon.style.marginRight = "10px";
    responsiveDesignAccordionButton.insertBefore(
      icon,
      responsiveDesignAccordionButton.firstChild
    );
  }
});

function toggleInformationResponsive() {
  var informationText = document.querySelector(".information-text-responsive");
  var accordionButton = document.getElementById(
    "responsiveDesignAccordionButton"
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
