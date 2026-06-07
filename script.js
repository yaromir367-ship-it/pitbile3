document.addEventListener('DOMContentLoaded',()=>{
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if(toggle && nav){
    toggle.addEventListener('click',()=>{
      nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
    })
  }

  const form = document.querySelector('.contact-form');
  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      alert('Спасибо! Ваше сообщение отправлено (демо).');
    })
  }

  const cards = document.querySelectorAll('.card');
  const modal = document.getElementById('cardModal');
  const overlay = document.getElementById('modalOverlay');
  const closeBtn = document.getElementById('modalClose');
  const modalTitle = document.getElementById('modalTitle');
  const modalImage = document.getElementById('modalImage');
  const modalDescription = document.getElementById('modalDescription');
  const modalDetails = document.getElementById('modalDetails');

  function openModal(card){
    if(!card) return;
    modalTitle.textContent = card.dataset.title || 'Карточка';
    modalImage.src = card.dataset.image || 'https://via.placeholder.com/800x450.png?text=Pit+Bike';
    modalImage.alt = card.dataset.title || 'Pit Bike';
    modalDescription.textContent = card.dataset.description || 'Детальное описание недоступно.';
    modalDetails.textContent = card.dataset.details || 'Характеристики отсутствуют.';
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeModal(){
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  cards.forEach(card=>{
    card.addEventListener('click',()=> openModal(card));
  });

  if(closeBtn){
    closeBtn.addEventListener('click', closeModal);
  }

  if(overlay){
    overlay.addEventListener('click', closeModal);
  }

  document.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape' && modal.classList.contains('open')){
      closeModal();
    }
  });
});
