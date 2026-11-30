
const root = document.documentElement;

const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const menuToggle = document.getElementById('menuToggle');
const navbarContent = document.getElementById('navbarContent');
const mainHeader = document.getElementById('mainHeader');
const menuBackdrop = document.getElementById('menuBackdrop');
const mobileClose = document.getElementById('mobileClose');
const introLoader = document.getElementById('introLoader');

function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    localStorage.setItem('cafe-saghez-theme', theme);

    const isDark = theme === 'dark';

    if (themeIcon) {
        themeIcon.className = isDark
            ? 'bi bi-sun'
            : 'bi bi-moon-stars';
    }

    if (themeToggle) {
        themeToggle.setAttribute(
            'aria-label',
            isDark ? 'فعال کردن حالت روشن' : 'فعال کردن حالت تاریک'
        );

        themeToggle.setAttribute('aria-pressed', String(isDark));
    }

    const themeColor = document.querySelector('meta[name="theme-color"]');

    if (themeColor) {
        themeColor.setAttribute(
            'content',
            isDark ? '#17110e' : '#f7f1e8'
        );
    }
}

const initialTheme = root.getAttribute('data-theme') || 'light';

setTheme(initialTheme);

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = root.getAttribute('data-theme');

        setTheme(currentTheme === 'dark' ? 'light' : 'dark');
    });
}

function openMenu() {
    if (!navbarContent || !menuToggle) return;

    navbarContent.classList.add('show');

    if (menuBackdrop) {
        menuBackdrop.classList.add('show');
    }

    document.body.classList.add('menu-open');

    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'بستن منو');
    menuToggle.innerHTML = '<i class="bi bi-x-lg"></i>';
}

function closeMenu() {
    if (!navbarContent || !menuToggle) return;

    navbarContent.classList.remove('show');

    if (menuBackdrop) {
        menuBackdrop.classList.remove('show');
    }

    document.body.classList.remove('menu-open');

    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'باز کردن منو');
    menuToggle.innerHTML = '<i class="bi bi-list"></i>';
}

if (menuToggle && navbarContent) {
    menuToggle.addEventListener('click', () => {
        const isOpen = navbarContent.classList.contains('show');

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });
}

if (mobileClose) {
    mobileClose.addEventListener('click', closeMenu);
}

if (menuBackdrop) {
    menuBackdrop.addEventListener('click', closeMenu);
}

document.querySelectorAll('.mobile-nav .nav-link, .header-cta').forEach(link => {
    link.addEventListener('click', () => {
        closeMenu();
    });
});

document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
        closeMenu();
    }
});

window.addEventListener('scroll', () => {
    if (mainHeader) {
        mainHeader.classList.toggle('scrolled', window.scrollY > 40);
    }
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 991) {
        closeMenu();
    }
});

if (introLoader) {
    const startTime = Date.now();
    const minimumLoadingTime = 1600;

    function hideIntroLoader() {
        const elapsedTime = Date.now() - startTime;
        const remainingTime = Math.max(
            0,
            minimumLoadingTime - elapsedTime
        );

        setTimeout(() => {
            introLoader.classList.add('loader-hidden');

            setTimeout(() => {
                introLoader.remove();
            }, 900);
        }, remainingTime);
    }

    if (document.readyState === 'complete') {
        hideIntroLoader();
    } else {
        window.addEventListener('load', hideIntroLoader, {
            once: true
        });
    }
}


const menuFilters = document.querySelectorAll('.menu-filter');
const menuCards = document.querySelectorAll('.menu-card');

menuFilters.forEach(filter => {
    filter.addEventListener('click', () => {
        const selectedCategory = filter.dataset.filter;

        menuFilters.forEach(item => {
            item.classList.remove('active');
        });

        filter.classList.add('active');

        menuCards.forEach(card => {
            const cardCategory = card.dataset.category;

            card.hidden = !(
                selectedCategory === 'all' ||
                cardCategory === selectedCategory
            );
        });
    });
});


const galleryItems = document.querySelectorAll('.gallery-item');
const galleryLightbox = document.getElementById('galleryLightbox');
const galleryLightboxImage = document.getElementById('galleryLightboxImage');
const galleryLightboxClose = document.getElementById('galleryLightboxClose');

let lastGalleryTrigger = null;

function closeGalleryLightbox() {
    if (!galleryLightbox) return;

    galleryLightbox.classList.remove('show');
    galleryLightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('gallery-open');

    galleryLightboxImage.src = '';

    if (lastGalleryTrigger) {
        lastGalleryTrigger.focus();
        lastGalleryTrigger = null;
    }
}

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        const imageUrl = item.dataset.full;

        if (!imageUrl || !galleryLightbox || !galleryLightboxImage) return;

        lastGalleryTrigger = item;
        galleryLightboxImage.src = imageUrl;
        galleryLightbox.classList.add('show');
        galleryLightbox.setAttribute('aria-hidden', 'false');
        document.body.classList.add('gallery-open');

        if (galleryLightboxClose) {
            galleryLightboxClose.focus();
        }
    });
});

if (galleryLightboxClose) {
    galleryLightboxClose.addEventListener('click', closeGalleryLightbox);
}

if (galleryLightbox) {
    galleryLightbox.addEventListener('click', event => {
        if (event.target === galleryLightbox) {
            closeGalleryLightbox();
        }
    });
}

document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
        closeGalleryLightbox();
    }
});


const backToTop = document.getElementById('backToTop');

if (backToTop) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}
