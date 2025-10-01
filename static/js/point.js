document.addEventListener("DOMContentLoaded", function () {
  // DOM yüklendiğinde çalışacak kodlar

  // Hata ve doğru sayıları için değişkenler
  var correctCount = 0;
  var wrongCount = 0;

  // Accordion buttonları seç
  var accordionButtons = document.querySelectorAll(".accordion-button");

  // Her accordion button için işlem yap
  accordionButtons.forEach(function (button) {
    // Buttonun içindeki ikonu al
    var icon = button.querySelector("i");

    // Eğer icon bir hata simgesi (fa-times-circle) ise
    if (icon && icon.classList.contains("fa-times-circle")) {
      // Yanlış sayısını 1 artır
      wrongCount++;
    }
    // Eğer icon bir doğru simgesi (fa-check-circle) ise
    else if (icon && icon.classList.contains("fa-check-circle")) {
      // Doğru sayısını 1 artır
      correctCount++;
    }
  });

  // Doğru ve yanlış sayıları HTML'e ekleyin
  document.getElementById("success-count").textContent = correctCount;
  document.getElementById("error-count").textContent = wrongCount;

  // Doğru ve yanlış sayıları al
  var successCount = parseInt(
    document.getElementById("success-count").innerText
  );
  var errorCount = parseInt(document.getElementById("error-count").innerText);

  // Toplam soru sayısını bul
  var totalCount = successCount + errorCount;

  // Yüzdelik dilimi hesapla
  var successPercentage = (successCount / totalCount) * 100;

  // Chart.js ile yüzdelik dilim grafiği oluştur
  var ctx = document.getElementById("percentageChart").getContext("2d");

  var myChart = new Chart(ctx, {
    type: "doughnut", // Daire grafiği türü
    data: {
      labels: ["Doğru", "Yanlış"],
      datasets: [
        {
          data: [successPercentage, 100 - successPercentage],
          backgroundColor: ["#28E98C", "#F91942"],
        },
      ],
    },
    options: {
      plugins: {
        legend: {
          display: true,
          position: "bottom", // Etiketleri sağ alt köşeye yerleştirmek için
          labels: {
            fontColor: "black", // Etiket renkleri
          },
        },
      },
    },
  });
});
