document.addEventListener("DOMContentLoaded", function () {
  var XMLSitemapAccordionBody = document.getElementById(
    "XMLSitemapAccordionBody"
  );
  var XMLSitemapAccordionButton = document.getElementById(
    "XMLSitemapAccordionButton"
  );

  if (XMLSitemapAccordionBody.innerHTML.includes("Sitemap bulunamadı")) {
    // Eğer metin içinde "Sitemap bulunamadı" kelimesi bulunuyorsa, bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-times-circle";
    icon.style.color = "red";
    XMLSitemapAccordionButton.style.color = "red";
    icon.style.marginRight = "10px";
    XMLSitemapAccordionButton.insertBefore(
      icon,
      XMLSitemapAccordionButton.firstChild
    );
  } else {
    // Aksi halde, başka bir icon ekleyebilirsiniz.
    var icon = document.createElement("i");
    icon.className = "fas fa-check-circle";
    icon.style.color = "green";
    XMLSitemapAccordionButton.style.color = "green";
    icon.style.marginRight = "10px";
    XMLSitemapAccordionButton.insertBefore(
      icon,
      XMLSitemapAccordionButton.firstChild
    );
  }
});

function toggleInformationXMLSitemap() {
  var informationText = document.querySelector(".information-text-xml-sitemap");
  var accordionButton = document.getElementById("XMLSitemapAccordionButton");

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
