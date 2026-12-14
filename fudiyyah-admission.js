'use strict';
document.getElementById('admission-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const status = document.querySelector('.status');
  if (!event.currentTarget.reportValidity()) return;
  status.textContent = 'The form passed browser validation. A secure server endpoint is required to submit an actual application.';
});
