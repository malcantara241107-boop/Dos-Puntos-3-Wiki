document.addEventListener('DOMContentLoaded', () => {
    const lockedCards = document.querySelectorAll('.season-card.locked');

    lockedCards.forEach(card => {
        card.addEventListener('click', (e) => {
            e.preventDefault();
        });
    });
});