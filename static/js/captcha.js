// Sayfa yüklendiğinde rastgele bir 4 haneli sayı oluştur
var randomCaptcha = Math.floor(Math.random() * 9000) + 1000;
document.getElementById("random-number").textContent = randomCaptcha;

// Basit doğrulama işlemi ve URL kontrolü
function validateForm() {
  var captchaInput = document.getElementById("captcha").value;
  var urlInput = document.getElementById("url").value;

  if (urlInput.includes("digitaleksper.com/seo-analiz")) {
    // URL bu kısmı içeriyorsa, formu gönderme
    showToast("Bu URL'ye form gönderemezsiniz.");
    return false;
  } else if (captchaInput == randomCaptcha) {
    // Doğrulama başarılı, formu gönder
    return true;
  } else {
    // Doğrulama başarısız, kullanıcıya hata mesajını toast olarak göster
    showToast("Güvenlik kodu yanlış, lütfen tekrar deneyin.");
    return false;
  }
}

// Bootstrap Toast gösterme fonksiyonu
function showToast(message) {
  var toastElement = new bootstrap.Toast(document.querySelector(".toast"));
  document.getElementById("toast-message").textContent = message;
  toastElement.show();
}
