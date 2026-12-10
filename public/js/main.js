document.addEventListener('DOMContentLoaded', function () {
  const loader = document.getElementById('loader');
  const progress = document.getElementById('scroll-progress');
  const nav = document.querySelector('nav');
  const mobileMenu = document.querySelector('.mobile-menu');
  const hamburger = document.querySelector('.hamburger');
  const mobileClose = document.querySelector('.mobile-menu-close');
  const announceCloseBtns = document.querySelectorAll('.announce-close');
  const typewriterEls = document.querySelectorAll('.typewriter-text');
  const cursor = document.querySelector('.cursor');
  const follower = document.querySelector('.cursor-follower');
  let cursorPos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
  let followerPos = { x: cursorPos.x, y: cursorPos.y };

  const iconMap = {
    '📸': 'photo_camera',
    '▶️': 'play_arrow',
    '🎵': 'music_note',
    '✉️': 'mail',
    '✦': 'star',
    '✍️': 'edit_note',
    '🎬': 'movie',
    '🎭': 'theater_comedy',
    '🎙️': 'podcasts',
    '📱': 'smartphone',
    '🛡️': 'shield',
    '🌱': 'eco',
    '⭐': 'star',
    '🤝': 'handshake',
    '🔄': 'autorenew',
    '💡': 'lightbulb',
    '📷': 'photo_camera',
    '🎞️': 'movie',
    '🎪': 'celebration',
    '📽️': 'movie',
    '🎟️': 'confirmation_number',
    '🚀': 'rocket_launch',
    '📚': 'menu_book',
    '👤': 'person',
    '💼': 'work',
    '🤖': 'smart_toy',
    '🏆': 'emoji_events',
    '🌐': 'language',
    '🙏': 'volunteer_activism',
    '⏳': 'hourglass_top',
    '⛪': 'church'
  };

  function upgradeIcons() {
    const elements = document.querySelectorAll('a, button, span, div');
    elements.forEach(function (el) {
      const text = el.textContent.trim();
      if (!text) return;

      for (const key in iconMap) {
        if (text === key) {
          el.innerHTML = `<span class="material-symbols-outlined icon">${iconMap[key]}</span>`;
          return;
        }

        if (text.startsWith(key + ' ')) {
          const firstChild = el.firstChild;
          if (firstChild && firstChild.nodeType === Node.TEXT_NODE) {
            const textValue = firstChild.textContent || '';
            const index = textValue.indexOf(key);
            const afterIcon = textValue.slice(index + key.length).replace(/^\s+/, '');
            firstChild.textContent = textValue.slice(0, index) + textValue.slice(index + key.length).replace(/^\s+/, '');
            const iconEl = document.createElement('span');
            iconEl.className = 'material-symbols-outlined icon';
            iconEl.textContent = iconMap[key];
            el.insertBefore(iconEl, firstChild);
            if (afterIcon) {
              const labelEl = document.createElement('span');
              labelEl.className = 'icon-label';
              labelEl.textContent = afterIcon;
              iconEl.after(labelEl);
            }
            return;
          }
        }
      }
    });
  }

  upgradeIcons();

  if (loader) {
    window.addEventListener('load', function () {
      setTimeout(function () {
        loader.classList.add('hidden');
      }, 800);
    });
  }

  function updateScrollProgress() {
    if (!progress) return;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = scrollHeight > 0 ? window.scrollY / scrollHeight : 0;
    progress.style.width = Math.min(100, Math.max(0, percent * 100)) + '%';
  }

  function updateNavState() {
    if (!nav) return;
    nav.classList.toggle('scrolled', window.scrollY > 20);
  }

  function handleMobileMenu(open) {
    if (!mobileMenu) return;
    mobileMenu.style.display = open ? 'block' : 'none';
  }

  if (hamburger) {
    hamburger.addEventListener('click', function () {
      handleMobileMenu(true);
    });
  }

  if (mobileClose) {
    mobileClose.addEventListener('click', function () {
      handleMobileMenu(false);
    });
  }

  document.querySelectorAll('.mobile-menu-links a').forEach(function (link) {
    link.addEventListener('click', function () {
      handleMobileMenu(false);
    });
  });

  announceCloseBtns.forEach(function (button) {
    button.addEventListener('click', function () {
      const bar = button.closest('.announce-bar');
      if (bar) bar.style.display = 'none';
    });
  });

  window.addEventListener('scroll', function () {
    updateScrollProgress();
    updateNavState();
  });

  updateScrollProgress();
  updateNavState();

  if (typewriterEls.length) {
    typewriterEls.forEach(function (typeEl) {
      const texts = JSON.parse(typeEl.dataset.texts || '[]');
      let index = 0;
      let letter = 0;
      let isDeleting = false;

      function type() {
        if (!texts.length) return;
        const currentText = texts[index];
        const fullText = isDeleting ? currentText.substring(0, letter - 1) : currentText.substring(0, letter + 1);
        typeEl.textContent = fullText;

        if (!isDeleting) {
          letter++;
          if (letter === currentText.length + 1) {
            isDeleting = true;
            setTimeout(type, 1200);
            return;
          }
        } else {
          letter--;
          if (letter === 0) {
            isDeleting = false;
            index = (index + 1) % texts.length;
          }
        }
        setTimeout(type, isDeleting ? 60 : 120);
      }

      type();
    });
  }

  const animatedItems = document.querySelectorAll('.fade-up, .fade-left, .fade-right, .fade-in, .scale-in');
  if ('IntersectionObserver' in window && animatedItems.length) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    animatedItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    animatedItems.forEach(function (item) {
      item.classList.add('visible');
    });
  }

  if (cursor && follower) {
    window.addEventListener('mousemove', function (event) {
      cursorPos.x = event.clientX;
      cursorPos.y = event.clientY;
      cursor.style.transform = `translate(${cursorPos.x}px, ${cursorPos.y}px)`;
    });

    document.querySelectorAll('a, button, .btn, .nav-cta, .sc-btn, .pfc-btn').forEach(function (el) {
      el.addEventListener('mouseenter', function () {
        document.body.classList.add('cursor-hover');
      });
      el.addEventListener('mouseleave', function () {
        document.body.classList.remove('cursor-hover');
      });
    });

    function animateFollower() {
      followerPos.x += (cursorPos.x - followerPos.x) * 0.16;
      followerPos.y += (cursorPos.y - followerPos.y) * 0.16;
      follower.style.transform = `translate(${followerPos.x}px, ${followerPos.y}px)`;
      requestAnimationFrame(animateFollower);
    }
    animateFollower();
  }

  document.querySelectorAll('.tilt-card').forEach(function (card) {
    card.addEventListener('mousemove', function (event) {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rotateX = (y - 0.5) * 10;
      const rotateY = (x - 0.5) * -10;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
    card.addEventListener('mouseleave', function () {
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
    });
  });
});