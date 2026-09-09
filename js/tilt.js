/**
 * 3D Card Tilt & Spotlight Effect Physics
 */

(function () {
  const cards = document.querySelectorAll('.tilt-card, .project-card, .stat-card, .skill-category-card, .timeline-card, .edu-card, .cert-card, .terminal-card');

  cards.forEach(card => {
    card.classList.add('spotlight-card');

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Set CSS variables for spotlight glow border
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      // 3D tilt calculation (if card has tilt-card or project-card or terminal-card)
      if (card.classList.contains('tilt-card') || card.classList.contains('project-card') || card.classList.contains('terminal-card')) {
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -6; // max tilt 6 deg
        const rotateY = ((x - centerX) / centerX) * 6;

        card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;
      }
    });

    card.addEventListener('mouseleave', () => {
      if (card.classList.contains('tilt-card') || card.classList.contains('project-card') || card.classList.contains('terminal-card')) {
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)';
      }
    });
  });
})();
