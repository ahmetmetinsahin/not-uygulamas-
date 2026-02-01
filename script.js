let todos = [];

// DOM Elementlerini seç
const notInput = document.querySelector("#notInput");
const kaydetBtn = document.querySelector("#kaydetBtn");
const silBtn = document.querySelector("#silBtn");
const mesaj = document.querySelector("#mesaj");
const notlarListesi = document.querySelector("#notlarListesi");

window.addEventListener("DOMContentLoaded", function(){
    notlariGoster();
});

//! Yardımcı Fonksiyon
// Notları local'den al
function notlariAl(){
   const notlarJSON = localStorage.getItem("notlar-listesi");
    // Eğerki not varsa o notları getir yoksa boş bir array oluştur.
    if(notlarJSON){
        return JSON.parse(notlarJSON)
    }else{
        return []
    }
};

// Notları local storageye kaydet
function notlariKaydet(notlar){
    localStorage.setItem("notlar-listesi", JSON.stringify(notlar));
    console.log("Notlar kaydedildi");
}

// Dinamik mesaj oluşturma
function mesajGoster(metin,tip){
    mesaj.textContent = metin;
    mesaj.className = "mesaj " + tip;

    setTimeout(() => {
        mesaj.textContent = "";
        mesaj.className = "mesaj";
    }, 3000);
}

// ! Ana fonksiyonlar
function notlariGoster(){
    const notlar = notlariAl();

    if(notlar.length == 0){
        notlarListesi.innerHTML = `<div class="mesaj bos">Henüz not eklemediniz!</div>`
        return;
    }

    notlarListesi.innerHTML = "";
    notlar.reverse().forEach((not,index)=>{
        const notKarti = document.createElement("div");
        notKarti.className = "not-karti";

        notKarti.innerHTML = `
            <div class="not-karti">${not.metin}</div>
            <div class="not-bilgi">
                <span class="not-tarih">${not.tarih}</span>
                <button class="not-sil-btn">Sil</button>
            </div>
        `

        notlarListesi.appendChild(notKarti);
    })    
}

// ! Yeni not ekleme işlemi
kaydetBtn.addEventListener("click", function(){
    const notMetni = notInput.value.trim();

    if(notMetni != ""){
        const notlar = notlariAl();

        // Yeni bir not objesi oluştur.
        const yeniNot = {
            id : Date.now(),
            metin : notMetni,
            tarih : new Date().toLocaleString("tr-TR"),
        }

        notlar.push(yeniNot);
        notInput.value = "";
        notlariKaydet(notlar);
        notlariGoster();
        mesajGoster("Not başarıyla eklendi","basarili");
    }else{
        mesajGoster("Bir not yazınız", "uyari");
    }
})


// Tıkladığım elemanı silmesi için;
function notSil(id){
    const notlar = notlariAl();

    // Id değeri eşleşmeyen notları döndür
    const yeniNotlar = notlar.filter((not)=>{
        return not.id != id
    })

    // console.log(yeniNotlar);
    // Güncellenmiş listeyi kaydedelim
    notlariKaydet(yeniNotlar)
    notlariGoster();
    mesajGoster("Not silindi", "basarili");
}

// Hepsini temizle butonuna bastığımda tüm görevleri silmesi için;
silBtn.addEventListener("click", ()=>{
    let onay = confirm("Tüm notları silmek istediğinize emin misiniz?");
    if(onay){
        localStorage.removeItem("notlar-listesi");

        notlariGoster();
        mesajGoster("Tüm notlar silindi", "basarili");
    }
})
