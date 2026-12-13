const button = document.querySelector('#demo-button');
const status = document.querySelector('#demo-status');

if (button && status) {
  button.addEventListener('click', () => {
    status.textContent = 'Demo button works — no data was sent.';
    button.textContent = 'Demo complete';
  });
}
