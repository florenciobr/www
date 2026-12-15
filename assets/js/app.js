(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const config = window.ICONECTANDO_CONFIG;
  const contact = window.IconectandoContact;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

  $$('[data-whatsapp]').forEach(link => { link.href = contact.whatsappUrl(config.whatsapp, config.greeting); });
  $$('[data-email]').forEach(link => { link.href = `mailto:${config.email}`; if (link.hasAttribute('data-email-text')) link.textContent = config.email; });
  $$('[data-phone-text]').forEach(el => { el.textContent = config.phoneDisplay; });
  $$('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });

  const toggle = $('#menu-toggle'), nav = $('#primary-nav');
  function closeMenu(returnFocus = false) {
    toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open');
    if (returnFocus) toggle.focus();
  }
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open)); nav.classList.toggle('is-open', open);
  });
  $$('a', nav).forEach(link => link.addEventListener('click', () => closeMenu()));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(true); });
  document.addEventListener('click', e => { if (!e.target.closest('.site-header')) closeMenu(); });
  matchMedia('(min-width: 901px)').addEventListener('change', () => closeMenu());

  const tabs = $$('[role="tab"]');
  function activate(tab, focus = false) {
    tabs.forEach(item => {
      const active = item === tab;
      item.setAttribute('aria-selected', String(active)); item.tabIndex = active ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
    });
    if (focus) tab.focus();
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab));
    tab.addEventListener('keydown', e => {
      let next;
      if (e.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (e.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      if (e.key === 'Home') next = 0;
      if (e.key === 'End') next = tabs.length - 1;
      if (next !== undefined) { e.preventDefault(); activate(tabs[next], true); }
    });
  });
  if (tabs.length) activate(tabs[0]);

  const filters = $$('[data-filter]');
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    let shown = 0;
    $$('[data-category]').forEach(card => {
      const visible = button.dataset.filter === 'all' || card.dataset.category === button.dataset.filter;
      card.hidden = !visible; if (visible) shown++;
    });
    $('#project-count').textContent = `${shown} proyectos en esta selección`;
  }));

  const serviceField = $('#service');
  $$('[data-service]').forEach(link => link.addEventListener('click', () => {
    serviceField.value = link.dataset.service;
    $('#contact-result').hidden = true;
  }));

  const form = $('#contact-form');
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = Object.fromEntries(new FormData(form).entries());
    const text = contact.message(data);
    $('#message-preview').textContent = text;
    $('#send-whatsapp').href = contact.whatsappUrl(config.whatsapp, text);
    $('#send-email').href = `mailto:${config.email}?subject=${encodeURIComponent('Consulta desde iconectando.com')}&body=${encodeURIComponent(text)}`;
    $('#contact-result').hidden = false;
    $('#result-title').focus({ preventScroll: true });
    $('#contact-result').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'nearest' });
  });
  form.addEventListener('input', () => { $('#contact-result').hidden = true; });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('in-view'); observer.unobserve(entry.target); } });
    }, { threshold: 0.1 });
    $$('.reveal').forEach(el => observer.observe(el));
  }
})();
