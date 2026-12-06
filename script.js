document.addEventListener('DOMContentLoaded', () => {
  // Set current footer year automatically
  document.getElementById('year').textContent = new Date().getFullYear();

  // Category filtering
  const filterButtons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      cards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !matches);
      });
    });
  });

  // Project preview modal
  const modal = document.getElementById('projectModal');
  const closeModalBtn = document.getElementById('closeModal');
  const modalImage = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  const modalCategory = document.getElementById('modalCategory');
  const modalDesc = document.getElementById('modalDesc');
  const modalClient = document.getElementById('modalClient');
  const modalYear = document.getElementById('modalYear');
  const modalTools = document.getElementById('modalTools');

  cards.forEach((card) => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      modalImage.src = img.src;
      modalImage.alt = img.alt;
      modalTitle.textContent = card.dataset.title;
      modalCategory.textContent = card.querySelector('.card-tag').textContent;
      modalDesc.textContent = card.dataset.desc;
      modalClient.textContent = card.dataset.client;
      modalYear.textContent = card.dataset.year;
      modalTools.textContent = card.dataset.tools;

      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    });
  });

  function closeModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  closeModalBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
  });
});