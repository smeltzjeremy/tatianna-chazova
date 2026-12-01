// Shared behaviour for every page: current-page marking, the mobile
// glass menu, scroll reveal, and the contact form (composes a text
// message to Tatianna in the visitor's own messaging app).

document.documentElement.classList.add('js');

function markCurrentPage(): void {
  const path = window.location.pathname;
  const page =
    path.endsWith('/') || path === ''
      ? 'index.html'
      : (path.split('/').pop() ?? 'index.html');
  document.querySelectorAll<HTMLAnchorElement>('.nav-links a').forEach((a) => {
    const href = a.getAttribute('href') ?? '';
    if (href === page) {
      a.setAttribute('aria-current', 'page');
    }
  });
}

function wireMenu(): void {
  const button = document.querySelector<HTMLButtonElement>('.menu-button');
  const links = document.querySelector<HTMLElement>('.nav-links');
  if (!button || !links) return;
  button.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    button.setAttribute('aria-expanded', String(open));
  });
  links.addEventListener('click', (event) => {
    if ((event.target as HTMLElement).closest('a')) {
      links.classList.remove('open');
      button.setAttribute('aria-expanded', 'false');
    }
  });
}

function wireReveal(): void {
  const items = document.querySelectorAll<HTMLElement>('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );
  items.forEach((el) => observer.observe(el));
}

function wireContactForm(): void {
  const form = document.querySelector<HTMLFormElement>('#contact-form');
  if (!form) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const service = String(data.get('service') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    const lines = [
      `Hi Tatianna, this is ${name || 'a new client'}.`,
      service ? `I'm reaching out about: ${service}.` : '',
      message,
    ].filter(Boolean);
    const body = encodeURIComponent(lines.join(' '));
    window.location.href = `sms:+17176082560?&body=${body}`;
  });
}

function setYear(): void {
  document.querySelectorAll<HTMLElement>('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
}

markCurrentPage();
wireMenu();
wireReveal();
wireContactForm();
setYear();
