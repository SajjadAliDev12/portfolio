/* ==========================================================================
   Custom JavaScript for Portfolio
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Mobile Menu Toggle
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    if (menuBtn && mobileMenu) {
        const setMenu = (open) => {
            mobileMenu.classList.toggle('hidden', !open);
            menuBtn.setAttribute('aria-expanded', String(open));
        };

        menuBtn.addEventListener('click', () => {
            setMenu(mobileMenu.classList.contains('hidden'));
        });

        // Close mobile menu when clicking any link inside it
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => setMenu(false));
        });
    }

    // 2. Set Current Year in Footer Automatically
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 3. Smooth Header Background Blur on Scroll
    const header = document.querySelector('header');
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 20) {
                header.classList.add('shadow-lg', 'shadow-black/20');
            } else {
                header.classList.remove('shadow-lg', 'shadow-black/20');
            }
        });
    }

    // 4. Language Switcher (Ar / En Toggle)
    const langBtn = document.getElementById('lang-btn');
    const langLabel = document.getElementById('lang-label');
    const htmlTag = document.documentElement;

    const defaultTitle = document.title;
    const defaultDescription = document.querySelector('meta[name="description"]')?.getAttribute('content') || '';
    let currentLang = localStorage.getItem('lang') === 'ar' ? 'ar' : 'en';

    const applyLanguage = (lang) => {
        currentLang = lang;

        // Update page direction and language attribute
        htmlTag.setAttribute('lang', lang);
        htmlTag.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
        if (langLabel) langLabel.textContent = lang === 'ar' ? 'English' : 'عربي';

        // Swap all texts with data-ar and data-en attributes
        document.querySelectorAll('[data-ar][data-en]').forEach(el => {
            el.textContent = el.getAttribute(`data-${lang}`);
        });

        // Keep the browser title and SEO description in sync
        document.title = lang === 'ar'
            ? 'سجاد علي | مطور تطبيقات سطح المكتب والأنظمة'
            : defaultTitle;
        const description = document.querySelector('meta[name="description"]');
        if (description) {
            description.setAttribute('content', lang === 'ar'
                ? 'بورتفوليو سجاد علي، مطور تطبيقات سطح المكتب والأنظمة، متخصص في C# و.NET Core وSQL Server وWPF وواجهات REST API.'
                : defaultDescription);
        }

        localStorage.setItem('lang', lang);
    };

    if (langBtn) {
        langBtn.addEventListener('click', () => {
            applyLanguage(currentLang === 'en' ? 'ar' : 'en');
        });
        applyLanguage(currentLang);
    }
});