/**
 * T S Shyam Ganeesh Portfolio - Main UI Interactions & System Logic
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- 1. Dynamic Typing Effect in Hero ---
  const typingElement = document.getElementById('typing-text');
  const roles = [
    'AI Engineer',
    'Backend Architect',
    'Full-Stack Developer',
    'ML Systems Engineer',
    'Data Pipeline Builder'
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function typeEffect() {
    if (!typingElement) return;
    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 110;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      typingSpeed = 1800; // Pause at end of word
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 400; // Pause before typing next word
    }

    setTimeout(typeEffect, typingSpeed);
  }

  typeEffect();

  // --- 2. Sticky Navbar & Active Section Tracking ---
  const header = document.querySelector('.site-header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Active Section Highlighter
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 140;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  // --- 3. Mobile Navigation Menu Toggle ---
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const isOpen = navMenu.classList.contains('open');
      mobileToggle.innerHTML = isOpen 
        ? '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>'
        : '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        mobileToggle.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
      });
    });
  }

  // --- 4. Toast Notification System ---
  const toastContainer = document.getElementById('toast-container');

  function showToast(message, type = 'success') {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    
    const iconSvg = type === 'success' 
      ? '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>'
      : '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>';

    toast.innerHTML = `${iconSvg} <span>${message}</span>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(15px)';
      toast.style.transition = 'all 0.3s ease';
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  // --- 5. Direct Copy-to-Clipboard Button ---
  const copyEmailButtons = document.querySelectorAll('.btn-copy-email');
  copyEmailButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const email = 'shyamganeesh2@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        showToast('Email address copied to clipboard! (shyamganeesh2@gmail.com)');
        const originalText = btn.innerHTML;
        btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg> Copied!`;
        setTimeout(() => {
          btn.innerHTML = originalText;
        }, 2200);
      }).catch(() => {
        showToast('Unable to copy automatically. Email: shyamganeesh2@gmail.com');
      });
    });
  });

  // --- 6. Live Local Hyderabad Time ---
  const localTimeEl = document.getElementById('live-hyderabad-time');
  function updateHyderabadTime() {
    if (!localTimeEl) return;
    const options = {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    };
    const now = new Date().toLocaleTimeString('en-US', options);
    localTimeEl.textContent = `${now} IST (Hyderabad, India)`;
  }
  updateHyderabadTime();
  setInterval(updateHyderabadTime, 1000);

  // --- 7. Project Architecture Detail Modal Data & Handler ---
  const projectDetails = {
    'trustrag': {
      title: 'TrustRAG',
      category: 'Enterprise Document Intelligence & RAG System',
      summary: 'Containerized, multi-user document intelligence platform with hybrid retrieval, NLI verification to curb hallucinations, and automatic DuckDB SQL routing for tabular data.',
      tech: ['Python 3.11', 'FastAPI', 'React/Vite', 'Qdrant', 'DuckDB', 'SQLite', 'Groq (Qwen 3.8 27B)', 'Hugging Face', 'Docker Compose', 'Nginx', 'GitHub Actions'],
      highlights: [
        'Multi-Tenant Isolation: Enforces strict per-user user_id scoping across vector search, sparse retrieval, ingestion manifests, and SQL queries using SQLite/JWT auth.',
        'Hybrid Retrieval & Verification: Combines BM25 + dense vector search with Reciprocal Rank Fusion (RRF), cross-encoder reranking, and an NLI verification gate (verified, partial, unverified, closed_world_refusal).',
        'Query Expansion: Uses bidirectional query expansion and fuzzy matching to improve deep-section recall on dense PDFs and technical papers.',
        'Structured Tabular Routing: Routes CSV/tabular uploads directly to DuckDB SQL with dynamic context scaling to prevent truncated aggregations.',
        'Containerization & CI: Full-stack Docker Compose setup (FastAPI, Nginx/React, Qdrant with persistent volumes) with GitHub Actions CI and a 45+ test pytest regression suite.'
      ],
      github: 'https://github.com/Shyam1826/TrustRAG.git',
      demo: null
    },
    'adaptive-dataset': {
      title: 'Adaptive Semi-Structured Dataset Reconstruction Engine',
      category: 'Data Science & Machine Learning Engine',
      summary: 'High-performance automated preprocessing pipeline designed to reconstruct OCR-corrupted, irregular, and column-shifted datasets into structured, clean tabular schemas.',
      tech: ['Python', 'Pandas', 'NumPy', 'Streamlit', 'Regex', 'Heuristic Algorithms', 'Statistical Filtering'],
      highlights: [
        'Implemented 4 specialized heuristic recovery strategies: Segmented, Positional, Streaming, and Hybrid reconstruction.',
        'Engineered statistical Pearson correlation filtering (r > 0.85) to validate schema stability and column alignment.',
        'Eliminated manual preprocessing bottlenecks for noisy scanned receipts, invoice tables, and unstructured CSV exports.',
        'Deployed interactive real-time visual inspection and batch processing tool on Streamlit Cloud.'
      ],
      github: 'https://github.com/Shyam1826/adaptive-dataset-reconstruction-engine',
      demo: 'https://adaptive-dataset-reconstruction-engine.streamlit.app'
    },
    'sleekops': {
      title: 'SleekOps – Intelligent Logistics & Analytics Platform',
      category: 'Full-Stack GIS & Predictive Analytics',
      summary: 'Enterprise-grade asset-tracking and shipping manifest processing platform featuring real-time telemetry, predictive transit-delay machine learning, and granular role-based access.',
      tech: ['React.js', 'Node.js', 'Express.js', 'PostgreSQL', 'FastAPI', 'XGBoost', 'Socket.io', 'JWT/OAuth'],
      highlights: [
        'Trained and integrated an XGBoost regression model deployed via FastAPI to predict transit delays with high precision.',
        'Engineered live bidirectional telemetry updates using Socket.io and interactive GIS route mapping.',
        'Designed secure multi-tenant architecture with JWT authentication, rate limiting, and PostgreSQL relational schemas.',
        'Streamlined shipping manifest ingestion with automated discrepancy resolution pipelines.'
      ],
      github: 'https://github.com/Shyam1826/sleekops',
      demo: 'https://sleekops.vercel.app'
    },
    'itc-servicedesk': {
      title: 'Enterprise IT Service Desk & Attendance System (ITC Limited)',
      category: 'Enterprise Production Backend & Hardware Integration',
      summary: 'Dual enterprise incident management and biometric attendance system built and deployed on production Windows IIS infrastructure for ITC Limited IT Department.',
      tech: ['Node.js', 'Express.js', 'MS-SQL Server', 'T-SQL', 'Windows IIS (iisnode)', 'WebSockets', 'Biometric Turnstiles'],
      highlights: [
        'Engineered and deployed platforms on production Windows IIS using dedicated application pools and URL rewriting rules.',
        'Configured real-time WebSocket state synchronization for dynamic ticket escalation queues and status boards.',
        'Built low-latency database triggers and MS-SQL audit logging responding to hardware biometric turnstiles.',
        'Architected multi-tier SLA escalation matrix reducing incident turnaround time across corporate offices.'
      ],
      github: 'https://github.com/Shyam1826/Service_Desk',
      demo: null
    },
    'rideon': {
      title: 'RideOn – Smart Companion App for Bikers',
      category: 'Hackathon Full-Stack & ML Predictive App',
      summary: 'Rapid-prototype smart companion application featuring a virtual garage, predictive maintenance triggers, fuel expense tracking, and mileage analytics.',
      tech: ['React.js', 'Supabase', 'Vercel', 'JavaScript', 'Linear Regression', 'Tailwind CSS'],
      highlights: [
        'Built during an intensive 24-hour hackathon, engineering a responsive virtual bike garage with real-time Supabase sync.',
        'Implemented Linear Regression models to forecast mileage and upcoming scheduled maintenance intervals based on riding trends.',
        'Developed expense and trip fuel telemetry dashboards with interactive data charts and offline cache support.'
      ],
      github: null,
      demo: 'https://lnkd.in/gtgPxUQD'
    }
  };

  const projectModal = document.getElementById('project-detail-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalTitle = document.getElementById('modal-project-title');
  const modalCategory = document.getElementById('modal-project-category');
  const modalSummary = document.getElementById('modal-project-summary');
  const modalTechList = document.getElementById('modal-project-tech');
  const modalHighlightsList = document.getElementById('modal-project-highlights');
  const modalGithubBtn = document.getElementById('modal-github-btn');
  const modalDemoBtn = document.getElementById('modal-demo-btn');

  function openProjectModal(projectId) {
    const data = projectDetails[projectId];
    if (!data || !projectModal) return;

    modalTitle.textContent = data.title;
    modalCategory.textContent = data.category;
    modalSummary.textContent = data.summary;

    // Tech tags
    modalTechList.innerHTML = data.tech
      .map(t => `<span class="tech-tag">${t}</span>`)
      .join('');

    // Highlights
    modalHighlightsList.innerHTML = data.highlights
      .map(h => `<li>${h}</li>`)
      .join('');

    // Links
    if (data.github) {
      modalGithubBtn.href = data.github;
      modalGithubBtn.style.display = 'inline-flex';
    } else {
      modalGithubBtn.style.display = 'none';
    }

    if (data.demo) {
      modalDemoBtn.href = data.demo;
      modalDemoBtn.style.display = 'inline-flex';
    } else {
      modalDemoBtn.style.display = 'none';
    }

    projectModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove('active');
    document.body.style.overflow = 'auto';
  }

  const modalTriggerButtons = document.querySelectorAll('.btn-view-details');
  modalTriggerButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projectId = btn.getAttribute('data-project');
      openProjectModal(projectId);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener('click', closeProjectModal);
  }

  if (projectModal) {
    projectModal.addEventListener('click', (e) => {
      if (e.target === projectModal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
    }
  });

  // --- 8. Contact Form Submission Handler ---
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const messageInput = document.getElementById('contact-message');

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = messageInput.value.trim();

      if (!name || !email || !message) {
        showToast('Please fill in all fields before sending.', 'info');
        return;
      }

      // Compose mailto link as instant fallback and trigger
      const mailtoUrl = `mailto:shyamganeesh2@gmail.com?subject=Portfolio Inquiry from ${encodeURIComponent(name)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
      
      showToast('Preparing email client & message...', 'success');
      
      setTimeout(() => {
        window.location.href = mailtoUrl;
        contactForm.reset();
        showToast('Thank you! I will get back to you promptly.');
      }, 600);
    });
  }

  // --- 9. Scroll Reveal Animations (Intersection Observer) ---
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px'
  });

  revealElements.forEach(el => revealObserver.observe(el));
});
