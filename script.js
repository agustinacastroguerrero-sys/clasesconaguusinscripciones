const form = document.querySelector('#signup-form');
const ageInput = document.querySelector('#edad');
const message = document.querySelector('#form-message');
const whatsappNumber = '1133462060';

function showAgeNotice() {
  const age = Number(ageInput.value);
  if (ageInput.value && Number.isFinite(age) && age < 7) {
    message.textContent = '¡Gracias por tu interés! Las clases son a partir de los 7 años.';
    message.classList.remove('success');
    return false;
  }
  if (ageInput.value && Number.isFinite(age) && age >= 7) {
    message.textContent = '';
  }
  return true;
}

ageInput.addEventListener('input', showAgeNotice);

document.querySelector('#year').textContent = new Date().getFullYear();

form.addEventListener('submit', (event) => {
  event.preventDefault();
  message.classList.remove('success');

  if (!form.reportValidity()) return;
  if (!showAgeNotice()) return;

  const data = new FormData(form);
  const experiences = data.getAll('experiencia');
  const name = String(data.get('nombre')).trim();
  const surname = String(data.get('apellido')).trim();
  const age = Number(data.get('edad'));
  const other = String(data.get('otra') || '').trim();

  if (age < 7 || age > 99) {
    message.textContent = 'Las clases son a partir de los 7 años. Revisá la edad ingresada.';
    return;
  }

  let experienceText = experiences.length ? experiences.join(', ') : 'No especificó';
  if (other) experienceText += ` (Detalle: ${other})`;

  const text = [
    '¡Hola! Quiero consultar por las clases de Comedia Musical.',
    '',
    `Nombre: ${name} ${surname}`,
    `Edad: ${age}`,
    `Experiencia previa: ${experienceText}`
  ].join('\n');

  const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
  message.textContent = '¡Perfecto! Se abrirá WhatsApp para que envíes tu consulta.';
  message.classList.add('success');
  window.open(url, '_blank', 'noopener,noreferrer');
});
