/**
 * ═════════════════════════════════════════════════════════════════════
 * DISEÑOS LUNA — INVITATION ORDER & INTAKE CONTROLLER
 *
 * Streamlined 3-Step Order Flow:
 * 1. Step 1: Package (+ optional QR table cards) & basic contact/event info
 * 2. Step 2: Guided invitation details (color swatches, timeline prefills,
 *            venues, music, court, cloud photos, special notes)
 * 3. Step 3: Confirmation, WhatsApp photo handoff, & 1-tap order copy
 *            (Email to myself, Download .txt receipt, Copy summary)
 * ═════════════════════════════════════════════════════════════════════
 */

let currentOrderRef = '';
let currentSelectedPackage = 'Premium ($70)';
let currentPackagePrice = '$70.00';
let currentTotalPrice = '$70.00';
let currentQrAddon = false;
let currentOrderSummary = '';
let currentClientEmail = '';
let currentActiveStep = 1;

const DRAFT_STORAGE_KEY = 'dl_order_draft_v1';
const WEB3FORMS_ACCESS_KEY = 'f0bc481d-ecc4-412f-8216-b9498c5c4650';

const TIMELINE_TEMPLATES = {
  quince: {
    en: '3:00 PM — Religious Mass / Ceremony\n5:30 PM — Cocktail & Welcome\n6:30 PM — Grand Entrance\n7:00 PM — Dinner\n8:15 PM — Traditional Waltz & Toast\n9:30 PM — Dance & Open Floor',
    es: '3:00 PM — Misa de Acción de Gracias\n5:30 PM — Recepción y Bienvenida\n6:30 PM — Gran Entrada\n7:00 PM — Cena\n8:15 PM — Vals Tradicional y Brindis\n9:30 PM — Baile y Fiesta'
  },
  wedding: {
    en: '3:30 PM — Wedding Ceremony\n5:00 PM — Cocktail Hour\n6:00 PM — Grand Entrance & First Dance\n6:45 PM — Dinner & Toasts\n8:30 PM — Cake Cutting & Bouquet Toss\n9:00 PM — Dance & Celebration',
    es: '3:30 PM — Ceremonia Religiosa\n5:00 PM — Cóctel de Bienvenida\n6:00 PM — Gran Entrada y Primer Baile\n6:45 PM — Cena y Brindis\n8:30 PM — Pastel y Ramo\n9:00 PM — Baile y Celebración'
  },
  sacrament: {
    en: '12:00 PM — Church Mass / Ceremony\n2:00 PM — Reception & Welcome\n3:00 PM — Lunch / Dinner\n4:30 PM — Cake & Family Photos\n5:30 PM — Music & Celebration',
    es: '12:00 PM — Misa / Ceremonia\n2:00 PM — Recepción y Bienvenida\n3:00 PM — Comida\n4:30 PM — Pastel y Fotos Familiares\n5:30 PM — Música y Convivencia'
  },
  party: {
    en: '4:00 PM — Guest Arrival & Welcome\n5:00 PM — Food & Drinks\n6:30 PM — Toasts / Games & Cake\n7:30 PM — Music & Celebration',
    es: '4:00 PM — Llegada e Inicio\n5:00 PM — Comida y Bebidas\n6:30 PM — Brindis / Juegos y Pastel\n7:30 PM — Música y Celebración'
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initOrderReference();
  initPackageSelector();
  initDraftPersistence();
  initStep1Form();
  initStep2Helpers();
  initStep2Form();
  initBackToStep1Button();
  initCloudLinkFeedback();
  initStep3Actions();
  syncLocalizedDynamicUI();
});

function isSpanishActive() {
  return document.documentElement.lang === 'es';
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Generates a clean local order reference (e.g. DL-2026-A8K4M)
 */
function initOrderReference(forceNew = false) {
  if (!forceNew && currentOrderRef) return;
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let randomCode = '';
  for (let i = 0; i < 5; i++) {
    randomCode += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  currentOrderRef = `DL-2026-${randomCode}`;

  const orderRefInput = document.getElementById('field-order-ref');
  if (orderRefInput) {
    orderRefInput.value = currentOrderRef;
  }
}

/**
 * Step 1: Package Selection UI toggle, optional QR add-on, price updates, URL params
 */
function initPackageSelector() {
  const radios = document.querySelectorAll('input[name="package"]');
  const addonCheckbox = document.getElementById('addon-qr-cards');
  const addonCard = document.getElementById('addon-qr-label');

  // Check URL query params (?package=Basic|Premium, ?addon=qr)
  const urlParams = new URLSearchParams(window.location.search);
  const pkgParam = urlParams.get('package');
  if (pkgParam) {
    const isBasicParam = pkgParam.toLowerCase() === 'basic';
    radios.forEach(radio => {
      const isThisBasic = radio.value.toLowerCase().includes('basic');
      radio.checked = isBasicParam ? isThisBasic : !isThisBasic;
    });
  }
  if (addonCheckbox && urlParams.get('addon') === 'qr') {
    addonCheckbox.checked = true;
  }

  radios.forEach(r => r.addEventListener('change', () => {
    updatePricingSummary();
    saveDraft();
  }));

  if (addonCheckbox) {
    addonCheckbox.addEventListener('change', () => {
      if (addonCard) {
        addonCard.classList.toggle('is-selected', addonCheckbox.checked);
      }
      updatePricingSummary();
      saveDraft();
    });
  }

  window.addEventListener('dl_language_changed', () => {
    updatePricingSummary();
    syncLocalizedDynamicUI();
  });

  updatePricingSummary();
}

function updatePricingSummary() {
  const radios = document.querySelectorAll('input[name="package"]');
  const addonCheckbox = document.getElementById('addon-qr-cards');
  const addonCard = document.getElementById('addon-qr-label');
  const summaryPkgName = document.getElementById('summary-pkg-name');
  const summaryPkgPrice = document.getElementById('summary-pkg-price');
  const step2SummaryPkgName = document.getElementById('step2-summary-pkg-name');
  const step2SummaryTotal = document.getElementById('step2-summary-total');
  const summaryAddonRow = document.getElementById('summary-addon-row');
  const isEs = isSpanishActive();

  let pkgVal = 'Premium';
  radios.forEach(radio => {
    const parent = radio.closest('.package-option-label');
    if (radio.checked) {
      pkgVal = radio.value;
      if (parent) parent.classList.add('is-selected');
    } else if (parent) {
      parent.classList.remove('is-selected');
    }
  });

  const isBasic = pkgVal.toLowerCase().includes('basic');
  const basePrice = isBasic ? 55 : 70;
  currentQrAddon = !!(addonCheckbox && addonCheckbox.checked);
  if (addonCard) addonCard.classList.toggle('is-selected', currentQrAddon);

  const total = basePrice + (currentQrAddon ? 20 : 0);
  currentSelectedPackage = isBasic ? 'Basic ($55)' : 'Premium ($70)';
  currentPackagePrice = `$${basePrice}.00`;
  currentTotalPrice = `$${total}.00`;

  const displayPkg = isBasic
    ? (isEs ? 'Básico ($55)' : 'Basic ($55)')
    : 'Premium ($70)';
  const displayWithAddon = currentQrAddon
    ? `${displayPkg} + ${isEs ? 'Tarjetas QR y Álbum ($20)' : 'QR & Album ($20)'}`
    : displayPkg;

  if (summaryPkgName) summaryPkgName.textContent = displayPkg;
  if (summaryPkgPrice) summaryPkgPrice.textContent = currentPackagePrice;

  if (step2SummaryPkgName) step2SummaryPkgName.textContent = displayPkg;
  if (summaryAddonRow) summaryAddonRow.classList.toggle('is-hidden', !currentQrAddon);
  if (step2SummaryTotal) step2SummaryTotal.textContent = currentTotalPrice;

  const step2Badge = document.getElementById('step2-pkg-badge');
  if (step2Badge) step2Badge.textContent = displayWithAddon;

  const fieldPkg = document.getElementById('field-selected-package');
  if (fieldPkg) fieldPkg.value = currentSelectedPackage;

  const fieldPrice = document.getElementById('field-package-price');
  if (fieldPrice) fieldPrice.value = currentTotalPrice;

  const fieldQr = document.getElementById('field-qr-addon');
  if (fieldQr) fieldQr.value = currentQrAddon ? 'Yes (+$20)' : 'No';

  applyDynamicPackageRules(pkgVal);
}

/**
 * Auto-save & restore form draft in localStorage
 */
const DRAFT_FIELD_IDS = [
  'step1-name', 'step1-phone', 'step1-email', 'step1-handle',
  'step1-contact-method', 'step1-event-type', 'step1-celebrant', 'step1-date',
  'det-theme-colors', 'det-language', 'det-church', 'det-reception',
  'det-milestones', 'det-song', 'det-countdown', 'det-quote', 'det-court',
  'det-dress-code', 'det-registry', 'det-cloud-link', 'det-notes'
];

function saveDraft() {
  try {
    const selectedPkg = document.querySelector('input[name="package"]:checked')?.value || 'Premium';
    const qrAddon = !!document.getElementById('addon-qr-cards')?.checked;
    const fields = {};
    let hasUserText = false;

    DRAFT_FIELD_IDS.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        fields[id] = el.value;
        if (!['step1-contact-method', 'det-language', 'det-countdown'].includes(id) && el.value.trim()) {
          hasUserText = true;
        }
      }
    });

    if (!hasUserText && !qrAddon) {
      localStorage.removeItem(DRAFT_STORAGE_KEY);
      toggleDraftBanner(false);
      return;
    }

    localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify({
      orderRef: currentOrderRef,
      currentStep: currentActiveStep,
      package: selectedPkg,
      qrAddon,
      fields
    }));
    toggleDraftBanner(true);
  } catch (e) {
    // Ignore storage quota or private browsing errors
  }
}

function toggleDraftBanner(show) {
  const bar = document.getElementById('draft-status-bar');
  if (bar) bar.classList.toggle('is-hidden', !show);
  updateResumeStep2Button();
}

function isStep1Complete() {
  const name = document.getElementById('step1-name')?.value.trim() || '';
  const phone = document.getElementById('step1-phone')?.value.replace(/\D/g, '') || '';
  const email = document.getElementById('step1-email')?.value.trim() || '';
  const eventType = document.getElementById('step1-event-type')?.value.trim() || '';
  const celebrant = document.getElementById('step1-celebrant')?.value.trim() || '';
  const eventDate = document.getElementById('step1-date')?.value.trim() || '';
  return name.length > 0 && phone.length >= 7 && /\S+@\S+\.\S+/.test(email) && eventType.length > 0 && celebrant.length > 0 && eventDate.length > 0;
}

function updateResumeStep2Button() {
  const btnResume = document.getElementById('btn-resume-step2');
  if (!btnResume) return;
  const shouldShow = (currentActiveStep === 1) && isStep1Complete();
  btnResume.classList.toggle('is-hidden', !shouldShow);
}

function syncStep1DataToStep2() {
  const clientName = document.getElementById('step1-name')?.value.trim() || '';
  const clientPhone = document.getElementById('step1-phone')?.value.trim() || '';
  const clientEmail = document.getElementById('step1-email')?.value.trim() || '';
  const socialHandle = document.getElementById('step1-handle')?.value.trim() || '';
  const preferredContact = document.getElementById('step1-contact-method')?.value || 'WhatsApp';
  const eventType = document.getElementById('step1-event-type')?.value.trim() || '';
  const celebrantName = document.getElementById('step1-celebrant')?.value.trim() || '';
  const eventDate = document.getElementById('step1-date')?.value.trim() || '';

  currentClientEmail = clientEmail;

  const setHiddenVal = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.value = val;
  };
  setHiddenVal('field-client-name', clientName);
  setHiddenVal('field-client-phone', clientPhone);
  setHiddenVal('field-client-email', clientEmail);
  setHiddenVal('field-social-handle', socialHandle || 'None provided');
  setHiddenVal('field-preferred-contact', preferredContact);
  setHiddenVal('field-event-type', eventType);
  setHiddenVal('field-celebrant-name', celebrantName);
  setHiddenVal('field-event-date', eventDate);
  setHiddenVal('w3-replyto', clientEmail);

  const setText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setText('recap-name', clientName);
  setText('recap-phone', clientPhone);
  setText('recap-email', clientEmail);
  setText('recap-contact-method', socialHandle ? `${preferredContact} (${socialHandle})` : preferredContact);
  setText('recap-celebrant', celebrantName);
  setText('recap-event-meta', `${eventType} • ${eventDate}`);
}

function clearDraft(resetInputs = true) {
  try {
    localStorage.removeItem(DRAFT_STORAGE_KEY);
  } catch (e) {}
  currentActiveStep = 1;
  toggleDraftBanner(false);

  if (resetInputs) {
    const form1 = document.getElementById('step-1-form');
    const form2 = document.getElementById('step-2-details-form');
    if (form1) form1.reset();
    if (form2) form2.reset();

    const premiumRadio = document.querySelector('input[name="package"][value="Premium"]');
    if (premiumRadio) premiumRadio.checked = true;
    const addon = document.getElementById('addon-qr-cards');
    if (addon) addon.checked = false;

    document.querySelectorAll('.quick-chip.is-active').forEach(c => c.classList.remove('is-active'));
    initOrderReference(true);
    updatePricingSummary();
    updateSameVenueButton();
  }
}

function initDraftPersistence() {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      const urlParams = new URLSearchParams(window.location.search);

      if (data.orderRef) {
        currentOrderRef = data.orderRef;
        const refInput = document.getElementById('field-order-ref');
        if (refInput) refInput.value = currentOrderRef;
      }

      if (data.package && !urlParams.get('package')) {
        document.querySelectorAll('input[name="package"]').forEach(radio => {
          radio.checked = (radio.value === data.package);
        });
      }

      const addon = document.getElementById('addon-qr-cards');
      if (addon && typeof data.qrAddon === 'boolean' && urlParams.get('addon') !== 'qr') {
        addon.checked = data.qrAddon;
      }

      if (data.fields) {
        DRAFT_FIELD_IDS.forEach(id => {
          const el = document.getElementById(id);
          if (el && typeof data.fields[id] === 'string' && data.fields[id] !== '') {
            el.value = data.fields[id];
          }
        });
      }

      updatePricingSummary();
      toggleDraftBanner(true);

      if (data.currentStep === 2 && isStep1Complete()) {
        syncStep1DataToStep2();
        activateStep2(false);
      }
    }
  } catch (e) {
    // Ignore malformed draft
  }

  DRAFT_FIELD_IDS.forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', saveDraft);
      el.addEventListener('change', saveDraft);
    }
  });

  const btnClear = document.getElementById('btn-clear-draft');
  if (btnClear) {
    btnClear.addEventListener('click', () => {
      clearDraft(true);
    });
  }

  const btnResume = document.getElementById('btn-resume-step2');
  if (btnResume) {
    btnResume.addEventListener('click', () => {
      if (isStep1Complete()) {
        syncStep1DataToStep2();
        activateStep2(true);
      }
    });
  }
}

/**
 * Step 1: Validation and Transition to Step 2
 */
function initStep1Form() {
  const form = document.getElementById('step-1-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('step1-name');
    const phoneInput = document.getElementById('step1-phone');
    const emailInput = document.getElementById('step1-email');
    const handleInput = document.getElementById('step1-handle');
    const contactMethodInput = document.getElementById('step1-contact-method');
    const eventTypeInput = document.getElementById('step1-event-type');
    const celebrantInput = document.getElementById('step1-celebrant');
    const dateInput = document.getElementById('step1-date');

    const fieldsToValidate = [
      { input: nameInput, errId: 'err-step1-name', check: val => val.trim().length > 0 },
      { input: phoneInput, errId: 'err-step1-phone', check: val => val.replace(/\D/g, '').length >= 7 },
      { input: emailInput, errId: 'err-step1-email', check: val => /\S+@\S+\.\S+/.test(val) },
      { input: eventTypeInput, errId: 'err-step1-event-type', check: val => val && val.trim().length > 0 },
      { input: celebrantInput, errId: 'err-step1-celebrant', check: val => val.trim().length > 0 },
      { input: dateInput, errId: 'err-step1-date', check: val => val.trim().length > 0 }
    ];

    let hasErrors = false;
    let firstErrorField = null;

    fieldsToValidate.forEach(item => {
      const isValid = item.check(item.input ? item.input.value : '');
      const errEl = document.getElementById(item.errId);
      if (!isValid) {
        hasErrors = true;
        if (item.input) item.input.classList.add('has-error');
        if (errEl) errEl.classList.add('is-visible');
        if (!firstErrorField) firstErrorField = item.input;
      } else {
        if (item.input) item.input.classList.remove('has-error');
        if (errEl) errEl.classList.remove('is-visible');
      }
    });

    if (hasErrors) {
      if (firstErrorField) {
        firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstErrorField.focus();
      }
      return;
    }

    syncStep1DataToStep2();
    activateStep2(true);
  });

  ['step1-name', 'step1-phone', 'step1-email', 'step1-event-type', 'step1-celebrant', 'step1-date'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      const clearErr = () => {
        el.classList.remove('has-error');
        const errEl = document.getElementById(`err-${id}`);
        if (errEl) errEl.classList.remove('is-visible');
      };
      el.addEventListener('input', clearErr);
      el.addEventListener('change', clearErr);
    }
  });
}

/**
 * Step 2: Interactive Helpers (Save Progress, Same Venue, Timeline Prefill, Quick Chips)
 */
function initStep2Helpers() {
  // 1. Explicit "Save Progress" button in Step 2 help bar
  const btnSaveProgress = document.getElementById('btn-save-progress');
  const saveProgressText = document.getElementById('save-progress-text');
  if (btnSaveProgress && saveProgressText) {
    btnSaveProgress.addEventListener('click', () => {
      saveDraft();
      const isEs = isSpanishActive();
      saveProgressText.textContent = isEs ? 'Guardado en este dispositivo ✓' : 'Saved on this device ✓';
      btnSaveProgress.classList.add('is-saved');
      setTimeout(() => {
        const esNow = isSpanishActive();
        saveProgressText.textContent = esNow ? 'Guardar Progreso' : 'Save Progress';
        btnSaveProgress.classList.remove('is-saved');
      }, 2800);
    });
  }

  // 2. "Same as Ceremony" helper button for Reception
  const churchInput = document.getElementById('det-church');
  const receptionInput = document.getElementById('det-reception');
  const btnSameVenue = document.getElementById('btn-same-venue');

  if (churchInput) {
    churchInput.addEventListener('input', updateSameVenueButton);
  }
  if (btnSameVenue && churchInput && receptionInput) {
    btnSameVenue.addEventListener('click', () => {
      if (churchInput.value.trim()) {
        receptionInput.value = churchInput.value.trim();
        receptionInput.classList.remove('has-error');
        const errEl = document.getElementById('err-det-reception');
        if (errEl) errEl.classList.remove('is-visible');
        saveDraft();
      }
    });
  }
  updateSameVenueButton();

  // 3. Context-Aware Sample Timeline Prefill
  const milestonesInput = document.getElementById('det-milestones');
  const btnSampleTimeline = document.getElementById('btn-fill-sample-timeline');

  if (btnSampleTimeline && milestonesInput) {
    btnSampleTimeline.addEventListener('click', () => {
      const key = getEventCategoryKey();
      const tpl = TIMELINE_TEMPLATES[key] || TIMELINE_TEMPLATES.quince;
      milestonesInput.value = isSpanishActive() ? tpl.es : tpl.en;
      milestonesInput.focus();
      saveDraft();
    });
  }

  // 4. Inline "Switch to Premium (+$15)" upgrade buttons inside Step 2
  document.querySelectorAll('.btn-inline-upgrade').forEach(btn => {
    btn.addEventListener('click', () => {
      const premiumRadio = document.querySelector('input[name="package"][value="Premium"]');
      if (premiumRadio) {
        premiumRadio.checked = true;
        updatePricingSummary();
        saveDraft();
      }
    });
  });
}

function updateSameVenueButton() {
  const churchInput = document.getElementById('det-church');
  const btnSameVenue = document.getElementById('btn-same-venue');
  if (btnSameVenue && churchInput) {
    btnSameVenue.classList.toggle('is-hidden', churchInput.value.trim().length === 0);
  }
}

/**
 * Keeps dynamic hints synchronized when switching EN / ES
 */
function syncLocalizedDynamicUI() {
  const isEs = isSpanishActive();

  const hintCountdown = document.getElementById('hint-countdown');
  if (hintCountdown) {
    hintCountdown.textContent = isEs
      ? 'Cuenta los días, horas y minutos que faltan para el gran día.'
      : 'Counts down days, hours, and minutes until the big day.';
  }

  const hintCourt = document.getElementById('hint-court');
  if (hintCourt) {
    hintCourt.textContent = isEs
      ? 'Sección especial para destacar a tu corte de honor, damas, chambelanes o padrinos.'
      : 'Dedicated roster section highlighting court members and godparents.';
  }

  updateEventTypeContext();
}

function getActiveEventType() {
  return document.getElementById('field-event-type')?.value || document.getElementById('step1-event-type')?.value || '';
}

function getEventCategoryKey() {
  const evt = getActiveEventType();
  if (evt === 'Wedding') return 'wedding';
  if (evt === 'Baptism / First Communion') return 'sacrament';
  if (['Graduation', 'Milestone Birthday', 'Baby Shower / Gender Reveal', 'Anniversary', 'Other Celebration'].includes(evt)) {
    return 'party';
  }
  return 'quince';
}

function updateEventTypeContext() {
  const eventType = getActiveEventType();
  const isEs = isSpanishActive();
  const isBasic = currentSelectedPackage.toLowerCase().includes('basic');

  const blockCeremony = document.getElementById('block-ceremony');
  const lblChurch = document.getElementById('lbl-det-church');
  const lblReception = document.getElementById('lbl-det-reception');
  const textareaReception = document.getElementById('det-reception');
  const btnTimeline = document.getElementById('btn-fill-sample-timeline');
  const textareaMilestones = document.getElementById('det-milestones');
  const card3Title = document.getElementById('step2-card4-title-el');
  const blockCourt = document.getElementById('block-court');
  const lblCourt = document.getElementById('lbl-det-court');
  const textareaCourt = document.getElementById('det-court');
  const hintCourt = document.getElementById('hint-court');
  const inputDress = document.getElementById('det-dress-code');
  const inputRegistry = document.getElementById('det-registry');

  const hasCeremony = !['Graduation', 'Milestone Birthday', 'Baby Shower / Gender Reveal', 'Other Celebration'].includes(eventType);
  const hasCourt = ['Quinceañera', 'Wedding', 'Baptism / First Communion', ''].includes(eventType);

  if (blockCeremony) blockCeremony.classList.toggle('is-hidden', !hasCeremony);
  if (blockCourt) blockCourt.classList.toggle('is-hidden', !hasCourt);

  if (eventType === 'Wedding') {
    if (lblChurch) lblChurch.textContent = isEs ? 'Datos de la Ceremonia / Iglesia (Opcional)' : 'Ceremony / Church Information (Optional)';
    if (lblReception) lblReception.textContent = isEs ? 'Datos del Salón de Recepción / Banquete' : 'Reception / Banquet Hall Information';
    if (textareaReception) textareaReception.placeholder = isEs ? 'Nombre del Salón, Dirección Completa y Hora\nej. Salón Gran Palacio, Chicago, IL — 5:00 PM' : 'Hall / Venue Name, Full Address, and Start Time\ne.g. The Grand Palace Ballroom, Chicago, IL — 5:00 PM';
    if (btnTimeline) btnTimeline.textContent = isEs ? '✨ Llenar Itinerario de Boda' : '✨ Fill Sample Wedding Timeline';
    if (textareaMilestones) textareaMilestones.placeholder = TIMELINE_TEMPLATES.wedding[isEs ? 'es' : 'en'];
    if (card3Title) card3Title.textContent = isEs ? 'Personalización, Música y Cortejo' : 'Personalization, Music & Bridal Party';
    if (lblCourt) lblCourt.textContent = isEs ? 'Padrinos, Damas y Caballeros (Opcional)' : 'Bridal Party / Padrinos, Bridesmaids & Groomsmen (Optional)';
    if (hintCourt) hintCourt.textContent = isEs ? 'Sección especial para destacar a tus padrinos, damas y caballeros.' : 'Dedicated roster section highlighting your bridal party and padrinos.';
    if (textareaCourt && !isBasic) {
      textareaCourt.placeholder = isEs
        ? 'Escribe nombres y roles, ej:\nPadrinos de Velación: Juan y Carmen Gómez\nDamas: Sofía, Valentina\nCaballeros: Mateo, Diego'
        : 'List names and roles, e.g.:\nPadrinos: Juan & Carmen Gomez\nBridesmaids: Sofia, Valentina\nGroomsmen: Mateo, Diego';
    }
    if (inputDress) inputDress.placeholder = isEs ? 'Cualquier estilo — ej. Formal, Cóctel, o por favor evitar blanco' : 'Any dress code — e.g. Formal, Cocktail, or please avoid white';
    if (inputRegistry) inputRegistry.placeholder = isEs ? 'Cualquier preferencia — ej. Lluvia de sobres, Zelle, mesa de regalos' : 'Any preference — e.g. Cash / envelopes, Zelle, or wedding registry link';
  } else if (eventType === 'Baptism / First Communion') {
    if (lblChurch) lblChurch.textContent = isEs ? 'Datos de la Iglesia / Misa (Opcional)' : 'Church / Mass Information (Optional)';
    if (lblReception) lblReception.textContent = isEs ? 'Lugar de la Recepción / Convivio' : 'Reception / Gathering Location';
    if (textareaReception) textareaReception.placeholder = isEs ? 'Nombre del Lugar, Dirección Completa y Hora\nej. Salón Jardín Real, Chicago, IL — 2:00 PM' : 'Venue Name, Full Address, and Start Time\ne.g. Royal Garden Hall, Chicago, IL — 2:00 PM';
    if (btnTimeline) btnTimeline.textContent = isEs ? '✨ Llenar Itinerario de Celebración' : '✨ Fill Sample Celebration Timeline';
    if (textareaMilestones) textareaMilestones.placeholder = TIMELINE_TEMPLATES.sacrament[isEs ? 'es' : 'en'];
    if (card3Title) card3Title.textContent = isEs ? 'Personalización, Música y Padrinos' : 'Personalization, Music & Padrinos';
    if (lblCourt) lblCourt.textContent = isEs ? 'Padrinos (Opcional)' : 'Godparents / Padrinos (Optional)';
    if (hintCourt) hintCourt.textContent = isEs ? 'Sección especial para agradecer y mencionar a los padrinos.' : 'Dedicated section highlighting godparents / padrinos.';
    if (textareaCourt && !isBasic) {
      textareaCourt.placeholder = isEs
        ? 'Escribe los nombres, ej:\nPadrinos: Juan y Carmen Gómez'
        : 'List names, e.g.:\nGodparents / Padrinos: Juan & Carmen Gomez';
    }
    if (inputDress) inputDress.placeholder = isEs ? 'Cualquier estilo — ej. Semiformal, tonos claros o pastel' : 'Any dress code — e.g. Sunday Best, Semi-formal, or pastel tones';
    if (inputRegistry) inputRegistry.placeholder = isEs ? 'Opcional — ej. Lluvia de sobres, detalles o sin mesa de regalos' : 'Optional — e.g. Cash / envelopes or no gifts needed';
  } else if (!hasCourt) {
    if (lblChurch) lblChurch.textContent = isEs ? 'Datos de la Ceremonia / Misa (Opcional)' : 'Ceremony / Mass Information (Optional)';
    if (lblReception) lblReception.textContent = isEs ? 'Lugar y Dirección del Evento' : 'Event Venue / Location & Start Time';
    if (textareaReception) textareaReception.placeholder = isEs ? 'Nombre del Lugar o Dirección Completa y Hora de Inicio' : 'Venue Name or Full Address, and Start Time';
    if (btnTimeline) btnTimeline.textContent = isEs ? '✨ Llenar Itinerario del Evento' : '✨ Fill Sample Event Timeline';
    if (textareaMilestones) textareaMilestones.placeholder = TIMELINE_TEMPLATES.party[isEs ? 'es' : 'en'];
    if (card3Title) card3Title.textContent = isEs ? 'Personalización y Música' : 'Personalization & Music';

    if (eventType === 'Baby Shower / Gender Reveal') {
      if (inputDress) inputDress.placeholder = isEs ? 'ej. Tonos pastel, azul o rosa, vestimenta casual elegante' : 'e.g. Pastel tones, pink or blue, casual chic';
      if (inputRegistry) inputRegistry.placeholder = isEs ? 'ej. Mesa de regalos (Amazon/Target), pañales y toallitas, o sobres' : 'e.g. Baby registry (Amazon/Target), diapers & wipes, or cash gifts';
    } else {
      if (inputDress) inputDress.placeholder = isEs ? 'Cualquier estilo — ej. Casual elegante, Semiformal, Formal' : 'Any dress code — e.g. Casual chic, Semi-formal, Formal';
      if (inputRegistry) inputRegistry.placeholder = isEs ? 'Opcional — ej. Lluvia de sobres, Zelle, o enlace de regalos' : 'Optional — e.g. Cash / envelopes, Zelle, or gift registry';
    }
  } else {
    // Quinceañera (default)
    if (lblChurch) lblChurch.textContent = isEs ? 'Datos de la Iglesia / Misa (Opcional)' : 'Church / Mass Information (Optional)';
    if (lblReception) lblReception.textContent = isEs ? 'Datos del Salón de Recepción / Banquete' : 'Reception / Banquet Hall Information';
    if (textareaReception) textareaReception.placeholder = isEs ? 'Nombre del Salón, Dirección Completa y Hora\nej. Salón Gran Palacio, Chicago, IL — 5:00 PM' : 'Hall / Venue Name, Full Address, and Start Time\ne.g. The Grand Palace Ballroom, Chicago, IL — 5:00 PM';
    if (btnTimeline) btnTimeline.textContent = isEs ? '✨ Llenar Itinerario de Quinceañera' : '✨ Fill Sample Quinceañera Timeline';
    if (textareaMilestones) textareaMilestones.placeholder = TIMELINE_TEMPLATES.quince[isEs ? 'es' : 'en'];
    if (card3Title) card3Title.textContent = isEs ? 'Personalización, Música y Corte' : 'Personalization, Music & Court';
    if (lblCourt) lblCourt.textContent = isEs ? 'Corte de Honor / Padrinos / Damas y Chambelanes (Opcional)' : 'Court of Honor / Padrinos / Damas & Chambelanes (Optional)';
    if (hintCourt) hintCourt.textContent = isEs ? 'Sección especial para destacar a tu corte de honor, damas, chambelanes o padrinos.' : 'Dedicated roster section highlighting court members and godparents.';
    if (textareaCourt && !isBasic) {
      textareaCourt.placeholder = isEs
        ? 'Escribe nombres y roles, ej:\nChambelán de Honor: Mateo Ramírez\nDamas: Camila, Valentina, Sofía\nPadrinos: Juan y Carmen Gómez'
        : 'List names and roles, e.g.:\nChambelán de Honor: Mateo Ramirez\nDamas: Camila, Valentina, Sofia\nPadrinos: Juan & Carmen Gomez';
    }
    if (inputDress) inputDress.placeholder = isEs ? 'Cualquier estilo — ej. Formal, Vaquero, o colores a evitar' : 'Any dress code — e.g. Formal, Semi-formal, Vaquero, or colors to avoid';
    if (inputRegistry) inputRegistry.placeholder = isEs ? 'Cualquier preferencia — ej. Lluvia de sobres, Zelle, Venmo o mesa de regalos' : 'Any preference — e.g. Cash / envelopes, Zelle, Venmo, or registry link';
  }
}

/**
 * Activates Step 2 (Detailed Invitation Form)
 */
function activateStep2(shouldScroll = true) {
  const step1Sec = document.getElementById('step-1-section');
  const step2Sec = document.getElementById('step-2-section');
  const step3Sec = document.getElementById('step-3-confirmation');

  if (step1Sec) step1Sec.classList.add('is-hidden');
  if (step2Sec) step2Sec.classList.remove('is-hidden');
  if (step3Sec) step3Sec.classList.add('is-hidden');

  currentActiveStep = 2;
  updateStepper(2);
  updatePricingSummary();
  updateSameVenueButton();
  syncLocalizedDynamicUI();
  saveDraft();

  // Personalize Step 2 WhatsApp help link
  const waHelpLink = document.getElementById('step2-wa-help-link');
  if (waHelpLink) {
    const celebrant = document.getElementById('field-celebrant-name')?.value.trim() || '';
    const msg = isSpanishActive()
      ? `¡Hola Diseños Luna! Estoy llenando el formulario (${currentOrderRef}${celebrant ? ' - ' + celebrant : ''}) y tengo una duda.`
      : `Hi Diseños Luna! I'm filling out the order form (${currentOrderRef}${celebrant ? ' - ' + celebrant : ''}) and have a quick question.`;
    waHelpLink.href = `https://wa.me/18152427556?text=${encodeURIComponent(msg)}`;
  }

  if (shouldScroll) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

/**
 * Returns user from Step 2 back to Step 1
 */
function initBackToStep1Button() {
  const returnToStep1 = () => {
    const step1Sec = document.getElementById('step-1-section');
    const step2Sec = document.getElementById('step-2-section');
    const step3Sec = document.getElementById('step-3-confirmation');
    const step2Err = document.getElementById('step-2-error');

    if (step1Sec) step1Sec.classList.remove('is-hidden');
    if (step2Sec) step2Sec.classList.add('is-hidden');
    if (step3Sec) step3Sec.classList.add('is-hidden');
    if (step2Err) step2Err.classList.add('is-hidden');

    currentActiveStep = 1;
    updateStepper(1);
    updateResumeStep2Button();
    saveDraft();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const btnChangePkg = document.getElementById('btn-change-pkg');
  if (btnChangePkg) btnChangePkg.addEventListener('click', returnToStep1);

  const btnRecapEdit = document.getElementById('btn-recap-edit');
  if (btnRecapEdit) btnRecapEdit.addEventListener('click', returnToStep1);
}

/**
 * Adapts feature inputs based on selected package (Basic vs Premium)
 */
function applyDynamicPackageRules(packageType) {
  const isBasic = packageType.toLowerCase().includes('basic');

  const blockMusic = document.getElementById('block-music');
  const badgeMusic = document.getElementById('badge-music');
  const inputSong = document.getElementById('det-song');
  const hintMusic = document.getElementById('hint-music');

  const blockCountdown = document.getElementById('block-countdown');
  const badgeCountdown = document.getElementById('badge-countdown');
  const selectCountdown = document.getElementById('det-countdown');

  const blockCourt = document.getElementById('block-court');
  const badgeCourt = document.getElementById('badge-court');
  const textareaCourt = document.getElementById('det-court');

  const selectLanguage = document.getElementById('det-language');
  const optBilingual = document.getElementById('opt-bilingual');
  const hintLanguage = document.getElementById('hint-language');
  const isSpanish = isSpanishActive();

  const optEnglish = document.getElementById('opt-english');
  const optSpanish = document.getElementById('opt-spanish');
  if (optEnglish) optEnglish.textContent = isSpanish ? 'Solo Inglés' : 'English Only';
  if (optSpanish) optSpanish.textContent = isSpanish ? 'Solo Español' : 'Spanish Only';

  document.querySelectorAll('.btn-inline-upgrade').forEach(btn => {
    btn.classList.toggle('is-hidden', !isBasic);
  });

  if (isBasic) {
    if (badgeMusic) {
      badgeMusic.textContent = isSpanish ? 'Función Premium (No en Básico)' : 'Premium Feature (Not in Basic)';
      badgeMusic.className = 'feature-badge badge-locked';
    }
    if (inputSong) {
      inputSong.placeholder = isSpanish ? 'La música de fondo está incluida en el paquete Premium ($70)' : 'Background music is included in the Premium package ($70)';
      inputSong.disabled = true;
    }
    if (hintMusic) {
      hintMusic.textContent = isSpanish ? 'La música es exclusiva de Premium. Puedes cambiar de paquete arriba si deseas agregarla.' : 'Music playback is exclusive to Premium. Switch packages above if you’d like to add music.';
    }
    if (blockMusic) blockMusic.classList.add('is-locked');

    if (badgeCountdown) {
      badgeCountdown.textContent = isSpanish ? 'Función Premium (No en Básico)' : 'Premium Feature (Not in Basic)';
      badgeCountdown.className = 'feature-badge badge-locked';
    }
    if (selectCountdown) {
      selectCountdown.innerHTML = isSpanish
        ? '<option value="Not Included in Basic" selected>No incluido en Paquete Básico</option>'
        : '<option value="Not Included in Basic" selected>Not included in Basic Package</option>';
      selectCountdown.disabled = true;
    }
    if (blockCountdown) blockCountdown.classList.add('is-locked');

    if (badgeCourt) {
      badgeCourt.textContent = isSpanish ? 'Función Premium (No en Básico)' : 'Premium Feature (Not in Basic)';
      badgeCourt.className = 'feature-badge badge-locked';
    }
    if (textareaCourt) {
      textareaCourt.placeholder = isSpanish ? 'La sección de corte de honor está incluida en el paquete Premium ($70).' : 'Court of honor roster is included in the Premium package ($70).';
      textareaCourt.disabled = true;
    }
    if (blockCourt) blockCourt.classList.add('is-locked');

    if (selectLanguage && selectLanguage.value.toLowerCase().includes('bilingual')) {
      selectLanguage.value = isSpanish ? 'Spanish Only' : 'English Only';
    }
    if (optBilingual) {
      optBilingual.disabled = true;
      optBilingual.textContent = isSpanish ? 'Bilingüe (Solo en Paquete Premium)' : 'Bilingual (Premium Package Only)';
    }
    if (hintLanguage) {
      hintLanguage.textContent = isSpanish
        ? 'El paquete Básico ($55) incluye un solo idioma. Para versión bilingüe (Inglés y Español), selecciona Premium ($70).'
        : 'Basic ($55) includes single language (English or Spanish). Bilingual is included in Premium ($70).';
      hintLanguage.className = 'field-hint hint-warning';
    }
  } else {
    if (badgeMusic) {
      badgeMusic.textContent = isSpanish ? 'Incluido con Premium ✓' : 'Included with Premium ✓';
      badgeMusic.className = 'feature-badge badge-included';
    }
    if (inputSong) {
      inputSong.placeholder = isSpanish ? 'Artista y Título de la Canción (o enlace de YouTube/Spotify)' : 'Artist and Song Title (or YouTube/Spotify link)';
      inputSong.disabled = false;
    }
    if (hintMusic) {
      hintMusic.textContent = isSpanish ? 'Suena automáticamente al abrir el sobre virtual (Incluido en Premium).' : 'Plays automatically when guests open the virtual envelope (Included in Premium).';
    }
    if (blockMusic) blockMusic.classList.remove('is-locked');

    if (badgeCountdown) {
      badgeCountdown.textContent = isSpanish ? 'Incluido con Premium ✓' : 'Included with Premium ✓';
      badgeCountdown.className = 'feature-badge badge-included';
    }
    if (selectCountdown) {
      const prevVal = selectCountdown.value;
      selectCountdown.innerHTML = isSpanish ? `
        <option value="Yes, include live countdown">Sí, incluir reloj de cuenta regresiva en vivo</option>
        <option value="No, skip countdown">No se necesita cuenta regresiva</option>
      ` : `
        <option value="Yes, include live countdown">Yes, include live countdown clock</option>
        <option value="No, skip countdown">No countdown needed</option>
      `;
      if (prevVal === 'No, skip countdown') {
        selectCountdown.value = prevVal;
      }
      selectCountdown.disabled = false;
    }
    if (blockCountdown) blockCountdown.classList.remove('is-locked');

    if (badgeCourt) {
      badgeCourt.textContent = isSpanish ? 'Incluido con Premium ✓' : 'Included with Premium ✓';
      badgeCourt.className = 'feature-badge badge-included';
    }
    if (textareaCourt) {
      textareaCourt.disabled = false;
    }
    if (blockCourt) blockCourt.classList.remove('is-locked');

    if (optBilingual) {
      optBilingual.disabled = false;
      optBilingual.textContent = isSpanish ? 'Bilingüe (Inglés y Español) ✓ Incluido' : 'Bilingual (English & Spanish) ✓ Included';
    }
    if (selectLanguage && !selectLanguage.dataset.userPicked) {
      selectLanguage.value = 'Bilingual (English & Spanish)';
    }
    if (hintLanguage) {
      hintLanguage.textContent = isSpanish
        ? 'Incluye traducción bilingüe completa (Inglés y Español) en tu invitación.'
        : 'Includes full bilingual English & Spanish translation in your invitation.';
      hintLanguage.className = 'field-hint hint-success';
    }
  }
}

/**
 * Live feedback and link recognition for Cloud Album Link input
 */
function initCloudLinkFeedback() {
  const input = document.getElementById('det-cloud-link');
  const feedback = document.getElementById('cloud-link-feedback');
  if (!input || !feedback) return;

  const checkLink = () => {
    const rawVal = input.value.trim();
    const isEs = isSpanishActive();
    feedback.className = 'cloud-link-feedback';

    if (!rawVal) {
      feedback.classList.add('is-hidden');
      feedback.textContent = '';
      return;
    }

    const val = rawVal.toLowerCase();
    const hasValidUrlShape = /^https?:\/\//i.test(val) || /[a-z0-9-]+\.[a-z]{2,}/i.test(val);

    if (!hasValidUrlShape) {
      feedback.classList.add('is-hint');
      feedback.innerHTML = `
        <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" style="display:inline-block; vertical-align:-2px;">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="12"></line>
          <line x1="12" y1="16" x2="12.01" y2="16"></line>
        </svg>
        <span>${isEs ? 'Ingresa un enlace válido (ej. drive.google.com, icloud.com o dropbox.com)' : 'Please enter a share link (e.g. drive.google.com, icloud.com, or dropbox.com)'}</span>
      `;
      feedback.classList.remove('is-hidden');
      return;
    }

    let service = '';
    if (val.includes('google.com') || val.includes('photos.app.goo.gl')) {
      service = 'Google Drive / Google Photos';
    } else if (val.includes('icloud.com')) {
      service = 'iCloud Shared Album';
    } else if (val.includes('dropbox.com')) {
      service = 'Dropbox';
    } else if (val.includes('onedrive') || val.includes('1drv.ms') || val.includes('live.com')) {
      service = 'OneDrive';
    }

    const msg = service
      ? (isEs ? `${service} reconocido • ¡Descargaremos tus fotos directo de ahí!` : `${service} recognized • We will retrieve your photos directly!`)
      : (isEs ? 'Enlace guardado • Accederemos a tus fotos compartidas directamente.' : 'Link saved • We will access your shared photos directly.');

    feedback.classList.add(service ? 'is-valid' : 'is-neutral');
    feedback.innerHTML = `
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" style="display:inline-block; vertical-align:-2px;">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
      <span>${escapeHtml(msg)}</span>
    `;
    feedback.classList.remove('is-hidden');
  };

  input.addEventListener('input', checkLink);
  input.addEventListener('change', checkLink);
  input.addEventListener('blur', () => {
    const val = input.value.trim();
    if (val && !/^https?:\/\//i.test(val) && !val.startsWith('//') && /[a-z0-9-]+\.[a-z]{2,}/i.test(val)) {
      input.value = 'https://' + val;
      checkLink();
      saveDraft();
    }
  });
}

/**
 * Step 2: Final Details Form Submission via Web3Forms
 */
function initStep2Form() {
  const form = document.getElementById('step-2-details-form');
  const submitBtn = document.getElementById('submit-final-details-btn');
  const errorBanner = document.getElementById('step-2-error');
  const errorMsgBox = document.getElementById('step-2-error-msg');
  const btnErrorWa = document.getElementById('btn-error-wa-fallback');
  const selectLanguage = document.getElementById('det-language');

  if (selectLanguage) {
    selectLanguage.addEventListener('change', () => {
      selectLanguage.dataset.userPicked = 'true';
    });
  }

  if (!form) return;

  ['det-theme-colors', 'det-reception'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => {
        el.classList.remove('has-error');
        const errEl = document.getElementById(`err-${id}`);
        if (errEl) errEl.classList.remove('is-visible');
        if (errorBanner) errorBanner.classList.add('is-hidden');
      });
    }
  });

  if (btnErrorWa) {
    btnErrorWa.addEventListener('click', () => {
      if (currentOrderSummary && navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(currentOrderSummary).catch(() => {});
      }
      const waText = currentOrderSummary
        ? currentOrderSummary.slice(0, 1500)
        : `Order ${currentOrderRef}`;
      window.open(`https://wa.me/18152427556?text=${encodeURIComponent(waText)}`, '_blank', 'noopener');
    });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (errorBanner) errorBanner.classList.add('is-hidden');

    const themeColorsInput = document.getElementById('det-theme-colors');
    const receptionInput = document.getElementById('det-reception');

    let hasErrors = false;
    let firstError = null;

    if (!themeColorsInput || !themeColorsInput.value.trim()) {
      hasErrors = true;
      if (themeColorsInput) themeColorsInput.classList.add('has-error');
      const errEl = document.getElementById('err-det-theme-colors');
      if (errEl) errEl.classList.add('is-visible');
      if (!firstError) firstError = themeColorsInput;
    }

    if (!receptionInput || !receptionInput.value.trim()) {
      hasErrors = true;
      if (receptionInput) receptionInput.classList.add('has-error');
      const errEl = document.getElementById('err-det-reception');
      if (errEl) errEl.classList.add('is-visible');
      if (!firstError) firstError = receptionInput;
    }

    if (hasErrors) {
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
        firstError.focus();
      }
      return;
    }

    const isSpanish = isSpanishActive();

    const clientName = document.getElementById('field-client-name')?.value.trim() || (isSpanish ? 'Cliente' : 'Customer');
    const clientPhone = document.getElementById('field-client-phone')?.value.trim() || '';
    const clientEmail = document.getElementById('field-client-email')?.value.trim() || '';
    currentClientEmail = clientEmail;

    const socialHandle = document.getElementById('field-social-handle')?.value.trim() || (isSpanish ? 'No proporcionado' : 'None provided');
    const preferredContact = document.getElementById('field-preferred-contact')?.value.trim() || 'WhatsApp';
    const eventType = document.getElementById('field-event-type')?.value.trim() || '';
    const celebrantName = document.getElementById('field-celebrant-name')?.value.trim() || (isSpanish ? 'Festejado(a)' : 'Celebrant');
    const eventDate = document.getElementById('field-event-date')?.value.trim() || '';
    const themeColors = themeColorsInput.value.trim();
    const rawLanguage = document.getElementById('det-language')?.value || (isSpanish ? 'Solo Español' : 'English Only');
    const isBasicOrder = currentSelectedPackage.toLowerCase().includes('basic');
    const language = (isBasicOrder && rawLanguage.toLowerCase().includes('bilingual'))
      ? (isSpanish ? 'Solo Español' : 'English Only')
      : rawLanguage;
    const ceremonyVisible = !document.getElementById('block-ceremony')?.classList.contains('is-hidden');
    const courtVisible = !document.getElementById('block-court')?.classList.contains('is-hidden');
    const church = ceremonyVisible
      ? (document.getElementById('det-church')?.value.trim() || (isSpanish ? 'No especificado' : 'N/A'))
      : (isSpanish ? 'No aplica' : 'N/A');
    const reception = receptionInput.value.trim();
    const milestones = document.getElementById('det-milestones')?.value.trim() || (isSpanish ? 'No especificado' : 'N/A');
    const song = isBasicOrder ? (isSpanish ? 'No incluido en Básico' : 'Not included in Basic') : (document.getElementById('det-song')?.value.trim() || (isSpanish ? 'Ninguna' : 'None'));
    const countdown = isBasicOrder ? (isSpanish ? 'No incluido en Básico' : 'Not included in Basic') : (document.getElementById('det-countdown')?.value.trim() || (isSpanish ? 'No especificado' : 'N/A'));
    const quote = document.getElementById('det-quote')?.value.trim() || (isSpanish ? 'Ninguno' : 'None');
    const court = !courtVisible
      ? (isSpanish ? 'No aplica' : 'N/A')
      : (isBasicOrder ? (isSpanish ? 'No incluido en Básico' : 'Not included in Basic') : (document.getElementById('det-court')?.value.trim() || (isSpanish ? 'Ninguno' : 'None')));
    const dressCode = document.getElementById('det-dress-code')?.value.trim() || (isSpanish ? 'Ninguno' : 'None');
    const registry = document.getElementById('det-registry')?.value.trim() || (isSpanish ? 'Ninguna' : 'None');
    const notes = document.getElementById('det-notes')?.value.trim() || (isSpanish ? 'Ninguna' : 'None');
    const qrAddonText = currentQrAddon
      ? (isSpanish ? 'Sí — Tarjetas QR para Mesas + Álbum de Fotos (+$20)' : 'Yes — QR Table Cards + Shared Photo Album (+$20)')
      : (isSpanish ? 'No' : 'No');

    let rawCloudLink = document.getElementById('det-cloud-link')?.value.trim() || '';
    if (rawCloudLink && !/^https?:\/\//i.test(rawCloudLink) && !rawCloudLink.startsWith('//')) {
      rawCloudLink = 'https://' + rawCloudLink;
    }
    const cloudLink = rawCloudLink || (isSpanish ? 'No proporcionado' : 'None provided');

    if (isSpanish) {
      currentOrderSummary = `══════════════════════════════════════\n` +
        `DISEÑOS LUNA — PEDIDO DE INVITACIÓN\n` +
        `══════════════════════════════════════\n\n` +
        `• Idioma de Contacto: ESPAÑOL 🇲🇽 (Enviar mensaje de texto en Español)\n` +
        `• Referencia de Pedido: ${currentOrderRef}\n` +
        `• Paquete Seleccionado: ${currentSelectedPackage}\n` +
        `• Tarjetas QR para Mesas: ${qrAddonText}\n` +
        `• Total Estimado: ${currentTotalPrice}\n` +
        `• Estado de Pago: Pendiente de coordinar con el cliente\n\n` +
        `• Nombre del Cliente: ${clientName}\n` +
        `• Teléfono / WhatsApp: ${clientPhone}\n` +
        `• Correo: ${clientEmail || 'No proporcionado'}\n` +
        `• Contacto Preferido: ${preferredContact}\n` +
        `• Red Social: ${socialHandle}\n` +
        `• Tipo de Evento: ${eventType}\n` +
        `• Festejado(a) o Pareja: ${celebrantName}\n` +
        `• Fecha del Evento: ${eventDate}\n` +
        `• Tema y Colores: ${themeColors}\n` +
        `• Idioma de la Invitación: ${language}\n` +
        `• Ceremonia / Iglesia: ${church}\n` +
        `• Salón de Recepción: ${reception}\n` +
        `• Itinerario y Horarios: ${milestones}\n` +
        `• Canción Solicitada: ${song}\n` +
        `• Cuenta Regresiva: ${countdown}\n` +
        `• Dedicatoria: ${quote}\n` +
        `• Corte de Honor: ${court}\n` +
        `• Código de Vestimenta: ${dressCode}\n` +
        `• Mesa de Regalos: ${registry}\n` +
        `• Fotos del Evento: Enviar por WhatsApp al (815) 242-7556\n` +
        `• Enlace de Fotos en Nube: ${cloudLink}\n` +
        `• Notas Especiales: ${notes}\n`;
    } else {
      currentOrderSummary = `══════════════════════════════════════\n` +
        `DISEÑOS LUNA — INVITATION ORDER\n` +
        `══════════════════════════════════════\n\n` +
        `• Customer Language: ENGLISH 🇺🇸 (Text customer in English)\n` +
        `• Order Reference: ${currentOrderRef}\n` +
        `• Selected Package: ${currentSelectedPackage}\n` +
        `• QR Table Cards Add-On: ${qrAddonText}\n` +
        `• Estimated Total: ${currentTotalPrice}\n` +
        `• Payment Status: Pending arrangement with customer\n\n` +
        `• Client Name: ${clientName}\n` +
        `• Phone/WhatsApp: ${clientPhone}\n` +
        `• Email: ${clientEmail || 'None provided'}\n` +
        `• Preferred Contact: ${preferredContact}\n` +
        `• Social Handle: ${socialHandle}\n` +
        `• Event Type: ${eventType}\n` +
        `• Celebrant(s): ${celebrantName}\n` +
        `• Event Date: ${eventDate}\n` +
        `• Theme & Colors: ${themeColors}\n` +
        `• Language Preference: ${language}\n` +
        `• Ceremony: ${church}\n` +
        `• Reception: ${reception}\n` +
        `• Schedule Milestones: ${milestones}\n` +
        `• Song Request: ${song}\n` +
        `• Countdown Clock: ${countdown}\n` +
        `• Dedication Message: ${quote}\n` +
        `• Court of Honor: ${court}\n` +
        `• Dress Code: ${dressCode}\n` +
        `• Gift Registry: ${registry}\n` +
        `• Celebration Photos: Send via WhatsApp to (815) 242-7556\n` +
        `• Cloud Album Link: ${cloudLink}\n` +
        `• Special Notes: ${notes}\n`;
    }

    const originalBtnHtml = submitBtn ? submitBtn.innerHTML : '';
    if (submitBtn) {
      submitBtn.innerHTML = `<span>${isSpanish ? 'Enviando Pedido...' : 'Submitting Order...'}</span>`;
      submitBtn.disabled = true;
    }

    const formData = new FormData();
    const accessKeyInput = document.getElementById('w3-access-key');
    const accessKey = (accessKeyInput && accessKeyInput.value && accessKeyInput.value !== 'YOUR_ACCESS_KEY_HERE')
      ? accessKeyInput.value
      : WEB3FORMS_ACCESS_KEY;

    formData.append('access_key', accessKey);
    formData.append('subject', isSpanish
      ? `NUEVO PEDIDO [ESPAÑOL 🇲🇽] — ${currentSelectedPackage.toUpperCase()} (${currentTotalPrice}) — ${currentOrderRef} — ${clientName}`
      : `NEW ORDER [ENGLISH 🇺🇸] — ${currentSelectedPackage.toUpperCase()} (${currentTotalPrice}) — ${currentOrderRef} — ${clientName}`);
    formData.append('from_name', isSpanish ? 'Diseños Luna — Pedidos' : 'Diseños Luna — Orders');
    if (clientEmail) {
      formData.append('replyto', clientEmail);
    }
    formData.append('botcheck', '');

    if (isSpanish) {
      formData.append('Idioma_del_Cliente', 'ESPAÑOL 🇲🇽 (Enviar mensaje de texto en Español)');
      formData.append('Referencia_de_Pedido', currentOrderRef);
      formData.append('Paquete_Seleccionado', currentSelectedPackage);
      formData.append('Tarjetas_QR_Mesas', qrAddonText);
      formData.append('Total_Estimado', currentTotalPrice);
      formData.append('Nombre_del_Cliente', clientName);
      formData.append('Telefono_del_Cliente', clientPhone);
      formData.append('email', clientEmail || 'No proporcionado');
      formData.append('Red_Social', socialHandle);
      formData.append('Metodo_de_Contacto_Preferido', preferredContact);
      formData.append('Tipo_de_Evento', eventType);
      formData.append('Nombre_del_Festejado_o_Pareja', celebrantName);
      formData.append('Fecha_del_Evento', eventDate);
      formData.append('Tema_y_Colores', themeColors);
      formData.append('Idioma_de_la_Invitacion', language);
      formData.append('Ceremonia_Iglesia_y_Direccion', church);
      formData.append('Recepcion_Salon_y_Direccion', reception);
      formData.append('Itinerario_y_Horarios', milestones);
      formData.append('Cancion_de_Fondo', song);
      formData.append('Cuenta_Regresiva_en_Vivo', countdown);
      formData.append('Dedicatoria_o_Versiculo', quote);
      formData.append('Corte_de_Honor_y_Padrinos', court);
      formData.append('Codigo_de_Vestimenta', dressCode);
      formData.append('Mesa_de_Regalos', registry);
      formData.append('Metodo_Envio_Fotos', 'Envío directo por WhatsApp al (815) 242-7556');
      formData.append('Enlace_de_Fotos_en_Nube', cloudLink);
      formData.append('Notas_Especiales', notes);
    } else {
      formData.append('Customer_Language', 'ENGLISH 🇺🇸 (Text customer in English)');
      formData.append('Order_Reference', currentOrderRef);
      formData.append('Selected_Package', currentSelectedPackage);
      formData.append('QR_Table_Cards_Addon', qrAddonText);
      formData.append('Estimated_Total', currentTotalPrice);
      formData.append('Client_Name', clientName);
      formData.append('Client_Phone', clientPhone);
      formData.append('email', clientEmail || 'None provided');
      formData.append('Social_Handle', socialHandle);
      formData.append('Preferred_Contact', preferredContact);
      formData.append('Event_Type', eventType);
      formData.append('Celebrant_Name', celebrantName);
      formData.append('Event_Date', eventDate);
      formData.append('Theme_and_Colors', themeColors);
      formData.append('Language_Preference', language);
      formData.append('Ceremony_Venue_and_Address', church);
      formData.append('Reception_Venue_and_Address', reception);
      formData.append('Schedule_Milestones', milestones);
      formData.append('Background_Song_Request', song);
      formData.append('Live_Countdown_Enabled', countdown);
      formData.append('Dedication_Message', quote);
      formData.append('Court_of_Honor', court);
      formData.append('Dress_Code', dressCode);
      formData.append('Gift_Registry', registry);
      formData.append('Photo_Submission_Method', 'Sending directly via WhatsApp to (815) 242-7556');
      formData.append('Cloud_Album_Link', cloudLink);
      formData.append('Special_Notes', notes);
    }

    const submissionEndpoint = form.action || 'https://api.web3forms.com/submit';

    fetch(submissionEndpoint, {
      method: 'POST',
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    }).then(async (response) => {
      let res = null;
      try {
        res = await response.json();
      } catch (parseErr) {
        res = null;
      }

      if (response.ok && (!res || res.success !== false)) {
        if (submitBtn) {
          submitBtn.innerHTML = originalBtnHtml;
          submitBtn.disabled = false;
        }
        clearDraft(false);
        const packageDisplay = currentQrAddon
          ? `${currentSelectedPackage} + QR & Album (${currentTotalPrice})`
          : currentSelectedPackage;
        activateStep3(clientName, celebrantName, eventDate, packageDisplay, currentOrderRef, rawCloudLink);
      } else {
        throw new Error((res && res.message) || 'Submission rejected');
      }
    }).catch(() => {
      if (submitBtn) {
        submitBtn.innerHTML = originalBtnHtml;
        submitBtn.disabled = false;
      }
      if (btnErrorWa) {
        btnErrorWa.textContent = isSpanish
          ? 'Copiar Detalles y Enviar por WhatsApp'
          : 'Copy Details & Send on WhatsApp';
      }
      if (errorMsgBox) {
        errorMsgBox.textContent = isSpanish
          ? 'No pudimos enviar el formulario por un problema de conexión. Tus datos siguen guardados — intenta de nuevo o envíanos tu pedido directo por WhatsApp.'
          : 'We could not submit right now due to a connection issue. Your details are still saved — please try again or send your order directly on WhatsApp.';
      }
      if (errorBanner) {
        errorBanner.classList.remove('is-hidden');
        errorBanner.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });
}

/**
 * Activates Step 3 Confirmation View ("Order received!")
 */
function activateStep3(clientName, celebrantName, eventDate, packageDisplay, orderRef, rawCloudLink) {
  const step1Sec = document.getElementById('step-1-section');
  const step2Sec = document.getElementById('step-2-section');
  const step3Sec = document.getElementById('step-3-confirmation');

  if (step1Sec) step1Sec.classList.add('is-hidden');
  if (step2Sec) step2Sec.classList.add('is-hidden');
  if (step3Sec) step3Sec.classList.remove('is-hidden');

  updateStepper(3);

  const setConfText = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = val;
  };
  setConfText('conf-client-name', clientName || 'Customer');
  setConfText('conf-celebrant', celebrantName || 'Celebrant');
  setConfText('conf-event-date', eventDate || '—');
  setConfText('conf-package', packageDisplay || currentSelectedPackage);
  setConfText('conf-order-id', orderRef || currentOrderRef);

  const confCloudRow = document.getElementById('conf-cloud-row');
  const confCloudLink = document.getElementById('conf-cloud-link');
  if (confCloudRow && confCloudLink) {
    if (rawCloudLink) {
      confCloudRow.classList.remove('is-hidden');
      confCloudLink.textContent = '';
      const anchor = document.createElement('a');
      anchor.href = rawCloudLink;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.style.color = '#b83258';
      anchor.style.textDecoration = 'underline';
      anchor.textContent = rawCloudLink;
      confCloudLink.appendChild(anchor);
    } else {
      confCloudRow.classList.add('is-hidden');
    }
  }

  const summaryPre = document.getElementById('summary-preview-pre');
  if (summaryPre) {
    summaryPre.textContent = currentOrderSummary;
  }

  // Personalize Step 3 "Email Copy to Myself" link
  const emailCopyBtn = document.getElementById('btn-email-copy');
  if (emailCopyBtn) {
    const isEs = isSpanishActive();
    const subject = isEs
      ? `Mi Pedido Diseños Luna (${orderRef || currentOrderRef}) — ${celebrantName}`
      : `My Diseños Luna Order (${orderRef || currentOrderRef}) — ${celebrantName}`;
    const bodyText = currentOrderSummary.length > 1750
      ? currentOrderSummary.slice(0, 1750) + '\n...'
      : currentOrderSummary;
    const recipient = encodeURIComponent(currentClientEmail || '');
    emailCopyBtn.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
  }

  // Personalize Step 3 Hero WhatsApp link
  const waBtn = document.getElementById('conf-btn-wa-photos');
  if (waBtn) {
    const isSpanish = isSpanishActive();
    const celebrant = celebrantName || 'Custom Invitation';
    const ref = orderRef || currentOrderRef;
    const msg = isSpanish
      ? `¡Hola Diseños Luna! Aquí te envío las fotos para mi pedido ${ref} (${celebrant}).`
      : `Hi Diseños Luna! Here are the photos for my order ${ref} (${celebrant}).`;
    waBtn.href = `https://wa.me/18152427556?text=${encodeURIComponent(msg)}`;
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/**
 * Updates Stepper visual dots & labels
 */
function updateStepper(activeStepNumber) {
  const s1 = document.getElementById('step-indicator-1');
  const s2 = document.getElementById('step-indicator-2');
  const s3 = document.getElementById('step-indicator-3');

  [s1, s2, s3].forEach(s => {
    if (s) s.classList.remove('is-active', 'is-completed');
  });

  if (activeStepNumber === 1) {
    if (s1) s1.classList.add('is-active');
  } else if (activeStepNumber === 2) {
    if (s1) s1.classList.add('is-completed');
    if (s2) s2.classList.add('is-active');
  } else if (activeStepNumber === 3) {
    if (s1) s1.classList.add('is-completed');
    if (s2) s2.classList.add('is-completed');
    if (s3) s3.classList.add('is-active');
  }
}

/**
 * Step 3: Copy Order Details, Download Receipt (.txt), and Start Another Order
 */
function initStep3Actions() {
  const copyBtn = document.getElementById('btn-copy-order-summary');
  const copyTextSpan = document.getElementById('copy-summary-text');

  if (copyBtn && copyTextSpan) {
    copyBtn.addEventListener('click', () => {
      if (!currentOrderSummary) return;
      const isEs = isSpanishActive();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(currentOrderSummary).then(() => {
          copyTextSpan.textContent = isEs ? '¡Detalles Copiados! ✓' : 'Order Details Copied! ✓';
          copyBtn.classList.add('is-copied');
          setTimeout(() => {
            copyTextSpan.textContent = isEs ? 'Copiar Detalles del Pedido' : 'Copy Order Details';
            copyBtn.classList.remove('is-copied');
          }, 3000);
        }).catch(() => {});
      }
    });
  }

  const downloadBtn = document.getElementById('btn-download-receipt');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      if (!currentOrderSummary) return;
      const blob = new Blob([currentOrderSummary], { type: 'text/plain;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `DisenosLuna-${currentOrderRef || 'Order'}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  const newOrderBtn = document.getElementById('btn-start-new-order');
  if (newOrderBtn) {
    newOrderBtn.addEventListener('click', () => {
      clearDraft(true);
      const step1Sec = document.getElementById('step-1-section');
      const step2Sec = document.getElementById('step-2-section');
      const step3Sec = document.getElementById('step-3-confirmation');
      if (step1Sec) step1Sec.classList.remove('is-hidden');
      if (step2Sec) step2Sec.classList.add('is-hidden');
      if (step3Sec) step3Sec.classList.add('is-hidden');
      updateStepper(1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}
