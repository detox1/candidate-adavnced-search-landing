import { marked } from 'marked';
import './styles.css';
import { sections } from './content-map.js';

const app = document.querySelector('#app');

app.innerHTML = `
  <div class="page-bg"></div>

  <section class="hero" aria-label="Product hero">
    <div class="hero-glow hero-glow--1"></div>
    <div class="hero-glow hero-glow--2"></div>
    <div class="hero-glow hero-glow--3"></div>

    <div class="hero-inner">
      <div class="hero-badge">
        <span class="hero-badge__dot"></span>
        AI-Powered Search
      </div>

      <h1 class="hero-headline">
        Find the right talent<br>
        <span class="hero-headline__gradient">at the speed of thought</span>
      </h1>

      <p class="hero-sub">
        Combine full-text precision, semantic understanding, and hybrid ranking
        to surface the exact candidates your team needs — instantly.
      </p>

      <div class="hero-search-demo" aria-hidden="true">
        <span class="hero-search-demo__icon">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
        </span>
        <span class="hero-search-demo__text" id="hero-typing"></span>
        <span class="hero-search-demo__cursor"></span>
        <span class="hero-search-demo__tag">Semantic</span>
      </div>

      <div class="hero-ctas">
        <a href="#introduction" class="hero-cta hero-cta--primary">Get Started</a>
        <a href="#feature-doc" class="hero-cta hero-cta--ghost">Explore Features</a>
      </div>

      <div class="hero-stats">
        <div class="hero-stat">
          <span class="hero-stat__value">3×</span>
          <span class="hero-stat__label">Faster shortlisting</span>
        </div>
        <div class="hero-stat-divider"></div>
        <div class="hero-stat">
          <span class="hero-stat__value">97%</span>
          <span class="hero-stat__label">Semantic recall</span>
        </div>
        <div class="hero-stat-divider"></div>
        <div class="hero-stat">
          <span class="hero-stat__value">3</span>
          <span class="hero-stat__label">Search modes</span>
        </div>
      </div>
    </div>

    <div class="hero-chips" aria-hidden="true">
      <span class="hero-chip">Full-Text</span>
      <span class="hero-chip hero-chip--active">Semantic</span>
      <span class="hero-chip">Hybrid</span>
      <span class="hero-chip">pgvector</span>
      <span class="hero-chip">Embeddings</span>
      <span class="hero-chip">BM25</span>
    </div>
  </section>

  <header class="header">
    <h2 class="header-docs-title">Documentation</h2>
    <p>Browse the full reference for every search mode and workflow.</p>
  </header>
  <nav class="navbar" aria-label="Documentation sections"></nav>
  <main class="content" id="content" aria-live="polite"></main>
`;

const navbar = document.querySelector('.navbar');
const content = document.querySelector('#content');

function safeId(id) {
  return id.replace(/[^a-z0-9-]/gi, '').toLowerCase();
}

function getActiveId() {
  const raw = window.location.hash.replace('#', '').trim();
  if (!raw) {
    return sections[0].id;
  }

  const exists = sections.some((section) => section.id === raw);
  return exists ? raw : sections[0].id;
}

function renderNav(activeId) {
  navbar.innerHTML = '';

  sections.forEach((section) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `nav-item${section.id === activeId ? ' active' : ''}`;
    button.textContent = section.label;
    button.setAttribute('aria-current', section.id === activeId ? 'page' : 'false');
    button.dataset.section = section.id;
    button.addEventListener('click', () => {
      window.location.hash = safeId(section.id);
    });
    navbar.appendChild(button);
  });
}

function renderContent(activeId) {
  const section = sections.find((item) => item.id === activeId) ?? sections[0];
  const html = marked.parse(section.markdown, { breaks: true });

  content.innerHTML = `
    <article class="doc-card">
      <h2>${section.title}</h2>
      <div class="doc-body">${html}</div>
    </article>
  `;
}

function render() {
  const activeId = getActiveId();
  renderNav(activeId);
  renderContent(activeId);
}

window.addEventListener('hashchange', render);
render();

// Hero typing animation
(function heroTyping() {
  const el = document.getElementById('hero-typing');
  if (!el) return;

  const phrases = [
    'senior React engineer, remote, 5+ yrs',
    'ML engineer with PyTorch experience',
    'product designer, fintech background',
    'backend engineer, Rust or Go',
    'data scientist, NLP specialist',
  ];

  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;
  let pause = 0;

  function tick() {
    const phrase = phrases[phraseIdx];

    if (pause > 0) {
      pause--;
      setTimeout(tick, 80);
      return;
    }

    if (!deleting) {
      charIdx++;
      el.textContent = phrase.slice(0, charIdx);
      if (charIdx === phrase.length) {
        deleting = true;
        pause = 22;
      }
      setTimeout(tick, 55);
    } else {
      charIdx--;
      el.textContent = phrase.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        pause = 6;
      }
      setTimeout(tick, 30);
    }
  }

  tick();
}());
