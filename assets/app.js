'use strict';
// Accessible mobile nav, filter buttons, case-study details, and quick contact.
const caseStudies = {
  schoolsuite: {
    title: 'SchoolSuite360', category: 'EDUCATION SAAS · FULL-STACK', image: 'schoolsuite.webp',
    intro: 'A multi-role school management platform connecting classroom processes, administrators, teachers, students, and academic records.',
    contributions: [
      'Developed student and staff management, attendance tracking, academic records, and reporting workflows.',
      'Implemented CBT assessment features, score computation, and term-by-term performance analysis.',
      'Built and maintained PHP/MySQL application functionality, access-controlled workflows, and school operations tooling.'
    ], stack: ['PHP', 'MySQL', 'JavaScript', 'jQuery', 'Assessment systems'], url: 'https://schoolsuite360.com'
  },
  controlxy: {
    title: 'ControlXY', category: 'IOT · BACKEND & CLOUD', image: 'controlxy.webp',
    intro: 'A cloud-connected IoT platform for live energy monitoring, remote device management, and appliance automations.',
    contributions: [
      'Developed backend services and REST APIs in Node.js/Express for account, device, and telemetry workflows.',
      'Integrated MQTT communication with MongoDB and Firebase services for real-time device state and energy usage.',
      'Worked on Linux cloud deployment, production troubleshooting, and integration with ESP32-based hardware.'
    ], stack: ['Node.js', 'Express', 'MongoDB', 'MQTT', 'Firebase', 'GCP'], url: 'https://controlxy.com'
  },
  inventory: {
    title: 'XanderTrade Inventory System', category: 'FULFILMENT · BUSINESS OPERATIONS', image: 'inventory.webp',
    intro: 'An inventory and fulfilment platform used to manage product handling and streamline operations behind a multivendor marketplace.',
    contributions: [
      'Built workflows for stock receiving, order handling, inspection, packaging, shipment preparation, and returns.',
      'Developed reporting and visibility for inventory operations and fulfilment activity.',
      'Integrated marketplace data and order flows with XanderTrade using a custom WordPress inventory bridge.'
    ], stack: ['Inventory systems', 'Workflow design', 'Database design', 'API integrations'], url: 'https://inventory.xandertrade.com'
  },
  marketplace: {
    title: 'XanderTrade Marketplace', category: 'WORDPRESS · E-COMMERCE', image: 'marketplace.webp',
    intro: 'A multivendor online marketplace customized to support a business-specific set of vendor, payment, promotional, and fulfilment rules.',
    contributions: [
      'Customized WordPress, WooCommerce, and Dokan workflows to support marketplace operations.',
      'Developed custom plugins including a Currency Converter, Payout Manager, PromoGuard, Inventory Bridge, and Core Logic.',
      'Implemented payment and promotion integrations, maintained the live website, and worked with marketing and operations teams.'
    ], stack: ['WordPress', 'WooCommerce', 'Dokan', 'PHP', 'Custom plugins'], url: 'https://xandertrade.com'
  },
  swiftshare: {
    title: 'SwiftShare', category: 'BROWSER EXTENSION · PRODUCTIVITY', image: 'swiftshare.webp',
    intro: 'A Chrome extension focused on sharing snippets, text, and files without repeatedly switching browser tabs.',
    contributions: [
      'Built the browser-based sharing workflow and side-panel experience.',
      'Worked on the interface for handling text, snippets, and file sharing.',
      'Developed the product using JavaScript and browser extension capabilities.'
    ], stack: ['JavaScript', 'Chrome extension APIs', 'Browser UI'], url: 'https://textclipper.vercel.app/'
  },
  xamverse: {
    "title": "XamVerse",
    "category": "EDTECH · OFFLINE-FIRST",
    "intro": "An offline-first examination system designed for schools and exam centres where internet access may be unreliable.",
    "contributions": [
      "Designing examination workflows that can continue without a continuous internet connection.",
      "Building local data persistence and synchronization between examination devices.",
      "Developing exam delivery and administration interfaces."
    ],
    "stack": [
      "Next.js",
      "React",
      "TypeScript",
      "Offline-first architecture"
    ],
    "url": "https://xamverse.com",
    "image": "xamverse.svg"
  },
  novella: {
    "title": "Novella",
    "category": "BUSINESS SAAS · AI",
    "intro": "A standalone business intelligence and management platform, formerly BizzGrowth, built to help business owners understand operations and make better decisions.",
    "contributions": [
      "Building a web-based business management and AI-assisted analysis experience.",
      "Developing business data workflows and third-party integrations.",
      "Working on database-backed application architecture and cloud deployment."
    ],
    "stack": [
      "Next.js",
      "PostgreSQL",
      "AI integrations",
      "Cloud deployment"
    ],
    "url": "https://novella.com",
    "image": "novella.svg"
  },
  swiftermanager: {
    "title": "SwifterManager",
    "category": "PROJECT MANAGEMENT · SAAS",
    "intro": "A project and task management platform, formerly FlowDeck, designed to help teams organize work and track progress.",
    "contributions": [
      "Building project, task, timeline and dashboard workflows.",
      "Developing collaboration, attachment and integration features.",
      "Maintaining application authentication, deployment and responsive interfaces."
    ],
    "stack": [
      "Next.js",
      "React",
      "PostgreSQL",
      "Cloud deployment"
    ],
    "url": "https://swiftermanager.com",
    "image": "swiftermanager.svg"
  },
  chairmansoffice: {
    "title": "Chairman's Office",
    "category": "AI · BUSINESS SIMULATION",
    "intro": "An immersive business simulation in which users manage a fictional enterprise through an executive phone interface and AI-driven characters.",
    "contributions": [
      "Developing a progressive web app with calls, messages, contacts and calendar workflows.",
      "Building persistent conversations and character-driven business events.",
      "Exploring voice integrations and autonomous character actions."
    ],
    "stack": [
      "Next.js",
      "PostgreSQL",
      "PWA",
      "AI voice integrations"
    ],
    "url": "https://chairmansoffice.com",
    "image": "chairmansoffice.svg"
  }
};

const filters = [...document.querySelectorAll('[data-filter]')];
const cards = [...document.querySelectorAll('[data-project]')];
filters.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  filters.forEach(item => {
    const selected = item === button;
    item.classList.toggle('is-active', selected);
    item.setAttribute('aria-pressed', String(selected));
  });
  cards.forEach(card => { card.hidden = filter !== 'all' && !card.dataset.category.split(' ').includes(filter); });
}));

const menuButton = document.getElementById('menuButton');
const mobileNav = document.getElementById('mobileNav');
function closeMenu() { mobileNav.hidden = true; menuButton.setAttribute('aria-expanded','false'); menuButton.setAttribute('aria-label','Open navigation'); }
menuButton.addEventListener('click', () => {
  const opening = mobileNav.hidden;
  mobileNav.hidden = !opening;
  menuButton.setAttribute('aria-expanded', String(opening));
  menuButton.setAttribute('aria-label', opening ? 'Close navigation':'Open navigation');
});
mobileNav.querySelectorAll('a').forEach(a => a.addEventListener('click',closeMenu));
window.addEventListener('resize', () => { if (window.innerWidth > 850) closeMenu(); });

const modal = document.getElementById('caseModal');
const modalImage = document.getElementById('modalImage');
const modalTitle = document.getElementById('modalTitle');
const modalCategory = document.getElementById('modalCategory');
const modalIntro = document.getElementById('modalIntro');
const modalContributions = document.getElementById('modalContributions');
const modalStack = document.getElementById('modalStack');
const modalProduct = document.getElementById('modalProduct');
let focusedBefore = null;
function openCase(id) {
  const entry = caseStudies[id]; if (!entry) return;
  focusedBefore = document.activeElement;
  modalImage.src = document.querySelector('[data-project="' + id + '"] .project-cover img')?.src || ('assets/images/' + entry.image);
  modalImage.alt = entry.title + ' project preview';
  modalTitle.textContent = entry.title;
  modalCategory.textContent = entry.category;
  modalIntro.textContent = entry.intro;
  modalContributions.replaceChildren(...entry.contributions.map(str => { const li = document.createElement('li'); li.textContent = str; return li; }));
  modalStack.replaceChildren(...entry.stack.map(str => { const span = document.createElement('span'); span.textContent = str; return span; }));
  modalProduct.href = entry.url;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  modal.querySelector('.modal-x').focus();
}
function closeCase(){modal.hidden = true; document.body.style.overflow = ''; focusedBefore?.focus();}
document.querySelectorAll('[data-open-case]').forEach(button => button.addEventListener('click', () => openCase(button.dataset.openCase)));
document.querySelectorAll('[data-close-modal]').forEach(button => button.addEventListener('click', closeCase));
document.addEventListener('keydown', event => {
  if (modal.hidden) return;
  if (event.key === 'Escape') {closeCase();return;}
  if (event.key !== 'Tab') return;
  const focusable = [...modal.querySelectorAll('button:not([hidden]), a[href]:not([hidden])')];
  const first = focusable[0], last = focusable.at(-1);
  if (event.shiftKey && document.activeElement === first) {event.preventDefault();last.focus();}
  else if (!event.shiftKey && document.activeElement === last) {event.preventDefault();first.focus();}
});

let toastTimer;
document.getElementById('copyEmail').addEventListener('click', async () => {
  const email = 'kosokodaniel@gmail.com';
  let copied = false;
  try { await navigator.clipboard.writeText(email); copied = true; }
  catch {
    try {
      const input = document.createElement('textarea'); input.value=email;
      input.style.cssText='position:fixed;opacity:0'; document.body.append(input);input.select();
      copied = document.execCommand('copy'); input.remove();
    } catch { copied=false; }
  }
  const toast=document.getElementById('toast');
  toast.textContent=copied?'Email address copied':'Copy manually: '+email;
  toast.hidden=false;clearTimeout(toastTimer);
  toastTimer=setTimeout(()=>{toast.hidden=true;},2800);
});
document.getElementById('year').textContent = String(new Date().getFullYear());
