/**
 * Portfolio Interactive Scripts
 * Abhijeet Rajendra Takale - Software Engineering | LLM Agents & RAG | Python Backends
 */

document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initTypewriter();
  initTheme();
  initScrollSpy();
  initStatsCounter();
  initProjectFilters();
  initProjectModal();
  initCopyActions();
  initMobileNav();
});

/* ============================================================
   1. Interactive Particle Constellation Canvas
============================================================ */
function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  const particleCount = window.innerWidth < 768 ? 35 : 75;
  const connectionDistance = 120;
  let mouse = { x: null, y: null, radius: 140 };

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  window.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  window.addEventListener('mouseout', () => {
    mouse.x = null;
    mouse.y = null;
  });

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.7;
      this.vy = (Math.random() - 0.5) * 0.7;
      this.radius = Math.random() * 1.6 + 0.8;
      this.baseAlpha = Math.random() * 0.4 + 0.2;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;

      // Mouse interaction
      if (mouse.x !== null && mouse.y !== null) {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x -= (dx / dist) * force * 1.5;
          this.y -= (dy / dist) * force * 1.5;
        }
      }
    }

    draw(isDark) {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = isDark
        ? `rgba(99, 102, 241, ${this.baseAlpha})`
        : `rgba(59, 130, 246, ${this.baseAlpha * 0.8})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    const isDark = document.documentElement.getAttribute('data-theme') !== 'light';

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw(isDark);

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < connectionDistance) {
          const alpha = (1 - dist / connectionDistance) * (isDark ? 0.18 : 0.09);
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = isDark
            ? `rgba(129, 140, 248, ${alpha})`
            : `rgba(37, 99, 235, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(animate);
  }
  animate();
}

/* ============================================================
   2. Dynamic Typewriter Effect
============================================================ */
function initTypewriter() {
  const target = document.getElementById('typewriter-text');
  if (!target) return;

  const words = [
    "Software Engineer",
    "LLM Agents & RAG Specialist",
    "Python & Go Backend Architect",
    "AI & Machine Learning Researcher"
  ];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentWord = words[wordIndex];

    if (isDeleting) {
      target.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      target.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentWord.length) {
      isDeleting = true;
      typingSpeed = 1800; // Pause at full word
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typingSpeed = 400; // Pause before next word
    }

    setTimeout(type, typingSpeed);
  }
  type();
}

/* ============================================================
   3. Theme Switcher (Dark / Light)
============================================================ */
function initTheme() {
  const themeToggle = document.getElementById('theme-toggle');
  const themeToggleMobile = document.getElementById('theme-toggle-mobile');
  const storedTheme = localStorage.getItem('abhijeet_portfolio_theme') || 'light';

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('abhijeet_portfolio_theme', theme);
    const iconName = theme === 'light' ? 'fa-moon' : 'fa-sun';
    const otherIcon = theme === 'light' ? 'fa-sun' : 'fa-moon';

    [themeToggle, themeToggleMobile].forEach(btn => {
      if (!btn) return;
      const icon = btn.querySelector('i');
      if (icon) {
        icon.classList.remove(otherIcon);
        icon.classList.add(iconName);
      }
    });
  }

  setTheme(storedTheme);

  [themeToggle, themeToggleMobile].forEach(btn => {
    if (!btn) return;
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      setTheme(current === 'light' ? 'dark' : 'light');
    });
  });
}

/* ============================================================
   4. Scroll Spy Navigation
============================================================ */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function highlightNav() {
    const scrollY = window.pageYOffset + 140;

    sections.forEach(sec => {
      const sectionHeight = sec.offsetHeight;
      const sectionTop = sec.offsetTop;
      const sectionId = sec.getAttribute('id');

      if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNav);
  highlightNav();
}

/* ============================================================
   5. Animated Stats Counter
============================================================ */
function initStatsCounter() {
  const statElements = document.querySelectorAll('.counter-val');
  let animated = false;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !animated) {
        animated = true;
        statElements.forEach(el => {
          const target = parseFloat(el.getAttribute('data-target'));
          const decimals = el.getAttribute('data-decimal') ? parseInt(el.getAttribute('data-decimal')) : 0;
          const prefix = el.getAttribute('data-prefix') || '';
          const suffix = el.getAttribute('data-suffix') || '';
          const duration = 1800;
          const startTime = performance.now();

          function updateCounter(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            // Ease out cubic
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const currentVal = (target * easeProgress).toFixed(decimals);

            el.textContent = `${prefix}${currentVal}${suffix}`;

            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
            }
          }
          requestAnimationFrame(updateCounter);
        });
      }
    });
  }, { threshold: 0.3 });

  const statsSection = document.getElementById('stats-section');
  if (statsSection) observer.observe(statsSection);
}

/* ============================================================
   6. Project Filter Tabs
============================================================ */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('bg-indigo-600', 'text-white', 'border-indigo-500');
        b.classList.add('bg-slate-800/60', 'text-slate-300', 'border-slate-700/60');
      });
      btn.classList.remove('bg-slate-800/60', 'text-slate-300', 'border-slate-700/60');
      btn.classList.add('bg-indigo-600', 'text-white', 'border-indigo-500');

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category.includes(filter)) {
          card.style.display = 'flex';
          setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          }, 10);
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(15px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 250);
        }
      });
    });
  });
}

/* ============================================================
   7. Deep-Dive Project Modal Data & Controller
============================================================ */
const projectDetails = {
  ecologic: {
    title: "Eco-Logic: LLM + GNN Agent for Energy-Aware Code Refactoring",
    badge: "AI & GNN Optimization Agent",
    stack: ["Python", "Groq API", "PyTorch Geometric", "Tree-sitter AST", "GraphSAGE", "Streamlit"],
    overview: "Eco-Logic is a closed-loop autonomous agent pipeline engineered to automatically analyze, predict, and optimize the energy consumption of software codebases across multiple programming languages (C++, Python, C#, and Java).",
    achievements: [
      "Engineered per-language prompt templates with structured-output AST and regex validation, elevating valid LLM-generated implementations from 31% to 84% (and compilable code from 28% to 81%) by rigorously rejecting invalid or shortcut code.",
      "Extracted semantic AST graphs with Tree-sitter and trained a custom GraphSAGE Graph Neural Network (PyTorch Geometric), achieving a 46.5% error reduction in energy prediction (MAE 0.58 to 0.31 mJ) against a 9-feature Random Forest baseline.",
      "Delivered a 23.0% average energy reduction on a 14-file repository in 4.3 seconds with multi-objective Pareto-optimal selection surfaced in a real-time Streamlit dashboard.",
      "Conducted extensive ablation studies proving that removing structured LLM prompt constraints dropped energy gains dramatically from 23% to 9.8%."
    ],
    architecture: `
      <div class="p-4 rounded-xl bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/70 font-mono text-xs text-slate-800 dark:text-slate-300 space-y-2">
        <div class="text-indigo-600 dark:text-indigo-400 font-bold">// Agentic Closed-Loop Workflow</div>
        <div>1. Source Code Parsing ➔ Tree-sitter AST Extraction ➔ Graph Construction</div>
        <div>2. GraphSAGE GNN ➔ Node Embeddings ➔ Baseline Energy Prediction (MAE: 0.31 mJ)</div>
        <div>3. Groq API LLM Agent ➔ Language Prompt Constraints ➔ AST Validation (84% Pass)</div>
        <div>4. Candidate Compilation & Runtime Profiling ➔ C++, Python, C#, Java</div>
        <div>5. Pareto Frontier Optimization ➔ Streamlit Dashboard UI</div>
      </div>
    `,
    links: [
      { text: "View GitHub Repo", url: "https://github.com/Abhiakhi1", icon: "fab fa-github" }
    ]
  },
  payment: {
    title: "Resilient Payment Routing Platform",
    badge: "Distributed Systems & Fintech",
    stack: ["Go (Golang)", "PostgreSQL", "TypeScript", "REST APIs", "Circuit Breakers", "Merkle Trees", "go test"],
    overview: "A mission-critical financial backend architected to guarantee uninterrupted payment execution, transactional integrity, and automated failover during banking downtime or network partitions.",
    achievements: [
      "Shipped 8 production backend feature pull requests by designing normalized PostgreSQL schemas for bank health samples and state-transition history, exposed via role-restricted REST endpoints.",
      "Designed and implemented a finite state-machine Circuit Breaker (CLOSED / OPEN / HALF_OPEN) with exponential backoff recovery, adaptive dynamic routing, and an offline durable payment queue with safe, idempotent replay.",
      "Protected data integrity and release quality with automated reconciliation persistence, Merkle-tree cryptographic proofs for transaction verification, and complete automated HTTP regression test suites using 'go test'."
    ],
    architecture: `
      <div class="p-4 rounded-xl bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/70 font-mono text-xs text-slate-800 dark:text-slate-300 space-y-2">
        <div class="text-indigo-600 dark:text-indigo-400 font-bold">// High-Availability Routing Pipeline</div>
        <div>1. Inbound Transaction ➔ Role-Restricted REST Endpoints (Go / HTTP)</div>
        <div>2. Circuit Breaker Evaluation (CLOSED ➔ OPEN on failure spike)</div>
        <div>3. Fallback Route / Durable Offline Queue with Idempotent Replay</div>
        <div>4. State-Transition Persistence (PostgreSQL ACID storage)</div>
        <div>5. Merkle Tree Cryptographic Verification ➔ Zero-Tampering Proof</div>
      </div>
    `,
    links: [
      { text: "GitHub Organization", url: "https://github.com/Abhiakhi1", icon: "fab fa-github" }
    ]
  },
  cyber: {
    title: "Quad-Layer Industrial Cyber-Defense Framework",
    badge: "Published Research & AI Security",
    stack: ["Python", "PyTorch", "BERT", "BiLSTM", "GNN", "PPO Reinforcement Learning", "IEEE & SSRN"],
    overview: "A co-authored, cutting-edge multi-modal industrial security defense framework that integrates deep sequential modeling, graph representations, and reinforcement learning agents to safeguard critical cyber-physical infrastructure.",
    achievements: [
      "Achieved 97.4% accuracy, 98.3% recall, and 0.991 AUC (massively outperforming the 88.2% network-only baseline) by orchestrating four heterogeneous detectors: CNN-BiLSTM, ST-Graph-BERT, LSTM autoencoder, and RGAT over network, sensor, topology, and hardware metrics.",
      "Slashed false-positive alerts by 68% through an innovative adaptive meta-learning fusion engine with a hardware-priority weight floor mechanism.",
      "Contained high-severity industrial security threats within 400 milliseconds via an autonomous Proximal Policy Optimization (PPO) reinforcement learning mitigation agent.",
      "Research published and indexed in IEEE Xplore and SSRN repositories."
    ],
    architecture: `
      <div class="p-4 rounded-xl bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-700/70 font-mono text-xs text-slate-800 dark:text-slate-300 space-y-2">
        <div class="text-indigo-600 dark:text-indigo-400 font-bold">// 4-Tier Heterogeneous Defense Engine</div>
        <div>Tier 1: CNN-BiLSTM ➔ Packet-level anomaly detection</div>
        <div>Tier 2: ST-Graph-BERT ➔ Sensor time-series & spatial correlation</div>
        <div>Tier 3: RGAT (Relational Graph Attention) ➔ Topology-wide threat propagation</div>
        <div>Tier 4: Adaptive Meta-Learning Fusion Engine ➔ 68% False-Positive Reduction</div>
        <div>Mitigation: PPO Reinforcement Learning Agent ➔ Action execution &lt; 400ms</div>
      </div>
    `,
    links: [
      { text: "IEEE Xplore Paper", url: "https://ieeexplore.ieee.org/document/11663752", icon: "fas fa-book-open" },
      { text: "SSRN Publication", url: "https://papers.ssrn.com/sol3/papers.cfm?abstract_id=5875882", icon: "fas fa-file-alt" }
    ]
  }
};

function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalTitle = document.getElementById('modal-title');
  const modalBadge = document.getElementById('modal-badge');
  const modalOverview = document.getElementById('modal-overview');
  const modalStack = document.getElementById('modal-stack');
  const modalAchievements = document.getElementById('modal-achievements');
  const modalArchitecture = document.getElementById('modal-architecture');
  const modalLinks = document.getElementById('modal-links');

  if (!modal) return;

  document.querySelectorAll('.open-modal-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projKey = btn.getAttribute('data-project');
      const data = projectDetails[projKey];
      if (!data) return;

      modalTitle.textContent = data.title;
      modalBadge.textContent = data.badge;
      modalOverview.textContent = data.overview;

      modalStack.innerHTML = data.stack.map(s => 
        `<span class="tech-tag">${s}</span>`
      ).join('');

      modalAchievements.innerHTML = data.achievements.map(a => 
        `<li class="flex items-start gap-2.5">
          <i class="fas fa-check-circle text-indigo-600 dark:text-indigo-400 mt-1 flex-shrink-0 text-sm"></i>
          <span class="text-slate-700 dark:text-slate-300 leading-relaxed text-sm">${a}</span>
        </li>`
      ).join('');

      modalArchitecture.innerHTML = data.architecture;

      modalLinks.innerHTML = data.links.map(l => 
        `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="btn-primary text-xs py-2 px-3.5">
          <i class="${l.icon}"></i> ${l.text}
        </a>`
      ).join('');

      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) closeModal();
  });
}

/* ============================================================
   8. Copy To Clipboard & Toast System
============================================================ */
function showToast(message) {
  let toast = document.getElementById('toast-notice');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notice';
    toast.className = 'toast-notice';
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i class="fas fa-check-circle text-emerald-400 text-lg"></i> <span>${message}</span>`;
  toast.classList.add('show');

  setTimeout(() => {
    toast.classList.remove('show');
  }, 3200);
}

function initCopyActions() {
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      const label = btn.getAttribute('data-label') || 'Copied';

      navigator.clipboard.writeText(textToCopy).then(() => {
        showToast(`${label} copied to clipboard!`);
      }).catch(() => {
        // Fallback
        const textarea = document.createElement('textarea');
        textarea.value = textToCopy;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        showToast(`${label} copied!`);
      });
    });
  });
}

/* ============================================================
   9. Mobile Navigation Drawer
============================================================ */
function initMobileNav() {
  const toggleBtn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  const links = document.querySelectorAll('.mobile-nav-link');

  if (!toggleBtn || !menu) return;

  toggleBtn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
    const icon = toggleBtn.querySelector('i');
    if (icon) {
      icon.classList.toggle('fa-bars');
      icon.classList.toggle('fa-times');
    }
  });

  links.forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.add('hidden');
      const icon = toggleBtn.querySelector('i');
      if (icon) {
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-times');
      }
    });
  });
}

/* ============================================================
   10. Contact Form Handler
============================================================ */
function initContactForm() {
  const form = document.getElementById('portfolio-contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name')?.value || '';
    const email = document.getElementById('contact-email')?.value || '';
    const subject = document.getElementById('contact-subject')?.value || 'Portfolio Contact Inquiry';
    const message = document.getElementById('contact-message')?.value || '';

    if (!name || !email || !message) {
      showToast('Please fill in all required fields.');
      return;
    }

    // Launch mailto for direct delivery
    const mailtoLink = `mailto:abhijeettakale65@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} (${email})\n\nMessage:\n${message}`)}`;
    window.location.href = mailtoLink;

    showToast('Opening your email client to send message!');
    form.reset();
  });
}
