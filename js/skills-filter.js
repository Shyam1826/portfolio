/**
 * Interactive Skills Matrix & Dynamic Search Filter
 */

document.addEventListener('DOMContentLoaded', () => {
  const tabs = document.querySelectorAll('.skill-tab');
  const searchInput = document.getElementById('skill-search-input');
  const categoryCards = document.querySelectorAll('.skill-category-card');
  const skillPills = document.querySelectorAll('.skill-item-pill');

  let currentCategory = 'all';
  let searchTerm = '';

  function filterSkills() {
    categoryCards.forEach(card => {
      const category = card.getAttribute('data-category');
      const pills = card.querySelectorAll('.skill-item-pill');
      let matchingPillsInCard = 0;

      const matchesCategory = (currentCategory === 'all' || currentCategory === category);

      pills.forEach(pill => {
        const text = pill.textContent.toLowerCase();
        const matchesSearch = text.includes(searchTerm.toLowerCase());

        if (matchesSearch && matchesCategory) {
          pill.style.display = 'inline-flex';
          matchingPillsInCard++;
          if (searchTerm.length > 0) {
            pill.classList.add('highlight');
          } else {
            pill.classList.remove('highlight');
          }
        } else if (!matchesCategory) {
          pill.style.display = 'none';
        } else {
          pill.style.display = 'none';
          pill.classList.remove('highlight');
        }
      });

      // Show/hide category card based on whether category matches and has matching skills
      if (matchesCategory && matchingPillsInCard > 0) {
        card.style.display = 'block';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      } else {
        card.style.display = 'none';
      }
    });
  }

  // Category Tab Click
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentCategory = tab.getAttribute('data-filter');
      filterSkills();
    });
  });

  // Search Input Trigger
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchTerm = e.target.value.trim();
      filterSkills();
    });
  }
});
