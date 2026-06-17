// BİM Projesi İletişim Formu Doğrulama Fonksiyonu
function mesajgonder() {
    // Formdaki input ve textarea değerlerini alıyoruz ve boşlukları temizliyoruz
    var adsoyad = document.getElementById("adsoyad").value.trim();
    var eposta = document.getElementById("eposta").value.trim();
    var mesaj = document.getElementById("mesaj").value.trim();

    // Hata kontrolü: Alanlardan herhangi biri boşsa
    if (adsoyad === "" || eposta === "" || mesaj === "") {
        alert("Lütfen tüm alanları doldurunuz!");
        return false; // Formun gönderilmesini ve sayfanın yenilenmesini kesin olarak engeller
    } else {
        // Tüm alanlar doluysa başarı mesajı gösterilir
        alert("Mesajınız başarıyla gönderildi!");
        
        // Kullanıcı deneyimi için form alanlarını temizliyoruz
        document.getElementById("adsoyad").value = "";
        document.getElementById("eposta").value = "";
        document.getElementById("mesaj").value = "";
        
        return false; // Sayfa aniden yenilenip mesaj kaybolmasın diye yine false dönüyoruz
    }
}