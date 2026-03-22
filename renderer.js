const { spawn } = require('child_process');

// 1. VERİLER (Görselleriyle Birlikte)
const programListesi = [
    {
        "ad": "Google Chrome",
        "id": "Google.Chrome",
        "kategori": "Tarayıcı",
        "tur": "tekli",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/Google_Chrome_icon_%28February_2022%29.svg/768px-Google_Chrome_icon_%28February_2022%29.svg.png"
    },
    {
        "ad": "Visual Studio Code",
        "id": "Microsoft.VisualStudioCode",
        "kategori": "Geliştirme",
        "tur": "paket",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Visual_Studio_Code_1.35_icon.svg/512px-Visual_Studio_Code_1.35_icon.svg.png",
        "alt_paketler": [
            { "ad": "Python Uzantısı", "id": "Ms-Python.Python" },
            { "ad": "C/C++ Uzantısı", "id": "Ms-Vscode.Cpptools" },
            { "ad": "MinGW (Derleyici)", "id": "MinimalistGNUforWindows.MinGW" }
        ]
    },
    {
        "ad": "Steam",
        "id": "Valve.Steam",
        "kategori": "Oyun",
        "tur": "tekli",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Steam_icon_logo.svg/512px-Steam_icon_logo.svg.png"
    },
    {
        "ad": "Discord",
        "id": "Discord.Discord",
        "kategori": "İletişim",
        "tur": "tekli",
        "image": "https://upload.wikimedia.org/wikipedia/fr/thumb/4/4f/Discord_Logo_sans_texte.svg/1024px-Discord_Logo_sans_texte.svg.png"
    },
    {
        "ad": "Node.js (LTS)",
        "id": "OpenJS.NodeJS.LTS",
        "kategori": "Geliştirme",
        "tur": "tekli",
        "image": "https://cdn.iconscout.com/icon/free/png-256/free-node-js-1174925.png"
    },
    {
        "ad": "Spotify",
        "id": "Spotify.Spotify",
        "kategori": "Eğlence",
        "tur": "tekli",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Spotify_logo_without_text.svg/1024px-Spotify_logo_without_text.svg.png"
    },
    {
        "ad": "VLC Player",
        "id": "VideoLAN.VLC",
        "kategori": "Eğlence",
        "tur": "tekli",
        "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/VLC_Icon.svg/512px-VLC_Icon.svg.png"
    },
    {
        "ad": "7-Zip",
        "id": "7zip.7zip",
        "kategori": "Araçlar",
        "tur": "tekli",
        // Sağlam GitHub Raw Linki
        "image": "https://raw.githubusercontent.com/walkxcode/dashboard-icons/main/png/7zip.png"
    }
];

// 2. ELEMENT SEÇİMLERİ
try {
    const listeKutusu = document.getElementById('liste-kutusu');
    const btnBaslat = document.getElementById('btn-baslat');
    const aramaKutusu = document.getElementById('arama-kutusu'); 
    const kategoriButonlari = document.querySelectorAll('.kat-btn');
    const progressContainer = document.getElementById('progress-container');
    const durumYazisi = document.getElementById('durum-yazisi');
    const barIc = document.getElementById('bar-ic');
    const modAnahtari = document.getElementById('mod-anahtari');

    let secilenProgramIDleri = new Set(); 
    let aktifMod = "kur"; 

    // --- LİSTE OLUŞTURUCU ---
    function listeyiOlustur(filtreKelimesi = "", filtreKategori = "Tümü") {
        if(!listeKutusu) return;
        listeKutusu.innerHTML = ""; 

        programListesi.forEach((program) => {
            const kelimeUyumu = program.ad.toLowerCase().includes(filtreKelimesi.toLowerCase());
            const kategoriUyumu = (filtreKategori === "Tümü") || (program.kategori === filtreKategori);

            if (kelimeUyumu && kategoriUyumu) {
                
                const kapsayici = document.createElement('div');
                kapsayici.className = 'program-kapsayici';
                
                const renkNo = Math.floor(Math.random() * 4) + 1; 
                kapsayici.classList.add(`renk-${renkNo}`);

                if(program.image) {
                    kapsayici.style.setProperty('--bg-image', `url('${program.image}')`);
                }

                const satir = document.createElement('div');
                satir.className = 'program-satiri';

                const anaKutu = document.createElement('input');
                anaKutu.type = 'checkbox';
                anaKutu.id = program.id;
                if (secilenProgramIDleri.has(program.id)) anaKutu.checked = true;

                const etiket = document.createElement('label');
                etiket.htmlFor = program.id;
                etiket.innerHTML = `<strong>${program.ad}</strong> <span>${program.kategori}</span>`;
                
                satir.appendChild(anaKutu);
                satir.appendChild(etiket);
                kapsayici.appendChild(satir);

                if (program.alt_paketler && program.alt_paketler.length > 0) {
                    const altMenu = document.createElement('div');
                    altMenu.className = 'alt-menu';
                    altMenu.style.display = 'none';

                    if (secilenProgramIDleri.has(program.id)) altMenu.style.display = 'block';

                    program.alt_paketler.forEach(alt => {
                        const altSatir = document.createElement('div');
                        altSatir.className = 'alt-satir'; 
                        altSatir.style.display = "flex";
                        altSatir.style.alignItems = "center";
                        altSatir.style.marginTop = "5px";
                        
                        const altKutu = document.createElement('input');
                        altKutu.type = 'checkbox';
                        altKutu.id = alt.id;
                        altKutu.className = 'alt-checkbox';
                        altKutu.style.width = "18px";
                        altKutu.style.height = "18px";
                        
                        if (secilenProgramIDleri.has(alt.id)) altKutu.checked = true;

                        altKutu.addEventListener('change', (e) => {
                            if(e.target.checked) secilenProgramIDleri.add(alt.id);
                            else secilenProgramIDleri.delete(alt.id);
                            guncelleButon();
                        });

                        const altEtiket = document.createElement('label');
                        altEtiket.htmlFor = alt.id;
                        altEtiket.innerText = "↳ " + alt.ad;
                        altEtiket.style.color = "#ccc";
                        altEtiket.style.marginLeft = "10px";
                        altEtiket.style.fontSize = "13px";
                        
                        altSatir.appendChild(altKutu);
                        altSatir.appendChild(altEtiket);
                        altMenu.appendChild(altSatir);
                    });
                    kapsayici.appendChild(altMenu);

                    anaKutu.addEventListener('change', (e) => {
                        if (e.target.checked) {
                            secilenProgramIDleri.add(program.id);
                            altMenu.style.display = 'block';
                        } else {
                            secilenProgramIDleri.delete(program.id);
                            altMenu.style.display = 'none';
                            const altKutular = altMenu.querySelectorAll('.alt-checkbox');
                            altKutular.forEach(k => { k.checked = false; secilenProgramIDleri.delete(k.id); });
                        }
                        guncelleButon();
                    });
                } else {
                    anaKutu.addEventListener('change', (e) => {
                        if(e.target.checked) secilenProgramIDleri.add(program.id);
                        else secilenProgramIDleri.delete(program.id);
                        guncelleButon();
                    });
                }
                listeKutusu.appendChild(kapsayici);
            }
        });
    }

    function guncelleButon() {
        const sayi = secilenProgramIDleri.size;
        const btn = document.getElementById('btn-baslat');
        if (aktifMod === "kur") {
            btn.innerText = `SEÇİLENLERİ KUR (${sayi})`;
            btn.style.backgroundColor = "#00f2ff"; 
            btn.style.color = "#000";
        } else {
            btn.innerText = `SEÇİLENLERİ KALDIR (${sayi})`;
            btn.style.backgroundColor = "#ff006e"; 
            btn.style.color = "#fff";
        }
    }

    if(modAnahtari) {
        modAnahtari.addEventListener('change', (e) => {
            if (e.target.checked) {
                aktifMod = "kaldir";
            } else {
                aktifMod = "kur";
            }
            guncelleButon();
        });
    }

    if(aramaKutusu) {
        aramaKutusu.addEventListener('input', (e) => {
            const aktifKategori = document.querySelector('.kat-btn.aktif')?.dataset.kat || "Tümü";
            listeyiOlustur(e.target.value, aktifKategori);
        });
    }

    kategoriButonlari.forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('.kat-btn.aktif')?.classList.remove('aktif');
            btn.classList.add('aktif');
            const aramaDegeri = aramaKutusu ? aramaKutusu.value : "";
            listeyiOlustur(aramaDegeri, btn.dataset.kat);
        });
    });

    if(btnBaslat) {
        btnBaslat.addEventListener('click', () => {
            if (secilenProgramIDleri.size === 0) {
                alert("Lütfen en az bir program seçin!");
                return;
            }
            let islemListesi = Array.from(secilenProgramIDleri).map(id => { return { id: id, ad: id }; });
            btnBaslat.disabled = true;
            btnBaslat.innerText = (aktifMod === "kur") ? "Kurulum Başladı..." : "Kaldırma Başladı...";
            if(progressContainer) progressContainer.style.display = 'block'; 
            
            siradakiIslemiYap(islemListesi, 0);
        });
    }

    function siradakiIslemiYap(kuyruk, sira) {
        if (sira >= kuyruk.length) {
            if(durumYazisi) durumYazisi.innerText = "Tüm işlemler tamamlandı!";
            btnBaslat.innerText = "İŞLEM TAMAM";
            btnBaslat.style.backgroundColor = "#00ff88"; 
            btnBaslat.style.color = "#000";
            if(barIc) barIc.style.backgroundColor = "#00ff88";
            btnBaslat.disabled = false;
            return;
        }
        const aktif = kuyruk[sira];
        const islemAdi = (aktifMod === "kur") ? "Kuruluyor" : "Kaldırılıyor";
        if(durumYazisi) durumYazisi.innerText = `${islemAdi}: ${aktif.id} (${sira + 1}/${kuyruk.length})`;
        
        const yuzde = (sira / kuyruk.length) * 100;
        if(barIc) barIc.style.width = yuzde + "%";

        const islem = spawn('backend.exe', [aktif.id, aktifMod]);
        
        islem.on('close', (code) => {
            if(barIc) barIc.style.width = ((sira + 1) / kuyruk.length) * 100 + "%";
            siradakiIslemiYap(kuyruk, sira + 1);
        });
    }

    listeyiOlustur();

} catch (err) {
    alert("JAVASCRIPT HATASI: " + err.message);
}