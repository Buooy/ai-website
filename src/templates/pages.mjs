import {
  approachPage,
  capabilitiesPage,
  companyPage,
  contactPage,
  homePage,
} from "../data/site.mjs";
import { renderLayout, renderPageHero, renderSectionHeader } from "./layout.mjs";

function renderBulletList(items) {
  return `<ul class="bullet-list">${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
}

function renderPillarCards(items, extraClass = "") {
  return `<div class="card-grid ${extraClass}">
    ${items
      .map(
        (item, index) => `<article class="card reveal-delay-${Math.min(index + 1, 5)}" data-reveal>
          <h3>${item.title}</h3>
          <p>${item.text}</p>
        </article>`,
      )
      .join("")}
  </div>`;
}

function renderHomeContent() {
  const heroDeck = `<aside class="hero-panel" data-reveal>
    <div class="hero-panel__eyebrow">${homePage.hero.deckTitle}</div>
    <div class="hero-panel__stack">
      ${homePage.hero.deckItems
        .map(
          (item) => `<div class="hero-panel__item">
            <p class="hero-panel__label">${item.label}</p>
            <p>${item.text}</p>
          </div>`,
        )
        .join("")}
    </div>
    <div class="hero-panel__tags">
      ${homePage.hero.clientTags.map((tag) => `<span>${tag}</span>`).join("")}
    </div>
  </aside>`;

  const homeHero = `<section class="home-hero">
    <div class="shell home-hero__grid">
      <div class="home-hero__copy">
        <p class="eyebrow" data-reveal>${homePage.hero.eyebrow}</p>
        <h1 class="hero-title" data-reveal>${homePage.hero.title}</h1>
        <p class="lede" data-reveal>${homePage.hero.intro}</p>
        <div class="button-row" data-reveal>
          <a class="button button--primary" href="${homePage.hero.primaryCta.href}">${homePage.hero.primaryCta.label}</a>
          <a class="button button--secondary" href="${homePage.hero.secondaryCta.href}">${homePage.hero.secondaryCta.label}</a>
        </div>
      </div>
      <div class="home-hero__visual">
        ${heroDeck}
        <div class="hero-device-frame" data-reveal>
          <img src="/assets/images/editorial/device-black.jpg" alt="Dark editorial illustration of device interfaces" width="1365" height="768">
        </div>
      </div>
    </div>
  </section>`;

  const executionSequence = `<div class="sequence-grid">
    ${homePage.executionLanes
      .map(
        (item, index) => `<article class="sequence-card reveal-delay-${Math.min(index + 1, 5)}" data-reveal>
          <p class="sequence-card__step">0${index + 1}</p>
          <h3>${item.title}</h3>
          <p>${item.text}</p>
        </article>`,
      )
      .join("")}
  </div>`;

  return `${homeHero}
  <section class="section section--surface">
    <div class="shell">
      ${renderSectionHeader({
        eyebrow: "Where we work",
        title: "Three intervention points for organisations under AI pressure.",
        intro:
          "We engage where leadership needs both judgement and delivery: product, transformation, and executive capability.",
      })}
      ${renderPillarCards(homePage.vantagePoints)}
    </div>
  </section>
  <section class="section section--ink">
    <div class="shell">
      ${renderSectionHeader({
        eyebrow: "Execution architecture",
        title: "A sequence built to survive operating reality.",
        intro:
          "The work only compounds when scope, product design, governance, and adoption are treated as one system.",
      })}
      ${executionSequence}
    </div>
  </section>
  <section class="section section--surface">
    <div class="shell">
      ${renderSectionHeader({
        eyebrow: "What clients get",
        title: "A stronger operating position after the first release.",
        intro:
          "The value is not only in what ships. It is in the quality of the system your team is able to run after launch.",
      })}
      ${renderPillarCards(homePage.outcomes, "card-grid--wide")}
    </div>
  </section>
  <section class="section section--closing">
    <div class="shell closing-panel" data-reveal>
      <p class="eyebrow">Start here</p>
      <h2>${homePage.closing}</h2>
      <div class="button-row">
        <a class="button button--primary" href="/contact/">Discuss a mandate</a>
        <a class="button button--secondary" href="/approach/">See the approach</a>
      </div>
    </div>
  </section>`;
}

function renderCapabilitiesContent() {
  return `${renderPageHero({
    ...capabilitiesPage.hero,
    actions: [
      { label: "Talk to Buooy", href: "/contact/" },
      { label: "See the approach", href: "/approach/", secondary: true },
    ],
  })}
  <section class="section section--surface">
    <div class="shell">
      ${renderSectionHeader({
        eyebrow: "Capability tracks",
        title: "Three ways we engage across strategy, build, and enablement.",
      })}
      <div class="stack-grid">
        ${capabilitiesPage.tracks
          .map(
            (track, index) => `<article class="stack-card reveal-delay-${Math.min(index + 1, 5)}" data-reveal>
              <h3>${track.title}</h3>
              <p>${track.summary}</p>
              ${renderBulletList(track.bullets)}
            </article>`,
          )
          .join("")}
      </div>
    </div>
  </section>
  <section class="section section--ink">
    <div class="shell matrix-grid">
      <div class="matrix-panel" data-reveal>
        <p class="eyebrow">AI disciplines</p>
        <h2>Technical depth where it matters.</h2>
        <div class="chip-field chip-field--tight">
          ${capabilitiesPage.disciplines.map((item) => `<span class="chip">${item}</span>`).join("")}
        </div>
      </div>
      <div class="matrix-panel" data-reveal>
        <p class="eyebrow">Service layers</p>
        <h2>Strategic coverage around the build.</h2>
        <div class="chip-field chip-field--tight">
          ${capabilitiesPage.serviceLayers.map((item) => `<span class="chip">${item}</span>`).join("")}
        </div>
      </div>
    </div>
  </section>
  <section class="section section--surface-alt">
    <div class="shell">
      ${renderSectionHeader({
        eyebrow: "Delivery outputs",
        title: "What a serious engagement should leave behind.",
      })}
      ${renderPillarCards(capabilitiesPage.deliverables)}
    </div>
  </section>`;
}

function renderApproachContent() {
  return `${renderPageHero({
    ...approachPage.hero,
    actions: [
      { label: "Discuss an engagement", href: "/contact/" },
      { label: "Explore capabilities", href: "/capabilities/", secondary: true },
    ],
  })}
  <section class="section section--surface">
    <div class="shell">
      ${renderSectionHeader({
        eyebrow: "Delivery sequence",
        title: "Four phases from mandate to embedded capability.",
      })}
      <div class="timeline">
        ${approachPage.phases
          .map(
            (item, index) => `<article class="timeline__item reveal-delay-${Math.min(index + 1, 5)}" data-reveal>
              <div class="timeline__marker">${item.step}</div>
              <div class="timeline__content">
                <h3>${item.title}</h3>
                <p>${item.text}</p>
              </div>
            </article>`,
          )
          .join("")}
      </div>
    </div>
  </section>
  <section class="section section--surface-alt">
    <div class="shell">
      ${renderSectionHeader({
        eyebrow: "Engagement models",
        title: "Different entry points. One operating philosophy.",
      })}
      ${renderPillarCards(approachPage.engagementModels)}
    </div>
  </section>
  <section class="section section--ink">
    <div class="shell split-panel">
      <div class="panel" data-reveal>
        <p class="eyebrow">Principles</p>
        <h2>How the work stays honest.</h2>
        ${renderBulletList(approachPage.principles)}
      </div>
      <div class="panel" data-reveal>
        <p class="eyebrow">Questions we hear</p>
        <div class="faq-list">
          ${approachPage.faqs
            .map(
              (item) => `<details>
                <summary>${item.question}</summary>
                <p>${item.answer}</p>
              </details>`,
            )
            .join("")}
        </div>
      </div>
    </div>
  </section>`;
}

function renderCompanyContent() {
  return `${renderPageHero({
    ...companyPage.hero,
    actions: [
      { label: "Start a conversation", href: "/contact/" },
      { label: "See capabilities", href: "/capabilities/", secondary: true },
    ],
  })}
  <section class="section section--surface">
    <div class="shell">
      ${renderSectionHeader({
        eyebrow: "Why clients call",
        title: "Three reasons leadership teams choose Buooy.",
      })}
      ${renderPillarCards(companyPage.differentiators)}
    </div>
  </section>
  <section class="section section--ink">
    <div class="shell">
      ${renderSectionHeader({
        eyebrow: "Operating commitments",
        title: "The standards we hold during delivery.",
      })}
      ${renderPillarCards(companyPage.commitments, "card-grid--compact")}
    </div>
  </section>`;
}

function renderContactContent() {
  return `${renderPageHero({
    ...contactPage.hero,
    actions: [{ label: "Email Buooy", href: "mailto:aaron.lee@buooy.com" }],
  })}
  <section class="section section--surface">
    <div class="shell">
      ${renderSectionHeader({
        eyebrow: "Good starting points",
        title: "Three common reasons leaders reach out.",
      })}
      ${renderPillarCards(contactPage.pathways)}
    </div>
  </section>
  <section class="section section--surface-alt">
    <div class="shell split-panel">
      <div class="panel" data-reveal>
        <p class="eyebrow">What to send</p>
        <h2>The brief can be short. It just needs signal.</h2>
        ${renderBulletList(contactPage.checklist)}
      </div>
      <div class="panel panel--contact" data-reveal>
        <p class="eyebrow">Direct contact</p>
        <h2><a href="mailto:aaron.lee@buooy.com">aaron.lee@buooy.com</a></h2>
        <p>If there is a serious mandate, send the current situation, the sponsor, and the pressure behind the timeline. We can determine quickly whether the problem is well-shaped enough to move.</p>
        <div class="button-row">
          <a class="button button--primary" href="mailto:aaron.lee@buooy.com">Email now</a>
          <a class="button button--secondary" href="/company/">Why Buooy</a>
        </div>
      </div>
    </div>
  </section>`;
}

export function renderHomePage() {
  return renderLayout({
    title: homePage.title,
    description: homePage.description,
    path: "/",
    bodyClass: "page page--home",
    content: renderHomeContent(),
  });
}

export function renderCapabilitiesPage() {
  return renderLayout({
    title: capabilitiesPage.title,
    description: capabilitiesPage.description,
    path: "/capabilities/",
    bodyClass: "page page--capabilities",
    content: renderCapabilitiesContent(),
  });
}

export function renderApproachPage() {
  return renderLayout({
    title: approachPage.title,
    description: approachPage.description,
    path: "/approach/",
    bodyClass: "page page--approach",
    content: renderApproachContent(),
  });
}

export function renderCompanyPage() {
  return renderLayout({
    title: companyPage.title,
    description: companyPage.description,
    path: "/company/",
    bodyClass: "page page--company",
    content: renderCompanyContent(),
  });
}

export function renderContactPage() {
  return renderLayout({
    title: contactPage.title,
    description: contactPage.description,
    path: "/contact/",
    bodyClass: "page page--contact",
    content: renderContactContent(),
  });
}

export function render404Page() {
  return renderLayout({
    title: "Page Not Found | Buooy",
    description: "The page you requested could not be found.",
    path: "/404.html",
    bodyClass: "page page--404",
    content: `<section class="page-hero page-hero--404">
      <div class="shell page-hero__inner">
        <div class="page-hero__copy">
          <p class="eyebrow" data-reveal>Error</p>
          <h1 class="page-title" data-reveal>This page drifted off course.</h1>
          <p class="lede" data-reveal>The link may be outdated, or the page may have moved. The homepage is the best place to resume.</p>
          <div class="button-row" data-reveal>
            <a class="button button--primary" href="/">Return home</a>
            <a class="button button--secondary" href="/contact/">Contact Buooy</a>
          </div>
        </div>
      </div>
    </section>`,
  });
}
