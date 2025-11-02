// Shared interactions for RMG-Electra template

document.addEventListener('DOMContentLoaded', () => {
  setupQuantityControls();
  setupAddressSelector();
  setupPaymentSelector();
  setupFilterActions();
});

function setupQuantityControls() {
  const controls = document.querySelectorAll('.quantity-control');
  controls.forEach((control) => {
    const minus = control.querySelector('button:first-child');
    const plus = control.querySelector('button:last-child');
    const valueEl = control.querySelector('span');
    if (!minus || !plus || !valueEl) return;
    let value = Number.parseInt(valueEl.textContent, 10) || 1;

    minus.addEventListener('click', () => {
      value = Math.max(1, value - 1);
      valueEl.textContent = value;
    });

    plus.addEventListener('click', () => {
      value += 1;
      valueEl.textContent = value;
    });
  });
}

function setupAddressSelector() {
  const addresses = document.querySelectorAll('.address-list .address');
  addresses.forEach((address) => {
    address.addEventListener('click', () => {
      addresses.forEach((item) => item.classList.remove('selected'));
      address.classList.add('selected');
    });
  });
}

function setupPaymentSelector() {
  const paymentOptions = document.querySelectorAll('.payment-option input[type="radio"]');
  paymentOptions.forEach((option) => {
    option.addEventListener('change', () => {
      document
        .querySelectorAll('.payment-option')
        .forEach((item) => item.classList.remove('selected'));
      const container = option.closest('.payment-option');
      if (container) {
        container.classList.add('selected');
      }
    });
  });
}

function setupFilterActions() {
  const applyButton = document.querySelector('.filter-actions .apply');
  const resetButton = document.querySelector('.filter-actions .reset');
  const filterPanel = document.querySelector('.filters');
  if (!filterPanel) return;

  applyButton?.addEventListener('click', () => {
    const toast = createToast('Filters applied successfully');
    document.body.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add('visible'));
    setTimeout(() => toast.classList.remove('visible'), 2000);
    setTimeout(() => toast.remove(), 2400);
  });

  resetButton?.addEventListener('click', () => {
    const inputs = filterPanel.querySelectorAll('input');
    inputs.forEach((input) => {
      if (input.type === 'checkbox') input.checked = false;
      if (input.type === 'range') input.value = input.defaultValue || input.min;
    });
  });
}

function createToast(message) {
  const toast = document.createElement('div');
  toast.textContent = message;
  toast.style.position = 'fixed';
  toast.style.bottom = '2rem';
  toast.style.right = '2rem';
  toast.style.padding = '0.75rem 1.5rem';
  toast.style.background = 'rgba(23, 35, 55, 0.9)';
  toast.style.color = '#fff';
  toast.style.borderRadius = '0.35rem';
  toast.style.boxShadow = '0 10px 24px rgba(0, 0, 0, 0.2)';
  toast.style.opacity = '0';
  toast.style.transform = 'translateY(20px)';
  toast.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
  toast.style.zIndex = '1000';
  toast.classList.add('toast');

  toast.addEventListener('transitionend', () => {
    if (!toast.classList.contains('visible')) {
      toast.remove();
    }
  });

  return toast;
}
