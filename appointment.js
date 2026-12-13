/* An appointment enquiry, not a booking engine. Form values stay in this page
 * until the visitor explicitly opens WhatsApp. No persistence or analytics here. */
(function (root) {
  'use strict';
  const MODES = Object.freeze({
    clinic: 'Agra clinic visit',
    online: 'Online consultation while in India (Google Meet)',
    overseas: 'Outside India: availability enquiry only'
  });
  const TIMES = Object.freeze({flexible:'Flexible',morning:'Morning',afternoon:'Afternoon',evening:'Evening'});
  const NOTES = Object.freeze({
    clinic: 'Agra centre open 24 hours. Doctor consultations by appointment. First consultation ₹500. Reception confirms your appointment before travel.',
    online: 'First online consultation in India: ₹500 via Google Meet. Reception confirms suitability, time, payment arrangements and the joining link.',
    overseas: 'This is an availability enquiry only. The clinic must check the rules for your country of stay and clinical suitability before accepting an appointment or payment.'
  });
  function clean(value) {
    return String(value || '').replace(/[\u0000-\u001f\u007f-\u009f\u2028\u2029]/g,' ').replace(/\s+/g,' ').trim();
  }
  function indiaToday(now = new Date()) {
    return new Date(now.getTime() + 330 * 60 * 1000).toISOString().slice(0,10);
  }
  function modeFromQuery(query) {
    const value = new URLSearchParams(query).get('visit');
    return Object.prototype.hasOwnProperty.call(MODES,value) ? value : 'clinic';
  }
  function validateRequest(raw, today = indiaToday()) {
    const value = {
      visit:clean(raw.visit), patientName:clean(raw.patientName), city:clean(raw.city),
      country:clean(raw.country), timezone:clean(raw.timezone), date:clean(raw.date),
      time:clean(raw.time || 'flexible'), consent:raw.consent === true
    };
    if (!Object.prototype.hasOwnProperty.call(MODES,value.visit)) return {error:'Choose a consultation option.'};
    if (value.patientName.length > 70) return {error:'Keep your name within 70 characters.'};
    if (value.city.length < 2 || value.city.length > 80) return {error:'Enter your current city (2–80 characters).'};
    if (!Object.prototype.hasOwnProperty.call(TIMES,value.time)) return {error:'Choose a preferred time from the list.'};
    if (value.visit === 'overseas') {
      if (value.country.length < 2 || value.country.length > 80) return {error:'Enter the country where you will be during the consultation.'};
      if (/^(india|in|bharat|भारत)$/i.test(value.country)) return {error:'For a consultation while in India, select the online-in-India option.'};
      if (value.timezone.length < 2 || value.timezone.length > 80) return {error:'Enter your time zone or a city in that time zone.'};
    } else {
      value.country = 'India';
      value.timezone = 'India Standard Time (IST, UTC+05:30)';
    }
    if (value.date) {
      const parsed = new Date(value.date + 'T00:00:00Z');
      if (!/^\d{4}-\d{2}-\d{2}$/.test(value.date) || !Number.isFinite(parsed.getTime()) || parsed.toISOString().slice(0,10) !== value.date) return {error:'Choose a valid preferred date.'};
      if (value.date < today) return {error:'Choose today or a future date. Reception will confirm availability.'};
    }
    if (!value.consent) return {error:'Confirm your agreement before preparing the WhatsApp request.'};
    return {value};
  }
  function buildMessage(value) {
    const lines = ['Hello, I would like to contact Dr. Arun Kumar’s clinic.', 'Request: ' + MODES[value.visit]];
    if (value.patientName) lines.push('Name: ' + value.patientName);
    lines.push('Current city: ' + value.city);
    if (value.visit === 'overseas') {
      lines.push('Country during consultation: ' + value.country);
      lines.push('Please check whether a consultation can be offered in this country before confirming an appointment or requesting payment.');
    } else {
      lines.push('First consultation fee: ₹500' + (value.visit === 'online' ? ' (Google Meet)' : ' (Agra clinic)'));
    }
    lines.push('Preferred date: ' + (value.date || 'Please suggest an available date'));
    lines.push('Preferred time: ' + TIMES[value.time]);
    lines.push('Time zone: ' + value.timezone);
    lines.push('Please confirm availability and the next steps. I understand this is an enquiry, not a confirmed booking.');
    return lines.join('\n');
  }
  function whatsappUrl(message) {
    return 'https://wa.me/919927005959?text=' + encodeURIComponent(message);
  }
  const api = {clean,indiaToday,modeFromQuery,validateRequest,buildMessage,whatsappUrl};
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (!root.document) return;
  const form = root.document.getElementById('appointment-form');
  if (!form) return;
  const preview = root.document.getElementById('request-preview');
  const messageBox = root.document.getElementById('request-message');
  const sendLink = root.document.getElementById('send-request');
  const error = root.document.getElementById('request-error');
  const date = form.elements.namedItem('date');
  function clearPreview() {
    preview.hidden = true;
    messageBox.textContent = '';
    sendLink.removeAttribute('href');
    error.hidden = true;
  }
  function updateMode() {
    const mode = form.elements.namedItem('visit').value;
    const overseas = mode === 'overseas';
    form.querySelectorAll('.overseas-field').forEach(function (field) {
      field.hidden = !overseas;
      const input = field.querySelector('input');
      input.disabled = !overseas;
      input.required = overseas;
    });
    root.document.getElementById('mode-note').textContent = NOTES[mode];
    root.document.getElementById('timezone-help').textContent = overseas ? 'Preferences use the time zone you entered above.' : 'Preferences are in India Standard Time (IST).';
    clearPreview();
  }
  form.elements.namedItem('visit').value = modeFromQuery(root.location.search);
  date.min = indiaToday();
  form.addEventListener('input',clearPreview);
  form.addEventListener('change',updateMode);
  form.addEventListener('submit',function (event) {
    event.preventDefault();
    clearPreview();
    if (!form.reportValidity()) return;
    const raw = Object.fromEntries(new FormData(form));
    raw.consent = form.elements.namedItem('consent').checked;
    const result = validateRequest(raw);
    if (result.error) {
      error.textContent = result.error;
      error.hidden = false;
      return;
    }
    const message = buildMessage(result.value);
    messageBox.textContent = message;
    sendLink.href = whatsappUrl(message);
    preview.hidden = false;
    preview.focus();
  });
  updateMode();
  form.hidden = false;
  const fallback = root.document.getElementById('booking-fallback');
  if (fallback) fallback.hidden = true;
  const heading = root.document.querySelector('.request-intro h1');
  function labelMode(){
    if(heading) heading.textContent=form.elements.namedItem('visit').value==='online'?'Request an online consultation':'Request an appointment';
  }
  labelMode();
  form.addEventListener('change',labelMode);
})(typeof window !== 'undefined' ? window : globalThis);
