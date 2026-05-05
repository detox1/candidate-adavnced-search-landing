import { marked } from 'marked';
import './styles.css';
import { sections } from './content-map.js';

const app = document.querySelector('#app');

app.innerHTML = `
  <div class="page-bg"></div>
  <header class="header">
    <h1>Candidate Advanced Search</h1>
    <p>Full-Text, Semantic, and Hybrid search docs in one place.</p>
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
