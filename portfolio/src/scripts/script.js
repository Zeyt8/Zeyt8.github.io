const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
});
const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach(element => observer.observe(element));

function removeShowFromProjectCards() {
    const projectCards = document.querySelectorAll('.projectCard');
    projectCards.forEach(element => element.classList.remove('show'));
}