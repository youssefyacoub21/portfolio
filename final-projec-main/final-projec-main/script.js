document.addEventListener("DOMContentLoaded", () => {
  const mainImg = document.querySelector(".main-image img");
  const thumbnails = document.querySelectorAll(".thumbnail-list img");

  thumbnails.forEach((thumb) => {
    thumb.addEventListener("click", function () {
      mainImg.src = this.src;

      thumbnails.forEach((t) => t.classList.remove("active"));
      this.classList.add("active");
    });
  });

  const heartBtns = document.querySelectorAll(".fav-btn, .heart-icon");

  heartBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const icon = this.querySelector("i");
      if (icon.classList.contains("fa-regular")) {
        icon.classList.remove("fa-regular");
        icon.classList.add("fa-solid");
        icon.style.color = "#e63946"; 
      } else {
        icon.classList.remove("fa-solid");
        icon.classList.add("fa-regular");
        icon.style.color = "";
      }
    });
  });
  const agentBtn = document.querySelector(".btn-agent");
  if (agentBtn) {
    agentBtn.addEventListener("click", () => {
      alert("thank you for reaching out! the agent will get back to you as soon as possible");
    });
  }
});




 

document.addEventListener('DOMContentLoaded', () => {

    // 1️⃣ القائمة الجانبية (Mobile Menu) والوضع المظلم (Dark Mode)
    const menu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    if (menu && navLinks) {
        menu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    const themeToggleBtn = document.getElementById('theme-toggle');
    if (themeToggleBtn) {
        const themeIcon = themeToggleBtn.querySelector('i');
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        if (themeIcon) updateToggleIcon(savedTheme, themeIcon);

        themeToggleBtn.addEventListener('click', () => {
            let currentTheme = document.documentElement.getAttribute('data-theme');
            let newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            if (themeIcon) updateToggleIcon(newTheme, themeIcon);
        });
    }

    function updateToggleIcon(theme, icon) {
        icon.className = theme === 'dark' ? 'fa-solid fa-sun' : 'fa-solid fa-moon';
    }

    // 2️⃣ إضافة العناصر للمفضلة عند الضغط على أزرار القلوب في الصفحة الرئيسية
    const heartButtons = document.querySelectorAll('.featured-section .heart-btn');
    heartButtons.forEach((button, index) => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            const isLoggedIn = localStorage.getItem('isLoggedIn');

            if (isLoggedIn === 'true') {
                const card = button.closest('.property-card');
                if (card) {
                    // استخراج رابط الخلفية من الـ CSS المباشر أو أخذ رابط افتراضي
                    const imgDiv = card.querySelector('.mock-card-img');
                    let bgImage = '';
                    if (imgDiv) {
                        const computedStyle = window.getComputedStyle(imgDiv);
                        bgImage = computedStyle.backgroundImage.replace(/url\((['"]?)(.*?)\1\)/, '$2');
                    }

                    const product = {
                        id: 'item-' + index,
                        title: card.querySelector('h3')?.innerText || 'Eco Home',
                        price: card.querySelector('.price')?.innerText || '',
                        location: card.querySelector('.location')?.innerText || '',
                        image: bgImage || 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600'
                    };
                    addToFavorites(product);
                }
                window.location.href = 'fav.html';
            } else {
                alert('frist regist');
                window.location.href = 'contact.html';
            }
        });
    });

    // 3️⃣ تسجيل الدخول من صفحة Contact
    const contactForm = document.querySelector('.contact .right form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            localStorage.setItem('isLoggedIn', 'true');
            
            //   localStorage.removeItem('isLoggedIn');
            window.location.href = 'fav.html';
        });
    }

    // 4️⃣ زر مسح كل المفضلات في صفحة fav.html
    const clearBtn = document.getElementById('clear-btn');
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            localStorage.removeItem('myFavorites');
            renderFavoriteCards();
        });
    }

    // 5️⃣ عرض المفضلات عند فتح صفحة fav.html
    renderFavoriteCards();
});

// --- وظائف مساعدة للمفضلة ---

function addToFavorites(product) {
    let favorites = JSON.parse(localStorage.getItem('myFavorites')) || [];
    const exists = favorites.some(item => item.title === product.title);
    if (!exists) {
        favorites.push(product);
        localStorage.setItem('myFavorites', JSON.stringify(favorites));
    }
}

function renderFavoriteCards() {
    // استهداف العنصر بـ ID الموجود في صفحة fav.html الخاصة بك
    const favContainer = document.getElementById('cards-grid');
    if (!favContainer) return;

    let favorites = JSON.parse(localStorage.getItem('myFavorites')) || [];

    if (favorites.length === 0) {
        favContainer.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 40px;">
                <h3>There are no items added to favorites yet.</h3>
            </div>`;
        return;
    }

    favContainer.innerHTML = '';

    favorites.forEach(item => {
        const cardHTML = `
            <div class="property-card">
                <div class="card-img">
                    <img src="${item.image}" alt="${item.title}" style="width:100%; height:100%; object-fit:cover;" />
                    <button class="heart-btn" onclick="removeFromFavorites('${item.id}')">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
                <div class="card-info">
                    <h3>${item.title}</h3>
                    <p class="location">${item.location}</p>
                    <div class="price">${item.price}</div>
                </div>
            </div>
        `;
        favContainer.innerHTML += cardHTML;
    });
}

function removeFromFavorites(id) {
    let favorites = JSON.parse(localStorage.getItem('myFavorites')) || [];
    favorites = favorites.filter(item => item.id !== id);
    localStorage.setItem('myFavorites', JSON.stringify(favorites));
    renderFavoriteCards();
}







let currentPage = 1;
const cardsPerPage = 3; // عدد الكروت في كل صفحة

function addFavorite(button) {
    button.classList.toggle("active");
    if (button.classList.contains("active")) {
        button.innerHTML = "♥";
    } else {
        button.innerHTML = "♡";
    }
}

function filterProperties() {
    let type = document.getElementById("typeFilter").value;
    let price = document.getElementById("priceFilter").value;
    let beds = document.getElementById("bedFilter").value;
    let cards = document.querySelectorAll(".cards .card");
    
    cards.forEach(function(card) {
        let cardType = card.dataset.type;
        let cardPrice = card.dataset.price;
        let cardBed = card.dataset.bed;
        
        let typeMatch = (type === "all" || type === cardType);
        let priceMatch = (price === "all" || price === cardPrice);
        let bedMatch = (beds === "all") || (beds === "3" ? Number(cardBed) >= 3 : Number(cardBed) === Number(beds));
        
        if (typeMatch && priceMatch && bedMatch) {
            card.dataset.filtered = "true";
        } else {
            card.dataset.filtered = "false";
        }
    });

    goToPage(1);
}

function displayCards() {
    const cards = Array.from(document.querySelectorAll('.cards .card'));
    if (cards.length === 0) return;

    const visibleCards = cards.filter(card => card.dataset.filtered !== "false");
    const totalPages = Math.ceil(visibleCards.length / cardsPerPage) || 1;

    // إخفاء جميع الكروت
    cards.forEach(card => card.style.display = 'none');

    // إظهار كروت الصفحة الحالية
    const startIndex = (currentPage - 1) * cardsPerPage;
    const endIndex = startIndex + cardsPerPage;

    visibleCards.slice(startIndex, endIndex).forEach(card => {
        card.style.display = 'block';
    });

    // تحديث الأزرار الرقمية
    document.querySelectorAll('.page-num').forEach(btn => {
        let pageNum = parseInt(btn.dataset.page);
        if (pageNum === currentPage) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }

        if (pageNum > totalPages) {
            btn.style.display = 'none';
        } else {
            btn.style.display = 'inline-flex';
        }
    });

    // تحديث أزرار الأسهم والتأكد من وجودها أولاً لتجنب الأخطاء
    const prevBtn = document.getElementById('prevBtn');
    const firstBtn = document.getElementById('firstBtn');
    const nextBtn = document.getElementById('nextBtn');
    const lastBtn = document.getElementById('lastBtn');

    if (prevBtn) prevBtn.disabled = (currentPage === 1);
    if (firstBtn) firstBtn.disabled = (currentPage === 1);
    if (nextBtn) nextBtn.disabled = (currentPage >= totalPages);
    if (lastBtn) lastBtn.disabled = (currentPage >= totalPages);
}

function goToPage(page) {
    const cards = Array.from(document.querySelectorAll('.cards .card'));
    const visibleCards = cards.filter(card => card.dataset.filtered !== "false");
    const totalPages = Math.ceil(visibleCards.length / cardsPerPage) || 1;

    if (page < 1 || page > totalPages) return;
    currentPage = page;
    displayCards();
}

// تهيئة الأحداث عند تحميل الصفحة
document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll('.cards .card');
    if (cards.length === 0) return; // الخروج إذا لم نكن في صفحة العقارات

    cards.forEach(card => card.dataset.filtered = "true");

    document.querySelectorAll('.page-num').forEach(btn => {
        btn.addEventListener('click', (e) => {
            goToPage(parseInt(e.target.dataset.page));
        });
    });

    const firstBtn = document.getElementById('firstBtn');
    const lastBtn = document.getElementById('lastBtn');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');

    if (firstBtn) firstBtn.addEventListener('click', () => goToPage(1));
    if (lastBtn) lastBtn.addEventListener('click', () => {
        const visibleCards = Array.from(cards).filter(card => card.dataset.filtered !== "false");
        const totalPages = Math.ceil(visibleCards.length / cardsPerPage) || 1;
        goToPage(totalPages);
    });
    if (prevBtn) prevBtn.addEventListener('click', () => goToPage(currentPage - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goToPage(currentPage + 1));

    displayCards();
});