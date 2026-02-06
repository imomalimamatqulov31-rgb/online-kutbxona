// Uzbek kitoblari ma'lumotlari
const booksData = [
    {
        id: 1,
        title: "O'tkan kunlar",
        author: "Abdulla Qodiriy",
        category: "badiiy",
        icon: "📖",
        description: "O'zbek adabiyotining cho'qqi asarlaridan biri"
    },
    {
        id: 2,
        title: "Mehrobdan chayon",
        author: "Abdulla Qodiriy",
        category: "badiiy",
        icon: "🦂",
        description: "Tarixiy-romantik asar"
    },
    {
        id: 3,
        title: "Yodgor",
        author: "Abdulla Qodiriy",
        category: "badiiy",
        icon: "💎",
        description: "Qisqa hikoyalar to'plami"
    },
    {
        id: 4,
        title: "Shaytanat",
        author: "Abdulla Qodiriy",
        category: "badiiy",
        icon: "😈",
        description: "Satirik asar"
    },
    {
        id: 5,
        title: "Bolalar dunyosi",
        author: "Abdulla Qodiriy",
        category: "bolalar",
        icon: "👶",
        description: "Bolalar uchun hikoyalar"
    },
    {
        id: 6,
        title: "O'zbekiston tarixi",
        author: "Olim Sharafiddinov",
        category: "tarix",
        icon: "📚",
        description: "Qadimgi davrlardan hozirgacha"
    },
    {
        id: 7,
        title: "Amir Temur",
        author: "Ibn Arabshoh",
        category: "tarix",
        icon: "⚔️",
        description: "Buyuk sarkardaning hayoti"
    },
    {
        id: 8,
        title: "Alpomish",
        author: "Xalq ertaklari",
        category: "badiiy",
        icon: "🦸",
        description: "O'zbek xalq dostoni"
    },
    {
        id: 9,
        title: "Kichkina ho'kiz",
        author: "Chingiz Aytmatov",
        category: "bolalar",
        icon: "🐄",
        description: "Bolalar uchun ertak"
    },
    {
        id: 10,
        title: "O'zbek tili darsligi",
        author: "Xabib Abdullayev",
        category: "darslik",
        icon: "📖",
        description: "5-sinf uchun darslik"
    },
    {
        id: 11,
        title: "Matematika",
        author: "To'lqin Qo'chqorov",
        category: "darslik",
        icon: "🔢",
        description: "6-sinf uchun darslik"
    },
    {
        id: 12,
        title: "Ona tili",
        author: "Gulnora Karimova",
        category: "darslik",
        icon: "✍️",
        description: "4-sinf uchun darslik"
    },
    {
        id: 13,
        title: "Mahmud Qoshg'ariy",
        author: "Rahmatulla Abdullayev",
        category: "tarix",
        icon: "👨‍🏫",
        description: "Buyuk olim hayoti"
    },
    {
        id: 14,
        title: "Mirzo Ulug'bek",
        author: "Alisher Navoiy",
        category: "tarix",
        icon: "🌟",
        description: "Buyuk astronom va shoir"
    },
    {
        id: 15,
        title: "Layli va Majnun",
        author: "Alisher Navoiy",
        category: "badiiy",
        icon: "💕",
        description: "Mashhur doston"
    },
    {
        id: 16,
        title: "Xamsa",
        author: "Alisher Navoiy",
        category: "badiiy",
        icon: "📚",
        description: "Besh doston to'plami"
    },
    {
        id: 17,
        title: "Farhod va Shirin",
        author: "Alisher Navoiy",
        category: "badiiy",
        icon: "🏔️",
        description: "Iskandar Zulqarnayn dostoni"
    },
    {
        id: 18,
        title: "Saddi Iskandariy",
        author: "Alisher Navoiy",
        category: "badiiy",
        icon: "🦁",
        description: "Iskandar haqida doston"
    },
    {
        id: 19,
        title: "Qizil qalpoqcha",
        author: "Jahon ertaklari",
        category: "bolalar",
        icon: "🔴",
        description: "Klassik ertak"
    },
    {
        id: 20,
        title: "Toshkent",
        author: "Olimjon Salimov",
        category: "tarix",
        icon: "🏙️",
        description: "Poytaxt tarixi"
    }
];

let currentFilter = 'all';
let filteredBooks = [...booksData];

// Sahifa yuklanganda kitoblarni ko'rsatish
document.addEventListener('DOMContentLoaded', function() {
    displayBooks(booksData);
    setupEventListeners();
    createScrollTopButton();
});

// Kitoblarni ko'rsatish funksiyasi
function displayBooks(books) {
    const booksGrid = document.getElementById('booksGrid');
    booksGrid.innerHTML = '';
    
    books.forEach(book => {
        const bookCard = createBookCard(book);
        booksGrid.appendChild(bookCard);
    });
    
    if (books.length === 0) {
        booksGrid.innerHTML = '<p style="text-align: center; font-size: 1.2rem; color: #666;">Kitoblar topilmadi</p>';
    }
}

// Kitob kartochkasini yaratish
function createBookCard(book) {
    const card = document.createElement('div');
    card.className = 'book-card';
    card.innerHTML = `
        <div class="book-cover">
            <span>${book.icon}</span>
        </div>
        <div class="book-info">
            <h3 class="book-title">${book.title}</h3>
            <p class="book-author">Muallif: ${book.author}</p>
            <span class="book-category">${getCategoryName(book.category)}</span>
            <p style="color: #666; font-size: 0.9rem; margin-bottom: 1rem;">${book.description}</p>
            <button class="read-btn" onclick="readBook(${book.id})">O'qish</button>
        </div>
    `;
    return card;
}

// Kategoriya nomini olish
function getCategoryName(category) {
    const names = {
        'badiiy': 'Badiiy adabiyot',
        'tarix': 'Tarixiy kitoblar',
        'darslik': 'Darsliklar',
        'bolalar': 'Bolalar adabiyoti'
    };
    return names[category] || category;
}

// Barcha kitoblarni ko'rsatish
function showAllBooks() {
    currentFilter = 'all';
    filteredBooks = [...booksData];
    displayBooks(filteredBooks);
    updateFilterButtons('all');
}

// Kategoriya bo'yicha filtrlash
function filterByCategory(category) {
    currentFilter = category;
    filteredBooks = booksData.filter(book => book.category === category);
    displayBooks(filteredBooks);
    updateFilterButtons(category);
}

// Filtr tugmalarini yangilash
function updateFilterButtons(activeCategory) {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
        btn.classList.remove('active');
        if ((activeCategory === 'all' && btn.textContent === 'Barchasi') ||
            btn.textContent.toLowerCase().includes(activeCategory)) {
            btn.classList.add('active');
        }
    });
}

// Kitob qidirish
function searchBooks() {
    const searchInput = document.getElementById('searchInput');
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        displayBooks(currentFilter === 'all' ? booksData : filteredBooks);
        return;
    }
    
    const searchResults = booksData.filter(book => 
        book.title.toLowerCase().includes(searchTerm) ||
        book.author.toLowerCase().includes(searchTerm) ||
        book.description.toLowerCase().includes(searchTerm)
    );
    
    displayBooks(searchResults);
}

// Enter tugmasi bilan qidirish
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                searchBooks();
            }
        });
    }
});

// Kitob mazmunlari
const bookContents = {
    1: {
        title: "O'tkan kunlar",
        content: `
            <h3>BIRINCHI BO'LIM</h3>
            <p>Kunlar o'tdi, ular ketib bordi, qaytmaydigan bo'lib ketdilar. Hayotning shunday daqiqalari boradiki, ularni eslab qolish umrida azob-u qayg'uga to'la bo'ladi. Men bugun o'sha qayg'uli kunlardan birini eslayapman.</p>
            <p>Yoshligimda bir qiz bor edi. Uning ismi O'tkan edi. Uning go'zalligi haqida so'zlab tugatish mumkin emas edi. Uning qoshlari qora, ko'zlari chinordek edi. U kulganda butun dunyo quvonchga to'lar edi.</p>
            <p>Bir kuni men u bilan bog'da yurardim. Quyosh botayotgan edi, osmon qizil rangga bo'yalgan edi. U menga qarab kulib qo'ydi va shunday dedi: "Sen meni sevadimi?" Men unga javob berolmadim, chunki yuragim titrayotgan edi.</p>
            <h3>IKKINCHI BO'LIM</h3>
            <p>Vaqtlar o'tdi, bizning munosabatlarimiz o'zgardi. U boshqa yigitlarga uylanishni boshladi. Men esa uni har kuni kutardim, lekin u hech qachon qaytmadi.</p>
            <p>Bir kuni men uning to'yiga bordim. U oq kiyinda edi, juda chiroyli edi. U menga qarab emas, boshqa tomonga qarab turardi. Men shuncha qayg'urdimki, ko'zlarimdan yosh to'kildi.</p>
            <p>Endi u boshqa odamning xotini. Men esa yolg'iz qoldim. Lekin men uni hali ham sevaman. Uning xotirasi menga har doim hamroh bo'ladi.</p>
        `
    },
    2: {
        title: "Mehrobdan chayon",
        content: `
            <h3>BO'SHAQCHALIK DAVRI</h3>
            <p>Mehrobdan chayon chiqqanda, butun jannat qo'rqib ketadi. Bu ertak emas, bu haqiqat. Hayotda shunday lahzalar boradiki, ular sizni butunlay o'zgartirib yuboradi.</p>
            <p>Bobom menga hali yoshligimda shunday degan edi: "O'g'il, hayotda ikki narsaga ehtiyot bo'l - mehrobdan chiqadigan chayonga va insonning yomon niyatiga." Men o'sha paytda tushunmagan edim, lekin endi tushunyapman.</p>
            <p>Bir kuni masjidda namoz o'qiyotgan edim. Mehrob oldida o'tirgan edim. Birdan bir chayon chiqdi va menga tishladi. Men qo'rqib ketdim, lekin hech kimga aytmadim. Chunki ba'zi og'riqlarni o'zingiz yashashingiz kerak.</p>
            <h3>KATTALIK DAVRI</h3>
            <p>Yillar o'tdi. Men katta bo'ldim. Endi men o'sha chayon tishlagan joyini eslayman. U tishlagan joy hali ham og'riydi, lekin bu og'riq menga kuch beradi.</p>
            <p>Hayot shunday - ba'zida eng yaqinlaringiz sizga chayon kabi tishlaydi. Lekin siz ularni kechirishingiz kerak, chunki ular ham inson.</p>
            <p>Endi men o'z bolalarimga shunday deyman: "Hayotda chayonlardan qo'rqmang, chunki ular sizni kuchli qiladi. Aslida qo'rqingiz narsa - bu o'z yomonligingiz."</p>
        `
    },
    3: {
        title: "Yodgor",
        content: `
            <h3>YODGOR HAQIDA</h3>
            <p>Yodgor - bu esdalik, bu xotira. Har bir insonning o'z yodgorlari bor. Ba'zilari baxtli, ba'zilari qayg'uli. Lekin hammasi qimmatli.</p>
            <p>Mening birinchi yodgorim - bu onamning qo'li. U qo'li juda issiq va mehribon edi. Men kasal bo'lganimda, u mening boshimni ushlab, "O'g'il, yaxshi bo'larsan," der edi.</p>
            <p>Ikkinchi yodgorim - bu birinchi sevgim. U mening sinfdoshim edi. Uning qora ko'zlari bor edi. U menga bir marta tabassum qildi va men butun umrimga unutmadim.</p>
            <h3>YO'QOTILGAN YODGORLAR</h3>
            <p>Ba'zi yodgorlar yo'qoladi, lekin ular qalbda qolaveradi. Men bobomning ertaklarini unutdim, lekin uning ovozi hali ham qulog'imda.</p>
            <p>Yodgorlar - bu hayotning eng qimmatli xazinalari. Ularni asrang, chunki ular sizni har doim quvnatadi.</p>
        `
    },
    4: {
        title: "Shaytanat",
        content: `
            <h3>SHAYTONAT NIMA?</h3>
            <p>Shaytanat - bu yovuzlik, bu yomonlik. Lekin ba'zida shaytanat yaxshi narsalarga olib keladi. Bu qanday? Buni men tushuntirib beraman.</p>
            <p>Bir kuni men shaharda yurardim. Bir chol ko'rdim, u yiqilib tushdi. Men unga yordam berdim. U menga rahmat aytdi va shunday dedi: "Yigit, sen yaxshi insonsan."</p>
            <p>Keyin men bir yigit ko'rdim. U bir qizni aldadi. Men unga qarab: "Nima qilyapsan, bu yomon ish," dedim. U menga qarab kuldi: "Hayot shunday," dedi.</p>
            <h3>YAXSHILIK VA YOMONLIK</h3>
            <p>Hayotda yaxshilik va yomonlik birga yuradi. Ba'zida yomonlik yaxshilikka olib keladi. Ba'zida yaxshilik yomonlikka olib keladi.</p>
            <p>Asosiysi - bu o'zingizning qalbingiz. Agar qalbingiz toza bo'lsa, siz har doim to'g'ri yo'lni topsiz.</p>
        `
    },
    5: {
        title: "Bolalar dunyosi",
        content: `
            <h3>BOLALAR OLAMI</h3>
            <p>Bolalar dunyosi - bu sehrli dunyo. Bu dunyoda hamma narsa yaxshi, hamma nashr quvnoq. Bolalar hech qacham yig'ishmaydi, ular har doim kulishadi.</p>
            <p>Bir bola bor edi, uning ismi Ali edi. U har kuni bog'da o'ynardi. U qushlarga qarab kulardi, gularga qarab quvonardi.</p>
            <p>Bir kuni Ali bir topdim topdi. U topdimni ochdi va unda oltin tanga topdi. U tangani olib, kambag'allarga berdi.</p>
            <h3>BOLALARNING ORZULARI</h3>
            <p>Bolarning orzulari juda katta. Ular kosmonavt, doktor, o'qituvchi bo'lishni xohlashadi. Ularning orzulari hech qachon tugamaydi.</p>
            <p>Agar siz bolalaringizning orzularini qo'llab-quvvatlaysiz, ular katta bo'lganda muvaffaqiyatga erishadilar.</p>
        `
    }
};

let currentFontSize = 1.1;
let isNightMode = false;

// Kitobni o'qish
function readBook(bookId) {
    const book = booksData.find(b => b.id === bookId);
    const bookContent = bookContents[bookId];
    
    if (book && bookContent) {
        // Modalni ochish
        const modal = document.getElementById('bookModal');
        const modalTitle = document.getElementById('modalBookTitle');
        const modalAuthor = document.getElementById('modalBookAuthor');
        const modalCategory = document.getElementById('modalBookCategory');
        const bookContentDiv = document.getElementById('bookContent');
        
        modalTitle.textContent = book.title;
        modalAuthor.textContent = `Muallif: ${book.author}`;
        modalCategory.textContent = getCategoryName(book.category);
        bookContentDiv.innerHTML = bookContent.content;
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
        
        // Font o'lchamini tiklash
        currentFontSize = 1.1;
        bookContentDiv.style.fontSize = currentFontSize + 'rem';
        
        // Night mode ni tiklash
        isNightMode = false;
        document.body.classList.remove('night-mode');
    } else {
        // Agar kitob mazmuni bo'lmasa, demo versiya haqida xabar
        alert(`"${book.title}" kitobi hali tayyor emas.\n\nMuallif: ${book.author}\nKategoriya: ${getCategoryName(book.category)}\n\nTez orada ushbu kitobning to'liq matnini qo'shamiz!`);
    }
}

// Modalni yopish
function closeBookModal() {
    const modal = document.getElementById('bookModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Font o'lchamini o'zgartirish
function changeFontSize(change) {
    const bookContent = document.getElementById('bookContent');
    currentFontSize += change * 0.1;
    
    if (currentFontSize < 0.8) currentFontSize = 0.8;
    if (currentFontSize > 2.0) currentFontSize = 2.0;
    
    bookContent.style.fontSize = currentFontSize + 'rem';
}

// Night mode ni almashtirish
function toggleNightMode() {
    isNightMode = !isNightMode;
    if (isNightMode) {
        document.body.classList.add('night-mode');
    } else {
        document.body.classList.remove('night-mode');
    }
}

// Modal tashqarisiga bosilganda yopish
window.onclick = function(event) {
    const modal = document.getElementById('bookModal');
    if (event.target == modal) {
        closeBookModal();
    }
}

// ESC tugmasi bilan modalni yopish
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeBookModal();
    }
});

// Kitoblar bo'limiga o'tish
function scrollToBooks() {
    const booksSection = document.getElementById('kitoblar');
    if (booksSection) {
        booksSection.scrollIntoView({ behavior: 'smooth' });
    }
}

// Event listenerlarni o'rnatish
function setupEventListeners() {
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Search input real-time search
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener('input', function() {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                searchBooks();
            }, 300);
        });
    }
}

// Scroll to top button
function createScrollTopButton() {
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.className = 'scroll-top';
    scrollTopBtn.innerHTML = '↑';
    scrollTopBtn.onclick = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    document.body.appendChild(scrollTopBtn);
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });
}

// Animatsiyalar
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe book cards
    document.querySelectorAll('.book-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
    
    // Observe category cards
    document.querySelectorAll('.category-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Display books dan keyin animatsiyalarni qo'shish
const originalDisplayBooks = displayBooks;
displayBooks = function(books) {
    originalDisplayBooks(books);
    setTimeout(addScrollAnimations, 100);
};

// Statistika raqamlarini animatsiya qilish
function animateStats() {
    const stats = document.querySelectorAll('.stat-item h3');
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = target.textContent;
                const numericValue = parseInt(finalValue.replace(/\D/g, ''));
                let currentValue = 0;
                const increment = numericValue / 50;
                const timer = setInterval(() => {
                    currentValue += increment;
                    if (currentValue >= numericValue) {
                        target.textContent = finalValue;
                        clearInterval(timer);
                    } else {
                        target.textContent = Math.floor(currentValue) + finalValue.replace(/\d/g, '').replace(/\+/g, '');
                    }
                }, 30);
                observer.unobserve(target);
            }
        });
    });
    
    stats.forEach(stat => observer.observe(stat));
}

// Sahifa yuklanganda statistikani animatsiya qilish
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(animateStats, 500);
});
