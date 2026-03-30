// Netflix benzeri arayüz için örnek veriler
const netflixData = [
    {
        kategori: "Aksiyon ve Macera",
        filmler: [
            { ad: "Mad Max: Fury Road", resim: "https://images.unsplash.com/photo-1534809027769-6201b17bffe3?auto=format&fit=crop&w=400&h=250&q=80" },
            { ad: "John Wick", resim: "https://images.unsplash.com/photo-1596727147705-611529ea4268?auto=format&fit=crop&w=400&h=250&q=80" },
            { ad: "Gladiator", resim: "https://images.unsplash.com/photo-1502444330042-d1a1ddf9bb5b?auto=format&fit=crop&w=400&h=250&q=80" },
            { ad: "Mission Impossible", resim: "https://images.unsplash.com/photo-1456082902841-3335000c3000?auto=format&fit=crop&w=400&h=250&q=80" }
        ]
    },
    {
        kategori: "Bilim Kurgu Uzay",
        filmler: [
            { ad: "Interstellar", resim: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&h=250&q=80" },
            { ad: "The Matrix", resim: "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=400&h=250&q=80" },
            { ad: "Inception", resim: "https://images.unsplash.com/photo-1506443432602-ac2fc304ce68?auto=format&fit=crop&w=400&h=250&q=80" },
            { ad: "Dune", resim: "https://images.unsplash.com/photo-1501166222995-ff04c10c9da1?auto=format&fit=crop&w=400&h=250&q=80" }
        ]
    },
    {
        kategori: "Komedi",
        filmler: [
            { ad: "Superbad", resim: "https://images.unsplash.com/photo-1543505298-90f93db71a06?auto=format&fit=crop&w=400&h=250&q=80" },
            { ad: "The Mask", resim: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&w=400&h=250&q=80" },
            { ad: "Hangover", resim: "https://images.unsplash.com/photo-1510526487847-191316b251a6?auto=format&fit=crop&w=400&h=250&q=80" },
            { ad: "Step Brothers", resim: "https://images.unsplash.com/photo-1533147670608-2a2f9776d3ac?auto=format&fit=crop&w=400&h=250&q=80" }
        ]
    }
];

const appContainer = document.getElementById("app");

// İç içe for döngüsü kullanımı
for (let i = 0; i < netflixData.length; i++) {
    const kategoriVerisi = netflixData[i];
    
    // Kategori için kapsayıcı satır oluşturma (DOM yapısı kullanımı)
    const categoryRow = document.createElement("div");
    categoryRow.classList.add("category-row");
    
    // Tür bilgisi (Kategori adı)
    const categoryTitle = document.createElement("div");
    categoryTitle.classList.add("category-title");
    categoryTitle.textContent = kategoriVerisi.kategori;
    categoryRow.appendChild(categoryTitle);
    
    // Filmler için yatay kaydırmalı liste alanı
    const movieList = document.createElement("div");
    movieList.classList.add("movie-list");
    
    // 2. Döngü: Kategori içindeki filmleri dönme
    for (let j = 0; j < kategoriVerisi.filmler.length; j++) {
        const filmVerisi = kategoriVerisi.filmler[j];
        
        // Film card yapısı
        const movieCard = document.createElement("div");
        movieCard.classList.add("movie-card");
        
        // Film görseli
        const imgEl = document.createElement("img");
        imgEl.src = filmVerisi.resim;
        imgEl.alt = filmVerisi.ad;
        
        // Film başlığı
        const titleEl = document.createElement("div");
        titleEl.classList.add("movie-title");
        titleEl.textContent = filmVerisi.ad;
        
        // Elemanları card içerisine ekleme
        movieCard.appendChild(imgEl);
        movieCard.appendChild(titleEl);
        
        // Card'ı film listesine ekleme
        movieList.appendChild(movieCard);
    }
    
    // Film listesini kategori satırına, listeyi de ana kapsayıcıya ekleme
    categoryRow.appendChild(movieList);
    appContainer.appendChild(categoryRow);
}
