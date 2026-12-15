/* Utilidades puras, compartidas por la interfaz y las pruebas. */
(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.IconectandoContact = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  function clean(value, max = 800) { return String(value || '').replace(/\u0000/g, '').trim().slice(0, max); }
  function message(data) {
    return [
      'Hola, equipo de iconectando.',
      `Soy ${clean(data.name, 80)}${clean(data.company, 100) ? ' de ' + clean(data.company, 100) : ''}.`,
      `Me interesa: ${clean(data.service, 100)}.`,
      `Mi proyecto: ${clean(data.details)}`
    ].join('\n');
  }
  function whatsappUrl(phone, text) {
    const digits = String(phone).replace(/\D/g, '');
    if (!/^\d{10,15}$/.test(digits)) throw new Error('Número de WhatsApp no válido');
    return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
  }
  return { clean, message, whatsappUrl };
});
