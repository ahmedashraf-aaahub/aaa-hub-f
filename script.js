document.addEventListener('DOMContentLoaded', () => {
  // --- Mobile Menu ---
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = hamburger.querySelector('i');
      if (!icon) return;

      if (navMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
      } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
      }
    });

    // إغلاق المنيو عند الضغط على أي لينك
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (navMenu.classList.contains('active')) {
          navMenu.classList.remove('active');
          const icon = hamburger.querySelector('i');
          if (icon) {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
          }
        }
      });
    });
  }

  // --- Theme Toggle (Light / Dark) ---
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;

  if (themeToggle) {
    const savedTheme = localStorage.getItem('theme') || 'light';
    root.setAttribute('data-theme', savedTheme);

    const updateThemeIcon = () => {
      const icon = themeToggle.querySelector('i');
      if (!icon) return;
      if (root.getAttribute('data-theme') === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
      } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
      }
    };

    updateThemeIcon();

    themeToggle.addEventListener('click', () => {
      const currentTheme = root.getAttribute('data-theme') || 'light';
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      root.setAttribute('data-theme', newTheme);
      localStorage.setItem('theme', newTheme);
      updateThemeIcon();
    });
  }

  // --- Language Toggle (ع / EN) ---
  const langToggle = document.getElementById('langToggle');

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      const currentLang = document.documentElement.lang || 'ar';

      // تحديد اسم الصفحة الحالية بدون -en
      const path = window.location.pathname.split('/').pop() || 'index.html';
      let baseName = path;

      if (currentLang === 'ar') {
        // تحويل إلى الإنجليزية
        if (path.endsWith('-en.html')) {
          baseName = path;
        } else if (path === 'index.html') {
          baseName = 'index-en.html';
        } else if (path === 'courses.html') {
          baseName = 'courses-en.html';
        } else if (path === 'services.html') {
          baseName = 'services-en.html';
        } else if (path === 'about.html') {
          baseName = 'about-en.html';
        } else if (path === 'contact.html') {
          baseName = 'contact-en.html';
        } else {
          baseName = 'index-en.html';
        }
      } else {
        // تحويل إلى العربية
        if (path === 'index-en.html') {
          baseName = 'index.html';
        } else if (path === 'courses-en.html') {
          baseName = 'courses.html';
        } else if (path === 'services-en.html') {
          baseName = 'services.html';
        } else if (path === 'about-en.html') {
          baseName = 'about.html';
        } else if (path === 'contact-en.html') {
          baseName = 'contact.html';
        } else {
          baseName = 'index.html';
        }
      }

      window.location.href = baseName;
    });
  }

  // --- Stats Counter Animation ---
  const counters = document.querySelectorAll('.counter');
  const speed = 200;

  const animateCounters = () => {
    counters.forEach(counter => {
      const updateCount = () => {
        const target = +counter.getAttribute('data-target');
        const count = +counter.innerText.replace('+', '');
        const inc = target / speed;

        if (count < target) {
          counter.innerText = Math.ceil(count + inc);
          setTimeout(updateCount, 20);
        } else {
          counter.innerText = target + (counter.getAttribute('data-suffix') || "");
        }
      };
      updateCount();
    });
  };

  if (counters.length > 0) {
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
      const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
          animateCounters();
          observer.disconnect();
        }
      }, { threshold: 0.3 });

      observer.observe(statsSection);
    } else {
      animateCounters();
    }
  }

  // --- WhatsApp Form Handler (صفحة تواصل معنا) ---
  const contactForm = document.getElementById('contactForm');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const course = document.getElementById('course').value.trim();
      const isRTL = document.documentElement.dir === 'rtl';

      let message = "";
      if (isRTL) {
        message = `مرحباً، اسمي ${name}. رقم هاتفي هو ${phone}. أود الاشتراك في ${course}.`;
      } else {
        message = `Hello, my name is ${name}. My phone is ${phone}. I would like to join the ${course}.`;
      }

      const whatsappUrl = `https://wa.me/201143092375?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
    });
  }

  // --- سنة الفوتر ---
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});
