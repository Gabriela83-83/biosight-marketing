(function () {
  'use strict';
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
      invalid.setCustomValidity('Please enter ' + (!name ? 'your name.' : 'a message.'));
      invalid.reportValidity();
      invalid.addEventListener('input', function clearError() {
        invalid.setCustomValidity('');
        invalid.removeEventListener('input', clearError);
      });
      return;
    }
    var lines = [
      'Biosight enquiry — draft, not sent',
      '',
      'Name: ' + name,
      'Email: ' + String(fields.get('email')).trim()
    ];
    var organisation = String(fields.get('organisation') || '').trim();
    if (organisation) lines.push('Organisation: ' + organisation);
    lines.push('Topic: ' + fields.get('topic'), '', message);
    summary.textContent = lines.join('\n');
    status.textContent = '';
    preview.hidden = false;
    preview.focus();
    preview.scrollIntoView({ behavior: 'auto', block: 'nearest' });
  });

  form.addEventListener('input', function () {
    preview.hidden = true;
    summary.textContent = '';
    status.textContent = '';
  });

  document.getElementById('copy-enquiry').addEventListener('click', async function () {
    try {
      await navigator.clipboard.writeText(summary.textContent);
      status.textContent = 'Draft copied. Your enquiry has not been sent.';
    } catch (error) {
      status.textContent = 'Copy is unavailable. You can select and copy the draft text above.';
    }
  });

  document.getElementById('edit-enquiry').addEventListener('click', function () {
    preview.hidden = true;
    document.getElementById('contact-message').focus();
  });
})();
