/**
 * contact.js — EmailJS replacement for contact.php
 *
 * This file does exactly what contact.php was doing:
 *   - Takes name, email, subject, message from the form
 *   - Sends the email to your inbox
 *   - Shows loading / success / error messages
 *
 * ─────────────────────────────────────────────
 * SETUP: Replace these 3 values with your own
 * Get them free at https://emailjs.com
 * ─────────────────────────────────────────────
 */
const EMAILJS_PUBLIC_KEY  = 'qIu9G-AyIbKgN7bGR';    // Account → General → Public Key
const EMAILJS_SERVICE_ID  = 'service_h7cdxv9';    // Email Services → your service
const EMAILJS_TEMPLATE_ID = 'template_c3unahi';   // Email Templates → your template

// ── Init EmailJS ──────────────────────────────
emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });

// ── Handle the form ───────────────────────────
const form = document.querySelector('.php-email-form');

if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Grab the status elements (already in your HTML)
    const loading      = form.querySelector('.loading');
    const errorMsg     = form.querySelector('.error-message');
    const successMsg   = form.querySelector('.sent-message');

    // Reset all states
    loading.style.display    = 'block';
    errorMsg.style.display   = 'none';
    successMsg.style.display = 'none';

    // Read form values — same field names as your PHP file used
    const templateParams = {
      from_name  : form.querySelector('[name="name"]').value.trim(),
      from_email : form.querySelector('[name="email"]').value.trim(),
      subject    : form.querySelector('[name="subject"]').value.trim(),
      message    : form.querySelector('[name="message"]').value.trim(),
    };

    // Basic validation
    if (!templateParams.from_name || !templateParams.from_email || !templateParams.message) {
      loading.style.display  = 'none';
      errorMsg.textContent   = 'Please fill in all required fields.';
      errorMsg.style.display = 'block';
      return;
    }

    // Send via EmailJS — same as PHP's $contact->send()
    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
      .then(function () {
        loading.style.display     = 'none';
        successMsg.style.display  = 'block';   // "Your message has been sent. Thank you!"
        form.reset();
      })
      .catch(function (error) {
        loading.style.display  = 'none';
        errorMsg.textContent   = 'Failed to send message. Please try again.';
        errorMsg.style.display = 'block';
        console.error('EmailJS error:', error);
      });
  });
}