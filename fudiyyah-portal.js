'use strict';

document.querySelectorAll('[data-auth-tab]').forEach((button) => {
  button.addEventListener('click', () => {
    const target = document.getElementById(button.dataset.authTab);
    if (!target) {
      throw new Error(`Authentication tab not found: ${button.dataset.authTab}`);
    }

    target.checked = true;
  });
});
