const header = document.querySelector('.navbar');

window.onscroll = function() {
    var top = window.scrollY;
    if(top >= 100)
    {
        header.classList.add('navbarDark');
    }
    else
    {
        header.classList.remove('navbarDark');
    }
}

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