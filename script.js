"use strict";
document.addEventListener("DOMContentLoaded", () => {
    const katalog = document.querySelector('.card');
    async function zavantazhytyTovary() {
        try {
            katalog.innerHTML = '<p style="text-align: center; width: 100%;">Завантаження товарів...</p>';
            const vidpovid = await fetch('https://fakestoreapi.com/products');
            if (!vidpovid.ok) {
                throw new Error(`Помилка сервера: ${vidpovid.status}`);
            }
            const tovary = await vidpovid.json();
            katalog.innerHTML = '';
            tovary.forEach(tovar => {
                const kartka = document.createElement('div');
                kartka.classList.add('card-tovar');
                kartka.innerHTML = `
                    <div class="card-tovar-img">
                        <img src="${tovar.image}" alt="${tovar.title}" width="100%" style="height: 150px; object-fit: contain;">
                    </div>
                    <div class="card-tovar-text">
                        ${tovar.title}
                    </div>
                    <div class="card-tovar-price">
                        ${Math.round(tovar.price * 40)} грн
                    </div>
                    <div class="dod-info">
                        <p>в наявності</p>
                        <button class="dod-info-koshik">
                            <img src="images/koshik.png" width="100%">
                            Додати в кошик
                        </button>
                        <button class="dod-info-izbran">
                            <img src="images/serce.png" width="100%">
                            в обрані
                        </button>
                    </div>
                `;
                katalog.appendChild(kartka);
            });
        }
        catch (pomylka) {
            console.error("Bida z fetch:", pomylka);
            katalog.innerHTML = `<p style="color: red; text-align: center; width: 100%;">Не вдалося завантажити товари: ${pomylka.message}</p>`;
        }
    }
    zavantazhytyTovary();
    const poshukPK = document.getElementById('desktop-search');
    const poshukMob = document.getElementById('mobile-search');
    const textPoshuku = document.getElementById('search-result-text');
    function shukatyTovar(zapyt) {
        const malyyZapyt = zapyt.toLowerCase().trim();
        const vsiTovary = document.querySelectorAll('.card-tovar');
        vsiTovary.forEach(odynTovar => {
            const element = odynTovar;
            const nazvaElement = element.querySelector('.card-tovar-text');
            if (nazvaElement) {
                const nazva = nazvaElement.innerText.toLowerCase();
                if (nazva.includes(malyyZapyt)) {
                    element.style.display = 'flex';
                }
                else {
                    element.style.display = 'none';
                }
            }
        });
        if (textPoshuku) {
            textPoshuku.innerText = zapyt === '' ? 'всі товари' : zapyt;
        }
    }
    if (poshukPK)
        poshukPK.addEventListener('input', (e) => shukatyTovar(e.target.value));
    if (poshukMob)
        poshukMob.addEventListener('input', (e) => shukatyTovar(e.target.value));
    const lichylnyk = document.getElementById('cart-counter');
    let skilkyVKoshyku = 0;
    katalog.addEventListener('click', (podia) => {
        const target = podia.target;
        if (target.closest('.dod-info-koshik')) {
            skilkyVKoshyku++;
            if (lichylnyk) {
                lichylnyk.innerText = skilkyVKoshyku.toString();
                lichylnyk.style.display = 'flex';
                alert('Товар додано до кошика');
                lichylnyk.style.transform = 'scale(1.3)';
                setTimeout(() => {
                    lichylnyk.style.transform = 'scale(1)';
                }, 200);
            }
        }
        if (target.closest('.dod-info-izbran')) {
            alert('Товар додано до обраного ❤️');
        }
    });
    const knopkaVhodu = document.getElementById('btn-login');
    if (knopkaVhodu) {
        knopkaVhodu.addEventListener('click', async (e) => {
            e.preventDefault();
            const poleLogin = document.getElementById('login-username');
            const poleParol = document.getElementById('login-password');
            if (!poleLogin || !poleParol)
                return;
            const login = poleLogin.value;
            const parol = poleParol.value;
            if (login && parol) {
                try {
                    knopkaVhodu.innerText = "Зачекайте...";
                    knopkaVhodu.disabled = true;
                    const vidpovidServera = await fetch('https://jsonplaceholder.typicode.com/posts', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json; charset=UTF-8',
                        },
                        body: JSON.stringify({
                            username: login,
                            password: parol
                        })
                    });
                    if (!vidpovidServera.ok) {
                        throw new Error('Помилка авторизації');
                    }
                    const rezultat = await vidpovidServera.json();
                    alert(`Вітаємо, ${login}! Вхід успішний. Відповідь сервера: ID сесії ${rezultat.id}`);
                    window.location.href = 'index.html';
                }
                catch (pomylkaVhodu) {
                    console.error(pomylkaVhodu);
                    alert(`Сталася помилка при вході: ${pomylkaVhodu.message}`);
                }
                finally {
                    knopkaVhodu.innerText = "Увійти";
                    knopkaVhodu.disabled = false;
                }
            }
            else {
                alert('Будь ласка, введіть ім\'я користувача та пароль.');
            }
        });
    }
    const knopkaFiltruMob = document.getElementById('mobile-filter-toggle');
    const bichaPanel = document.getElementById('sidebar');
    if (knopkaFiltruMob && bichaPanel) {
        knopkaFiltruMob.addEventListener('click', () => {
            bichaPanel.classList.toggle('active-mobile');
            const grupiFiltriv = bichaPanel.querySelectorAll('.filter-group');
            grupiFiltriv.forEach(grupa => {
                const elementGrupa = grupa;
                elementGrupa.style.opacity = elementGrupa.style.opacity === '1' ? '0' : '1';
                elementGrupa.style.display = elementGrupa.style.display === 'block' ? 'none' : 'block';
            });
        });
    }
    const cinaMax = document.getElementById('price-max');
    const povzunokCiny = document.getElementById('price-slider');
    if (povzunokCiny && cinaMax) {
        povzunokCiny.addEventListener('input', (e) => {
            cinaMax.value = e.target.value;
        });
        cinaMax.addEventListener('input', (e) => {
            povzunokCiny.value = e.target.value;
        });
    }
});
