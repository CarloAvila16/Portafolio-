// Efecto de iluminación con el cursor
let lastMouseX = 0;
let lastMouseY = 0;

function updateLightPosition() {
    document.documentElement.style.setProperty('--mouse-x', lastMouseX + 'px');
    document.documentElement.style.setProperty('--mouse-y', (lastMouseY + window.scrollY) + 'px');
}

document.addEventListener('mousemove', e => {
    lastMouseX = e.clientX;
    lastMouseY = e.clientY;
    updateLightPosition();
});

document.addEventListener('scroll', () => {
    updateLightPosition();
});


// Toggle de menú móvil
const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');
mobileMenuButton.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Animación de revelado al hacer scroll
const scrollElements = document.querySelectorAll('.scroll-reveal');
const elementInView = (el) => {
    const elementTop = el.getBoundingClientRect().top;
    return (
        elementTop <= (window.innerHeight || document.documentElement.clientHeight) - 100
    );
};
const displayScrollElement = (element) => {
    element.classList.add('visible');
};
const handleScrollAnimation = () => {
    scrollElements.forEach((el) => {
        if (elementInView(el)) {
            displayScrollElement(el);
        }
    });
};
window.addEventListener('scroll', handleScrollAnimation);
handleScrollAnimation();

// La animación de escritura ha sido eliminada ya que el elemento al que apuntaba no existe.