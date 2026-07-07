const cards = document.querySelectorAll('.grid-item, .popular-article, .sidebar-article');
const tags = document.querySelectorAll('.tag-item');

// ============================================
// ПРЕЛОАДЕР - МОМЕНТАЛЬНОЕ ИСЧЕЗНОВЕНИЕ
// ============================================
document.body.style.overflow = 'hidden';

function hidePreloader() {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.remove();
        document.body.style.overflow = '';
    }
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hidePreloader);
} else {
    hidePreloader();
}

setTimeout(hidePreloader, 100);

// ============================================
// ОСНОВНЫЕ ФУНКЦИИ
// ============================================

function appearance(){
    cards.forEach(card=>{
        card.style.opacity = '0';
        card.style.transform = 'translateY(1.25rem)';
        card.style.transition = 'all 0.6s ease';
    })
}

function showCards() {
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 + index * 150);
    });
}

function setupCardHover() {
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
            this.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
            this.style.transition = 'all 0.3s ease';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });
}

function setupTagHover() {
    tags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.backgroundColor = '#1a73e8';
            this.style.color = '#ffffff';
            this.style.transition = 'all 0.3s ease';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.backgroundColor = '#f3f4f6';
            this.style.color = '#4b5563';
        });
    });
}

function setupBackToTop() {
    const btn = document.createElement('button');
    btn.innerHTML = '↑';
    btn.style.cssText = `
        position: fixed;
        bottom: 1.25rem;
        right: 1.25rem;
        width: 3.125rem;
        height: 3.125rem;
        border-radius: 50%;
        background: #ffffff;
        color: #1a73e8;
        border: 2px solid #1a73e8;
        font-size: 1.5rem;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        box-shadow: 0 4px 15px rgba(0,0,0,0.3);
        z-index: 1000;
    `;
    document.body.appendChild(btn);
    
    btn.addEventListener('mouseenter', function() {
        this.style.background = '#1a73e8';
        this.style.color = '#ffffff';
        this.style.transform = 'scale(1.1)';
    });
    
    btn.addEventListener('mouseleave', function() {
        this.style.background = '#ffffff';
        this.style.color = '#1a73e8';
        this.style.transform = 'scale(1)';
    });
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 400) {
            btn.style.opacity = '1';
            btn.style.visibility = 'visible';
        } else {
            btn.style.opacity = '0';
            btn.style.visibility = 'hidden';
        }
    });
    
    btn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

function setupSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

function setupSearch() {
    const searchIcon = document.querySelector('.icon-search');
    
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Поиск...';
    searchInput.style.cssText = `
        display: none;
        padding: 8px 15px;
        border: 2px solid #4A90E2;
        border-radius: 20px;
        outline: none;
        font-size: 14px;
        width: 180px;
        background: rgba(255,255,255,0.1);
        color: white;
        margin-right: 10px;
        transition: all 0.3s ease;
    `;
    
    function updateSearchSize() {
        if (window.innerWidth < 992) {
            searchInput.style.width = '100%';
            searchInput.style.marginRight = '0';
            searchInput.style.marginTop = '10px';
            searchInput.style.fontSize = '16px';
        } else {
            searchInput.style.width = '180px';
            searchInput.style.marginRight = '10px';
            searchInput.style.marginTop = '0';
            searchInput.style.fontSize = '14px';
        }
    }
    
    updateSearchSize();
    window.addEventListener('resize', updateSearchSize);
    
    searchIcon.parentNode.insertBefore(searchInput, searchIcon);
    
    searchIcon.addEventListener('click', function(e) {
        e.preventDefault();
        if (searchInput.style.display === 'none') {
            searchInput.style.display = 'inline-block';
            searchInput.focus();
            setTimeout(updateSearchSize, 10);
        } else {
            searchInput.style.display = 'none';
        }
    });
}

function setupPagination() {
    const links = document.querySelectorAll('.pagination .page-link');
    let currentPage = 1;
    const totalPages = 8;

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const text = this.textContent.trim();

            if (text === '‹' || text === 'Previous') {
                if (currentPage > 1) currentPage--;
            } else if (text === '›' || text === 'Next') {
                if (currentPage < totalPages) currentPage++;
            } else if (text !== '...') {
                currentPage = parseInt(text);
            }

            // Убираем активный класс у всех
            links.forEach(l => l.closest('.page-item').classList.remove('active'));
            
            // Добавляем активный класс на текущую страницу
            links.forEach(l => {
                if (l.textContent.trim() === String(currentPage)) {
                    l.closest('.page-item').classList.add('active');
                }
            });

            // Показываем уведомление
            const old = document.querySelector('.page-notification');
            if (old) old.remove();

            const notif = document.createElement('div');
            notif.className = 'page-notification';
            notif.textContent = `📄 Страница ${currentPage} из ${totalPages}`;
            notif.style.cssText = `
                position: fixed; bottom: 100px; left: 50%;
                transform: translateX(-50%);
                background: rgba(0,0,0,0.8); color: white;
                padding: 8px 20px; border-radius: 20px;
                font-size: 14px; z-index: 999;
            `;
            document.body.appendChild(notif);
            setTimeout(() => notif.remove(), 1200);
        });
    });
}

// ============================================
// ЗАПУСК
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    appearance();
    showCards();  
    setupCardHover();
    setupTagHover();
    setupBackToTop();
    setupSmoothScroll();
    setupSearch();
    setupPagination();
});