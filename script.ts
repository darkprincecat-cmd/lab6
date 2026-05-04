document.addEventListener("DOMContentLoaded", () => {

    const katalog = document.querySelector('.card') as HTMLElement;
    
    async function zavantazhytyTovary(): Promise<void> {
        try {
            katalog.innerHTML = '<p style="text-align: center; width: 100%;">Завантаження товарів...</p>';

     const vidpovid = await fetch('https://fakestoreapi.com/products');

            if (!vidpovid.ok) {
                throw new Error(`Помилка сервера: ${vidpovid.status}`);
            }

            const tovary: any[] = await vidpovid.json();
            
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

        } catch (pomylka: any) {
            console.error("Bida z fetch:", pomylka);
            katalog.innerHTML = `<p style="color: red; text-align: center; width: 100%;">Не вдалося завантажити товари: ${pomylka.message}</p>`;
        }
    }

    zavantazhytyTovary();

    const poshukPK = document.getElementById('desktop-search') as HTMLInputElement | null;
    const poshukMob = document.getElementById('mobile-search') as HTMLInputElement | null;
    const textPoshuku = document.getElementById('search-result-text');

    function shukatyTovar(zapyt: string): void {
        const malyyZapyt = zapyt.toLowerCase().trim();
        const vsiTovary = document.querySelectorAll('.card-tovar');

        vsiTovary.forEach(odynTovar => {
            const element = odynTovar as HTMLElement;
            const nazvaElement = element.querySelector('.card-tovar-text') as HTMLElement | null;
            if (nazvaElement) {
                const nazva = nazvaElement.innerText.toLowerCase();
                if (nazva.includes(malyyZapyt)) {
                    element.style.display = 'flex';
                } else {
                    element.style.display = 'none';
                }
            }
        });

        if (textPoshuku) {
            textPoshuku.innerText = zapyt === '' ? 'всі товари' : zapyt;
        }
    }

    if (poshukPK) poshukPK.addEventListener('input', (e) => shukatyTovar((e.target as HTMLInputElement).value));
    if (poshukMob) poshukMob.addEventListener('input', (e) => shukatyTovar((e.target as HTMLInputElement).value));

    const lichylnyk = document.getElementById('cart-counter');
    let skilkyVKoshyku: number = 0;

    katalog.addEventListener('click', (podia: MouseEvent) => {
        const target = podia.target as HTMLElement;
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


    const knopkaVhodu = document.getElementById('btn-login') as HTMLButtonElement | null;

    if (knopkaVhodu) {
        knopkaVhodu.addEventListener('click', async (e: Event) => {
            e.preventDefault(); 
            
            const poleLogin = document.getElementById('login-username') as HTMLInputElement | null;
            const poleParol = document.getElementById('login-password') as HTMLInputElement | null;
            
            if(!poleLogin || !poleParol) return;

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

                } catch (pomylkaVhodu: any) {
                    console.error(pomylkaVhodu);
                    alert(`Сталася помилка при вході: ${pomylkaVhodu.message}`);
                } finally {
                    knopkaVhodu.innerText = "Увійти";
                    knopkaVhodu.disabled = false;
                }
            } else {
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
                const elementGrupa = grupa as HTMLElement;
                elementGrupa.style.opacity = elementGrupa.style.opacity === '1' ? '0' : '1';
                elementGrupa.style.display = elementGrupa.style.display === 'block' ? 'none' : 'block';
            });
        });
    }

    const cinaMax = document.getElementById('price-max') as HTMLInputElement | null;
    const povzunokCiny = document.getElementById('price-slider') as HTMLInputElement | null;

    if (povzunokCiny && cinaMax) {
        povzunokCiny.addEventListener('input', (e: Event) => {
            cinaMax.value = (e.target as HTMLInputElement).value;
        });

        cinaMax.addEventListener('input', (e: Event) => {
            povzunokCiny.value = (e.target as HTMLInputElement).value;
        });
    }
});