'use strict';

const requestForm = document.querySelector('#service-request');
const service = document.querySelector('#request-service');
const urgency = document.querySelector('#request-urgency');
const summary = document.querySelector('#request-summary');

for (const link of document.querySelectorAll('[data-service]')) {
  link.addEventListener('click', () => { service.value = link.dataset.service; });
}

summary.addEventListener('input', () => summary.setCustomValidity(''));
requestForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!summary.value.trim()) {
    summary.setCustomValidity('Briefly describe what you need help with.');
    summary.reportValidity();
    return;
  }
  const recipient = document.querySelector('#request-email').href;
  const subject = encodeURIComponent(`Consulting inquiry: ${service.value}`);
  const body = encodeURIComponent(`Service: ${service.value}\r\nTiming: ${urgency.value}\r\n\r\n${summary.value.trim()}`);
  window.location.href = `${recipient}?subject=${subject}&body=${body}`;
});
requestForm.hidden = false;
