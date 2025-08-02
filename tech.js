// Contact Modal Logic
const contactBtn = document.getElementById('contactBtn');
const modal = document.getElementById('contactModal');
const closeModal = document.getElementById('closeModal');

contactBtn.onclick = () => {
  modal.style.display = 'flex';
};

closeModal.onclick = () => {
  modal.style.display = 'none';
};

window.onclick = (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
};

