// ═══════════════════════════════════════════════════════
//  CHANGE THESE
// ═══════════════════════════════════════════════════════

const TRIGGER    = '25+';
const IFRAME_URL = 'https://doodlecube.io';

// ═══════════════════════════════════════════════════════
//  Setup
// ═══════════════════════════════════════════════════════

const modalOverlay  = document.getElementById('modalOverlay');
const modalContent  = document.getElementById('modalContent');
const closeModalBtn = document.getElementById('closeModal');
const modalIframe   = document.getElementById('modalIframe');
const input         = document.getElementById('userInput');

let triggered = false;

function openModal() {
  // Set iframe src to load the site
  modalIframe.src = IFRAME_URL;

  // Show overlay and modal
  modalOverlay.style.display  = 'block';
  modalContent.style.display  = 'block';

  // Move focus into modal for accessibility
  modalContent.focus();
}

function closeModal() {
  // Hide overlay and modal
  modalOverlay.style.display = 'none';
  modalContent.style.display = 'none';

  // Clear iframe to stop any running scripts/media
  modalIframe.src = '';
}

// ── Trigger: type "25+" and press Enter ──
input.addEventListener('keydown', (e) => {
  if (triggered) return;
  if (e.key === 'Enter' && input.value === TRIGGER) {
    triggered = true;
    openModal();
  }
});

// ── Close: click overlay ──
modalOverlay.addEventListener('click', closeModal);

// ── Close: click X button ──
closeModalBtn.addEventListener('click', closeModal);

// ── Close: press ESC key ──
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modalContent.style.display === 'block') {
    closeModal();
  }
});   
