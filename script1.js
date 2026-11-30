const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');

function closeMenu() {
  if (!menuToggle || !mainNav) return;
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Abrir menu');
  mainNav.classList.remove('is-open');
}

menuToggle?.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Abrir menu' : 'Fechar menu');
  mainNav?.classList.toggle('is-open', !isOpen);
});

mainNav?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeMenu();
});

document.addEventListener('click', (event) => {
  if (menuToggle?.getAttribute('aria-expanded') === 'true' && !event.target.closest('.nav-wrap')) {
    closeMenu();
  }
});

const callForm = document.querySelector('#call-form');
const returnPhone = document.querySelector('#caller-phone');
const formNote = document.querySelector('#form-note');
const whatsappNumber = '5551999974447'; // (51) 99997-4447

returnPhone?.addEventListener('input', () => returnPhone.setCustomValidity(''));

callForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!callForm.reportValidity()) return;

  const phoneDigits = returnPhone.value.replace(/\D/g, '');
  if (phoneDigits.length < 10 || phoneDigits.length > 13) {
    returnPhone.setCustomValidity('Informe um telefone válido com DDD.');
    returnPhone.reportValidity();
    return;
  }

  const fields = new FormData(callForm);
  const message = [
    '*NOVO CHAMADO — CRISTIAN GUINCHOS*',
    '',
    `*Nome:* ${fields.get('name').trim()}`,
    `*Telefone para retorno:* ${fields.get('contactPhone').trim()}`,
    `*Tipo de atendimento:* ${fields.get('service')}`,
    `*Local de origem:* ${fields.get('origin').trim()}`,
    `*Destino:* ${fields.get('destination').trim() || 'Não informado'}`,
    `*Detalhes:* ${fields.get('details').trim() || 'Não informado'}`,
  ].join('\n');

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  const whatsappWindow = window.open(whatsappUrl, '_blank');
  if (whatsappWindow) {
    whatsappWindow.opener = null;
  } else {
    formNote.textContent = 'Não foi possível abrir o WhatsApp. Use o botão de contato ou ligue para (51) 99997-4447.';
    formNote.classList.add('form-note--error');
  }
});
