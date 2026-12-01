/* ==========================================================================
   GREEN BRANDING & CONSUMER BEHAVIOUR PRESENTATION LOGIC (DEFENSIVE WRAPPER)
   Features: Slide management, keyboard hooks, theme swapping, fullscreen API,
             gesture swipe support, speaker notes sync, interactive consumer journey,
             SVG chart triggers, and animated stats counters / threat meters.
   ========================================================================== */

console.log("ECOBRAND presentation script initializing...");

document.addEventListener('DOMContentLoaded', () => {
  // Safe helper to bind event listeners
  function safeBind(id, event, callback) {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener(event, callback);
      return el;
    } else {
      console.warn(`Defensive Warning: Element with ID '${id}' was not found in the DOM.`);
      return null;
    }
  }

  // Safe Lucide Icon generation helper
  function safeCreateIcons() {
    if (typeof lucide !== 'undefined' && lucide && typeof lucide.createIcons === 'function') {
      try {
        lucide.createIcons();
      } catch (err) {
        console.error("Lucide icons rendering failed: ", err);
      }
    } else {
      console.warn("Lucide library is not loaded or ready. Skipping icon rendering.");
    }
  }

  // DOM Elements
  const slides = document.querySelectorAll('.slide');
  const totalSlides = slides.length;
  const currentNumEl = document.getElementById('current-slide-num');
  const totalNumEl = document.getElementById('total-slides-num');
  const dotsContainer = document.getElementById('dots-container');
  const progressFill = document.getElementById('progress-fill');
  
  const notesSidebar = document.getElementById('notes-sidebar');
  const notesBody = document.getElementById('notes-body');
  const toggleNotesBtn = document.getElementById('toggle-notes-btn');

  let currentSlideIndex = 0;
  let touchStartX = 0;
  let touchEndX = 0;

  // Step Data for Slide 6 (Interactive Journey)
  const stepDetails = {
    1: {
      title: "Step 1: Discovery & Trigger",
      icon: "eye",
      driver: "Intrinsic Environmental Attitude",
      desc: "The buying cycle triggers when a consumer discovers a need, overlaid with ecological awareness. Traditional branding targets basic functions; green branding activates the environmental subconscious, linking the product with natural sustainability.",
      bullets: [
        "Activates environmental moral values in initial searches",
        "Positions eco-consciousness as a fundamental purchase parameter",
        "Saves search costs through high green brand visibility"
      ]
    },
    2: {
      title: "Step 2: Authenticity Audit",
      icon: "shield-check",
      driver: "Credibility & Trust Metrics",
      desc: "Consumers scrutinize environmental assertions to avoid greenwashing. Authentic labeling, third-party eco-certifications (e.g., FSC, B-Corp), and supply-chain clarity form the basis of safety and reliability check-points.",
      bullets: [
        "Validates credentials via verified eco-labels",
        "Filters out vague, misleading marketing statements",
        "Minimizes perceived ethical purchasing risk"
      ]
    },
    3: {
      title: "Step 3: Premium Assessment",
      icon: "scale",
      driver: "Price-Quality-Eco Trade-off",
      desc: "The critical juncture of the 'Attitude-Behaviour Gap'. The consumer evaluates if the product's ecological durability, personal wellness benefits, and social status are worth the higher price premium compared to cheap alternatives.",
      bullets: [
        "Analyzes premium justification (durability, non-toxicity)",
        "Negotiates internal budget vs green moral reward",
        "Bridges concern-action gap via value-first positioning"
      ]
    },
    4: {
      title: "Step 4: Advocacy & Loop",
      icon: "share-2",
      driver: "Perceived Effectiveness & Status",
      desc: "Post-purchase, the consumer experiences moral satisfaction and social validation. Sharing their purchase choice within social networks drives community mimicry and establishes long-term customer lock-in loyalty.",
      bullets: [
        "Triggers pro-environmental 'warm glow' emotional release",
        "Prompts social network status signaling and referrals",
        "Establishes sticky, value-aligned brand loyalty"
      ]
    }
  };

  // Initial rendering of Lucide Icons
  safeCreateIcons();

  // 1. Setup Navigation Dots
  function setupIndicators() {
    if (totalNumEl) {
      totalNumEl.textContent = String(totalSlides).padStart(2, '0');
    }
    if (dotsContainer) {
      dotsContainer.innerHTML = '';
      for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('button');
        dot.classList.add('nav-dot');
        if (i === 0) dot.classList.add('active');
        dot.setAttribute('title', `Go to Slide ${i + 1}`);
        dot.addEventListener('click', () => goToSlide(i));
        dotsContainer.appendChild(dot);
      }
    }
  }

  // 2. Setup Roadmap Node Click Events (Slide 6)
  function setupRoadmapEvents() {
    const nodes = document.querySelectorAll('.roadmap-node');
    const detailCard = document.getElementById('process-detail-card');
    if (!detailCard) return;

    const detailTitle = document.getElementById('detail-title');
    const detailDesc = document.getElementById('detail-desc');
    const detailDriver = document.getElementById('detail-driver');
    const detailBullets = document.getElementById('detail-bullets');

    nodes.forEach(node => {
      node.addEventListener('click', () => {
        nodes.forEach(n => n.classList.remove('active'));
        node.classList.add('active');

        const stepNum = node.getAttribute('data-step');
        const data = stepDetails[stepNum];

        if (data) {
          if (detailTitle) detailTitle.textContent = data.title;
          if (detailDesc) detailDesc.textContent = data.desc;
          if (detailDriver) detailDriver.textContent = data.driver;
          
          if (detailBullets) {
            detailBullets.innerHTML = '';
            data.bullets.forEach(bullet => {
              const li = document.createElement('li');
              li.textContent = bullet;
              detailBullets.appendChild(li);
            });
          }

          const iconWrapper = detailCard.querySelector('.detail-icon');
          if (iconWrapper) {
            iconWrapper.innerHTML = `<i data-lucide="${data.icon}"></i>`;
            safeCreateIcons();
          }
        }
      });
    });
  }

  // 3. Welcome Screen (Slide 1) Hub Menu Bindings
  function setupHubMenu() {
    // Menu Jump Cards
    const dashCards = document.querySelectorAll('.dashboard-card');
    dashCards.forEach(card => {
      card.addEventListener('click', () => {
        const targetIndex = parseInt(card.getAttribute('data-jump'), 10);
        goToSlide(targetIndex); 
      });
    });

    // Start Presentation CTA Button -> Jumps to Slide 2 (Index 1)
    safeBind('start-presentation-btn', 'click', () => {
      goToSlide(1); 
    });

    // Home / Return Bindings
    const goHome = () => goToSlide(0);
    safeBind('home-btn', 'click', goHome);
    safeBind('header-logo-btn', 'click', goHome);
  }

  // 4. Animate Counter Stats (Slide 7 - Index 6)
  function animateStatsCounter() {
    const stats = [
      { id: 'stat-loyal', target: 65, suffix: '%' },
      { id: 'stat-premium', target: 35, suffix: '%' }
    ];

    stats.forEach(stat => {
      const el = document.getElementById(stat.id);
      if (!el) return;
      
      let currentVal = 0;
      el.textContent = '0' + stat.suffix;
      
      const duration = 1200; // ms
      const stepTime = 15; // ms
      const increment = stat.target / (duration / stepTime);
      
      const timer = setInterval(() => {
        currentVal += increment;
        if (currentVal >= stat.target) {
          el.textContent = stat.target + stat.suffix;
          clearInterval(timer);
        } else {
          el.textContent = Math.floor(currentVal) + stat.suffix;
        }
      }, stepTime);
    });
  }

  // 5. Animate Threat Meters (Slide 9 - Index 8)
  function triggerThreatMeters(isActive) {
    const meters = document.querySelectorAll('.meter-bar');
    meters.forEach(meter => {
      if (isActive) {
        const width = meter.getAttribute('data-width');
        meter.style.width = width;
      } else {
        meter.style.width = '0%';
      }
    });
  }

  // 6. Core Go-To Slide Logic
  function goToSlide(index) {
    if (index < 0 || index >= totalSlides) return;
    
    currentSlideIndex = index;

    // Update slides visibility classes
    slides.forEach((slide, idx) => {
      slide.classList.remove('active', 'prev');
      if (idx < currentSlideIndex) {
        slide.classList.add('prev');
      } else if (idx === currentSlideIndex) {
        slide.classList.add('active');
      }
    });

    // Update Counter Numbers
    if (currentNumEl) {
      currentNumEl.textContent = String(currentSlideIndex + 1).padStart(2, '0');
    }

    // Update Dot active indicator
    const dots = document.querySelectorAll('.nav-dot');
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentSlideIndex);
    });

    // Update Progress Bar Width
    if (progressFill) {
      const fillPercent = (currentSlideIndex / (totalSlides - 1)) * 100;
      progressFill.style.width = `${fillPercent}%`;
    }

    // Handle Active Button states
    const prevBtn = document.getElementById('prev-slide-btn');
    const nextBtn = document.getElementById('next-slide-btn');
    if (prevBtn) prevBtn.classList.toggle('active', currentSlideIndex > 0);
    if (nextBtn) nextBtn.classList.toggle('active', currentSlideIndex < totalSlides - 1);

    // Sync Speaker Notes
    const activeSlide = slides[currentSlideIndex];
    if (activeSlide) {
      const notesSource = activeSlide.querySelector('.speaker-notes-content');
      if (notesSource && notesBody) {
        notesBody.innerHTML = notesSource.innerHTML;
      } else if (notesBody) {
        notesBody.innerHTML = '<em>No notes available for this slide.</em>';
      }
    }

    // Trigger Slide 7 animations specifically (SVG Chart)
    if (currentSlideIndex === 6) {
      setTimeout(animateStatsCounter, 300);
    }

    // Trigger Slide 9 threat meter animations specifically (Challenges)
    triggerThreatMeters(currentSlideIndex === 8);
  }

  // Next & Prev wrappers
  function nextSlide() {
    if (currentSlideIndex < totalSlides - 1) {
      goToSlide(currentSlideIndex + 1);
    }
  }

  function prevSlide() {
    if (currentSlideIndex > 0) {
      goToSlide(currentSlideIndex - 1);
    }
  }

  // 7. Click Event Handlers
  safeBind('next-slide-btn', 'click', nextSlide);
  safeBind('prev-slide-btn', 'click', prevSlide);

  // Fullscreen management
  function toggleFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(err => {
        console.error(`Error enabling fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  }

  safeBind('fullscreen-btn', 'click', toggleFullscreen);

  document.addEventListener('fullscreenchange', () => {
    const fbtn = document.getElementById('fullscreen-btn');
    if (!fbtn) return;
    const icon = fbtn.querySelector('i');
    if (!icon) return;
    if (document.fullscreenElement) {
      icon.setAttribute('data-lucide', 'minimize-2');
    } else {
      icon.setAttribute('data-lucide', 'maximize-2');
    }
    safeCreateIcons();
  });

  // Theme Toggler
  safeBind('theme-btn', 'click', () => {
    const body = document.body;
    const tbtn = document.getElementById('theme-btn');
    if (!tbtn) return;
    const icon = tbtn.querySelector('i');
    if (!icon) return;
    
    if (body.classList.contains('dark-theme')) {
      body.classList.replace('dark-theme', 'light-theme');
      icon.setAttribute('data-lucide', 'moon');
    } else {
      body.classList.replace('light-theme', 'dark-theme');
      icon.setAttribute('data-lucide', 'sun');
    }
    safeCreateIcons();
  });

  // Speaker Notes panel controls
  function openNotes() {
    if (notesSidebar) notesSidebar.classList.add('open');
    if (toggleNotesBtn) toggleNotesBtn.classList.add('active');
  }

  function closeNotes() {
    if (notesSidebar) notesSidebar.classList.remove('open');
    if (toggleNotesBtn) toggleNotesBtn.classList.remove('active');
  }

  if (toggleNotesBtn) {
    toggleNotesBtn.addEventListener('click', () => {
      if (notesSidebar && notesSidebar.classList.contains('open')) {
        closeNotes();
      } else {
        openNotes();
      }
    });
  }

  safeBind('close-notes-btn', 'click', closeNotes);

  // 8. Keyboard Navigation Mappings
  document.addEventListener('keydown', (e) => {
    switch (e.key) {
      case 'ArrowRight':
      case ' ':
      case 'PageDown':
        e.preventDefault();
        nextSlide();
        break;
      case 'ArrowLeft':
      case 'Backspace':
      case 'PageUp':
        e.preventDefault();
        prevSlide();
        break;
      case 'f':
      case 'F':
        e.preventDefault();
        toggleFullscreen();
        break;
      case 's':
      case 'S':
        if (toggleNotesBtn) toggleNotesBtn.click();
        break;
      case 'h':
      case 'H':
        e.preventDefault();
        goToSlide(0); 
        break;
    }
  });

  // 9. Touch Gesture Swiping
  document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, false);

  document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipeGesture();
  }, false);

  function handleSwipeGesture() {
    const swipeThreshold = 50; 
    if (touchEndX < touchStartX - swipeThreshold) {
      nextSlide();
    }
    if (touchEndX > touchStartX + swipeThreshold) {
      prevSlide();
    }
  }

  // 10. Initial Run
  try {
    setupIndicators();
    setupRoadmapEvents();
    setupHubMenu();
    goToSlide(0); // Set initial state
    console.log("ECOBRAND deck initialization completed!");
  } catch (err) {
    console.error("Initialization loop failed: ", err);
  }
});
