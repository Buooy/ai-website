import { site } from "../data/site.mjs";

function renderNavigationLinks(currentPath) {
  return site.navigation
    .map((item) => {
      const isActive = currentPath === item.href;
      const active = isActive ? ' class="is-active" aria-current="page"' : "";
      return `<a href="${item.href}"${active}>${item.label}</a>`;
    })
    .join("");
}

function renderFooterLinks() {
  return site.footerLinks
    .map((item) => `<li><a href="${item.href}">${item.label}</a></li>`)
    .join("");
}

export function renderLayout({ title, description, path, bodyClass, content }) {
  const canonicalUrl = new URL(path, site.domain).toString();
  const socialImage = new URL(site.socialImage, site.domain).toString();

  return `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${title}</title>
    <meta name="description" content="${description}">
    <meta name="theme-color" content="#0d1624">
    <meta name="robots" content="index, follow">
    <link rel="canonical" href="${canonicalUrl}">
    <meta property="og:type" content="website">
    <meta property="og:site_name" content="${site.name}">
    <meta property="og:title" content="${title}">
    <meta property="og:description" content="${description}">
    <meta property="og:url" content="${canonicalUrl}">
    <meta property="og:image" content="${socialImage}">
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="${title}">
    <meta name="twitter:description" content="${description}">
    <meta name="twitter:image" content="${socialImage}">
    <link rel="icon" type="image/png" href="/assets/images/brand/symbol-square.png">
    <link rel="apple-touch-icon" href="/assets/images/brand/symbol-square.png">
    <link rel="manifest" href="/site.webmanifest">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/assets/site.css">
  </head>
  <body class="${bodyClass}">
    <a class="skip-link" href="#main-content">Skip to main content</a>
    <header class="site-header" data-site-header>
      <div class="shell site-header__inner">
        <a class="site-logo" href="/" aria-label="Buooy home">
          <img src="/assets/images/brand/symbol-square.png" alt="" aria-hidden="true" width="32" height="32">
          <img src="/assets/images/brand/name-square.png" alt="Buooy" width="82" height="32">
        </a>
        <nav class="site-nav" aria-label="Primary">
          <div class="site-nav__links">
            ${renderNavigationLinks(path)}
          </div>
          <a class="button button--primary site-nav__cta" href="/contact/">Start a Conversation</a>
          <button class="menu-button" type="button" aria-expanded="false" aria-controls="mobile-menu">
            <span class="menu-button__line"></span>
            <span class="menu-button__line"></span>
            <span class="menu-button__line"></span>
            <span class="visually-hidden">Open menu</span>
          </button>
        </nav>
      </div>
      <div class="mobile-menu" id="mobile-menu" aria-label="Mobile navigation" aria-hidden="true" hidden>
        <div class="shell mobile-menu__inner">
          <div class="mobile-menu__links">
            ${renderNavigationLinks(path)}
            <a class="button button--primary" href="/contact/">Start a Conversation</a>
          </div>
        </div>
      </div>
    </header>
    <main id="main-content">
      ${content}
    </main>
    <footer class="site-footer">
      <div class="shell site-footer__grid">
        <div class="site-footer__brand">
          <a class="site-logo" href="/" aria-label="Buooy home">
            <img src="/assets/images/brand/symbol-square.png" alt="" aria-hidden="true" width="28" height="28">
            <img src="/assets/images/brand/name-square.png" alt="Buooy" width="72" height="28">
          </a>
          <p>${site.tagline}</p>
          <a class="footer-email" href="mailto:${site.email}">${site.email}</a>
        </div>
        <div class="site-footer__nav">
          <p class="footer-heading">Navigate</p>
          <ul>
            ${renderFooterLinks()}
          </ul>
        </div>
        <div class="site-footer__nav">
          <p class="footer-heading">What we do</p>
          <ul>
            <li><a href="/capabilities/">Agentic AI implementation</a></li>
            <li><a href="/capabilities/">Enterprise AI transformation</a></li>
            <li><a href="/capabilities/">Executive AI enablement</a></li>
          </ul>
        </div>
      </div>
      <div class="shell site-footer__bottom">
        <p>&copy; ${site.year} ${site.name}. All rights reserved.</p>
      </div>
    </footer>
    <script src="/assets/site.js" defer></script>
  </body>
</html>`;
}

export function renderPageHero({ eyebrow, title, intro, actions = [] }) {
  const actionMarkup = actions.length
    ? `<div class="button-row" data-reveal>
        ${actions
          .map((action) => `<a class="button ${action.secondary ? "button--secondary" : "button--primary"}" href="${action.href}">${action.label}</a>`)
          .join("")}
      </div>`
    : "";

  return `<section class="page-hero">
    <div class="shell page-hero__inner">
      <div class="page-hero__copy">
        <p class="eyebrow" data-reveal>${eyebrow}</p>
        <h1 class="page-title" data-reveal>${title}</h1>
        <p class="lede" data-reveal>${intro}</p>
        ${actionMarkup}
      </div>
    </div>
  </section>`;
}

export function renderSectionHeader({ eyebrow, title, intro }) {
  const introMarkup = intro ? `<p class="section-intro">${intro}</p>` : "";

  return `<div class="section-header" data-reveal>
    <p class="eyebrow">${eyebrow}</p>
    <h2>${title}</h2>
    ${introMarkup}
  </div>`;
}
