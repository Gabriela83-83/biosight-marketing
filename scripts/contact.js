(function () {
  'use strict';
  function t(source) { return window.i18n ? window.i18n.t(source) : source; }
  var form = document.getElementById('contact-form');
  var preview = document.getElementById('enquiry-preview');
  var summary = document.getElementById('enquiry-summary');
  var status = document.getElementById('copy-status');

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var fields = new FormData(form);
    var name = String(fields.get('name') || '').trim();
    var message = String(fields.get('message') || '').trim();
    if (!name || !message) {
      var invalid = document.getElementById(!name ? 'contact-name' : 'contact-message');
      invalid.setCustomValidity(t(!name ? 'Please enter your name.' : 'Please enter a message.'));
      invalid.reportValidity();
      invalid.addEventListener('input', function clearError() {
        invalid.setCustomValidity('');
        invalid.removeEventListener('input', clearError);
      });
      return;
    }
    var lines = [
      t('Biosight enquiry — draft, not sent'),
      '',
      t('Name: ') + name,
      t('Email: ') + String(fields.get('email')).trim()
    ];
    var organisation = String(fields.get('organisation') || '').trim();
    if (organisation) lines.push(t('Organisation: ') + organisation);
    lines.push(t('Topic: ') + form.elements.topic.selectedOptions[0].textContent, '', message);
    summary.textContent = lines.join('\n');
    status.textContent = '';
    preview.hidden = false;
    preview.focus();
    preview.scrollIntoView({ behavior: 'auto', block: 'nearest' });
  });

  document.addEventListener('biosight:language-change', function () {
    preview.hidden = true;
    summary.textContent = '';
    status.textContent = '';
    form.querySelectorAll('input, textarea').forEach(function (field) { field.setCustomValidity(''); });
  });

  form.addEventListener('input', function () {
    preview.hidden = true;
    summary.textContent = '';
    status.textContent = '';
  });

  document.getElementById('copy-enquiry').addEventListener('click', async function () {
    try {
      await navigator.clipboard.writeText(summary.textContent);
      status.textContent = t('Draft copied. Your enquiry has not been sent.');
    } catch (error) {
      status.textContent = t('Copy is unavailable. You can select and copy the draft text above.');
    }
  });

  document.getElementById('edit-enquiry').addEventListener('click', function () {
    preview.hidden = true;
    document.getElementById('contact-message').focus();
  });
})();
