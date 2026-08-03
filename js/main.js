// Menu movil
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
  }

  // ---- Acceso de huespedes ----
  // Cambia esta clave por la que le compartes a tus huespedes.
  // OJO: como este sitio es publico en GitHub Pages, cualquiera que revise
  // el codigo fuente puede ver esta clave. No es una barrera de seguridad real,
  // solo evita que la seccion aparezca a simple vista o en buscadores.
  const CLAVE_HUESPEDES = 'rocura2026';

  const form = document.getElementById('gate-form');
  if (form) {
    const input = document.getElementById('gate-input');
    const error = document.getElementById('gate-error');
    const gate = document.getElementById('gate-wrap');
    const content = document.getElementById('gate-content');

    if (sessionStorage.getItem('mr_acceso') === '1') {
      gate.classList.add('hidden');
      content.classList.remove('hidden');
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (input.value.trim().toLowerCase() === CLAVE_HUESPEDES.toLowerCase()) {
        sessionStorage.setItem('mr_acceso', '1');
        gate.classList.add('hidden');
        content.classList.remove('hidden');
        error.textContent = '';
      } else {
        error.textContent = 'Clave incorrecta. Revisa el mensaje de confirmacion de tu reserva.';
      }
    });
  }
});
