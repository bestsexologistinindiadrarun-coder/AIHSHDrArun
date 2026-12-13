# Dr. Arun Kumar website

Static HTML, CSS and JavaScript for [Dr. Arun Kumar’s AIHSH website](https://www.drarunkumar.in/), published by the existing GitHub Pages workflow from `main`. No framework build is required.

## Patient resources

- [Online consultations across India](https://www.drarunkumar.in/online-consultation.html)
- [ऑनलाइन परामर्श की जानकारी हिंदी में](https://www.drarunkumar.in/online-consultation-hindi.html)
- [Sexual health and fertility guides in English and Hindi](https://www.drarunkumar.in/blog.html#bilingual)

## Consultation pages, 10 November 2026

| Patient enquiry | Page |
| --- | --- |
| Sexologist / Agra clinic | `sexologist-agra.html` |
| Premature ejaculation / shighrapatan | `premature-ejaculation-agra.html` |
| Erectile dysfunction | `erectile-dysfunction-agra.html` |
| Sperm count, motility and male fertility | `male-fertility-agra.html` |
| Appointments, hours and directions | `contact.html` |

These five pages use standalone `consultation.css`, system fonts and the existing institute logo. They have static call, WhatsApp and Maps links, including a mobile contact bar that also works without JavaScript. The main navigation progressively collapses only when JavaScript is active.

The homepage links directly to the relevant consultations. Treatment cards no longer require visitors to complete the self-assessment to enquire. The assessment itself and its scoring are unchanged. A sitemap and robots file provide crawl discovery; they do not guarantee indexing or ranking.

Public details are retained from the November 3 production update: centre open 24 hours; Dr. Arun consultations 7 AM–7 PM IST daily. Reception confirms the appointment and fee. Phone and WhatsApp: `9927005959`. Directions retain the owner's link: `https://maps.app.goo.gl/KXKvnoKUAVTJcy5v9?g_st=ac`.

## Contact measurement

The existing WhatsApp contact action `AW-622603961/WpCCCMrn0IsdELnd8KgC` is preserved. It records a contact click, not a sent message, connected call or confirmed appointment. The script emits no conversion on page load.

The `arun_clinic_contact` data-layer event reports only the contact method (`phone`, `whatsapp`, `directions`). Phone and directions are not mapped to new Google Ads conversion actions. This website update does not change Ads goals, campaigns, budgets or bidding. Google Ads configuration and live attribution need separate verification.

Measurement only runs on `drarunkumar.in` and `www.drarunkumar.in`. Preview domains do not load the tag. Existing payload overrides omit condition-specific paths, arbitrary query strings, form fields, assessment answers and WhatsApp text. Attribution identifiers are retained. No enhanced conversions or remarketing audiences were added.

## Verification and release

```sh
node --check main.js
node --test tests/contact-flow.test.cjs
python3 tests/check_site.py
git diff --check
```

The automated checks cover contact routing, duplicate tags/events, preview isolation, sensitive-field omission, assessment consent, balanced HTML and local links. They do not confirm that a real phone call connected, a message was delivered, or an appointment was booked.

Review desktop and narrow/mobile layouts, menu opening and Escape dismissal, FAQ expansion, visible focus and the fixed contact bar. After merge, confirm GitHub Pages deployment succeeds and verify the production pages and shared CSS return the updated content. Preserve the existing domain, logo files and other doctors' sites.

## Patient-information sources

- [NHS: ejaculation problems](https://www.nhs.uk/conditions/ejaculation-problems/)
- [NHS: erectile dysfunction](https://www.nhs.uk/conditions/erection-problems-erectile-dysfunction/)
- [NHS: low sperm count](https://www.nhs.uk/conditions/low-sperm-count/)

The pages offer general information and consultation routes, not individual diagnoses, prescriptions or guaranteed outcomes.

## Consultation clarity, 30 November 2026

The clinic owner confirmed a ₹500 first-consultation fee. The homepage, contact page and four consultation pages now show it. Follow-up and investigation charges are not promised to be included. Agra and premature-ejaculation pages add clearer location information and Hindi explanations of the visit and appointment process. Contact routes, consultation hours, tracking, clinical scope and the optional assessment remain unchanged. These content changes do not guarantee an improvement in Google Ads rank or Quality Score.

## Logo kit refresh, 3 December 2026

All 25 pages use the owner's supplied AIHSH Infinity full-name SVG in the header and footer. `brand.css` sizes the vector logo responsively across both existing page layouts. The original orange and slate colours, outlined lettering and proportions are preserved. The square app-icon artwork supplies the SVG/PNG/ICO favicons, Apple touch icon and 192/512-pixel shortcut icons in `site.webmanifest`. The standalone symbol is also refreshed. No service worker or app installation requirement is added; the website opens normally in a browser. The clinical text, prices, contact links and conversion tracking are unchanged.

## Sexual response animation, 3 December 2026

`sexual-response-animation.html` is a separate patient-education page linked from the existing Guides index (`blog.html`). Its eight chapters cover hormonal support, stimulation, NO/cGMP signalling, cavernous blood flow, PDE5 inhibition, emission, expulsion/orgasm and recovery. The homepage does not embed or load the animation.

Page-only `sexual-response.css` and `sexual-response.js` provide chapter navigation, pause/resume/replay and separate sildenafil/tadalafil mechanism comparisons. Playback stops after the final chapter, pauses when the page is hidden or off screen, and respects reduced-motion preferences. The initial diagram and a complete transcript remain available without JavaScript. Clinical references are included; the guide does not provide doses or individualized treatment advice.

The shared contact routes, appointment form and measurement script are unchanged. Verify `node --check sexual-response.js`, the existing contact/form tests and `python3 tests/check_site.py` before release.


## Animations navigation and sperm-health guide

`animations.html` is the dedicated navigation destination for the sexual-response and sperm-health guides. All page headers link to it. The homepage contains only the navigation link, never either animation.

`sperm-health-animation.html` loads `fertility-animation.js` and `animations.css` only on relevant educational pages. Ten chapters explain sperm transport, obstructive and non-obstructive azoospermia, hormonal causes, oligozoospermia, asthenozoospermia, teratozoospermia, OAT, cryptozoospermia and necrozoospermia. The NOA scene has three selectable tissue patterns. Numbers and particles are expressly schematic, not patient measurements.

The guide offers pause/replay, chapter selection, previous/next, reduced-motion support, and a static transcript. Playback pauses when hidden/off-screen and stops at the end. No report upload, diagnosis, treatment prediction, or third-party animation dependency is introduced. Reference values are labelled as population percentiles, not fertility cut-offs. Existing appointment and measurement scripts are unchanged.
