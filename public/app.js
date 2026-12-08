const searchInput = document.querySelector('#message-search');
const messageCards = [...document.querySelectorAll('[data-message-card]')];
const emptyState = document.querySelector('#empty-state');

if (searchInput) {
  const filterMessages = () => {
    const query = searchInput.value.trim().toLocaleLowerCase();
    let visibleCount = 0;

    messageCards.forEach((card) => {
      const content = [...card.querySelectorAll('[data-message-content]')]
        .map((element) => element.textContent)
        .join(' ')
        .toLocaleLowerCase();
      const matches = content.includes(query);
      card.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    if (emptyState) emptyState.hidden = visibleCount > 0;
  };

  searchInput.addEventListener('input', filterMessages);

  document.addEventListener('keydown', (event) => {
    if (event.key === '/' && !['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) {
      event.preventDefault();
      searchInput.focus();
    }
  });
}

const messageInput = document.querySelector('#text');
const characterCount = document.querySelector('#character-count');

if (messageInput && characterCount) {
  const updateCharacterCount = () => {
    const count = messageInput.value.length;
    characterCount.textContent = `${count} / 280`;
    characterCount.classList.toggle('near-limit', count >= 250);
  };

  messageInput.addEventListener('input', updateCharacterCount);
  updateCharacterCount();
}
