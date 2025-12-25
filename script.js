// Payment System - Select items and pay with eSewa or Bank QR
let selectedName = null;
let selectedPrice = 0;

function selectItem(name, price) {
  selectedName = name;
  selectedPrice = price;
  
  // Update the selected item display
  const nameEl = document.getElementById('item-name');
  const priceEl = document.getElementById('item-price');
  
  if (nameEl) nameEl.textContent = name;
  if (priceEl) priceEl.textContent = 'Rs. ' + price;
  
  console.log('Selected:', name, 'Price:', price);
}

function payEsewa() {
  // Check if item is selected
  if (!selectedPrice || selectedPrice <= 0) {
    alert('Please select an item first!');
    return;
  }
  
  console.log('eSewa payment for:', selectedName, 'Amount: Rs.' + selectedPrice);
  
  // Update modal title
  const titleEl = document.getElementById('qr-title');
  if (titleEl) {
    titleEl.textContent = 'Scan eSewa QR to Pay Rs. ' + selectedPrice;
  }
  
  // Show eSewa section, hide bank section
  const esewaSection = document.getElementById('esewa-section');
  const bankSection = document.getElementById('bank-section');
  
  if (esewaSection) esewaSection.style.display = 'block';
  if (bankSection) bankSection.style.display = 'none';
  
  // Load eSewa QR image
  const esewaQr = document.getElementById('esewa-qr');
  if (esewaQr) {
    esewaQr.src = 'img/esewa_qr.png';
    esewaQr.alt = 'eSewa QR Code';
  }
  
  // Show the modal
  showQr();
}

function payBank() {
  // Check if item is selected
  if (!selectedPrice || selectedPrice <= 0) {
    alert('Please select an item first!');
    return;
  }
  
  console.log('Bank payment for:', selectedName, 'Amount: Rs.' + selectedPrice);
  
  // Update modal title
  const titleEl = document.getElementById('qr-title');
  if (titleEl) {
    titleEl.textContent = 'Scan Bank QR to Pay Rs. ' + selectedPrice;
  }
  
  // Show bank section, hide eSewa section
  const bankSection = document.getElementById('bank-section');
  const esewaSection = document.getElementById('esewa-section');
  
  if (bankSection) bankSection.style.display = 'block';
  if (esewaSection) esewaSection.style.display = 'none';
  
  // Load Bank QR image
  const bankQr = document.getElementById('bank-qr');
  if (bankQr) {
    bankQr.src = 'img/bank_qr.png';
    bankQr.alt = 'Bank QR Code';
  }
  
  // Show the modal
  showQr();
}

function showQr() {
  const modal = document.getElementById('qr-modal');
  if (modal) {
    modal.style.display = 'flex';
    console.log('QR Modal opened');
  }
}

function closeQr() {
  const modal = document.getElementById('qr-modal');
  if (modal) {
    modal.style.display = 'none';
    console.log('QR Modal closed');
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  const nameEl = document.getElementById('item-name');
  const priceEl = document.getElementById('item-price');
  
  if (nameEl) nameEl.textContent = 'None';
  if (priceEl) priceEl.textContent = 'Rs. 0';
  
  console.log('Payment system initialized');
});
