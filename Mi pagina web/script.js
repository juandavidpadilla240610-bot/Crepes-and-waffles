// Menú hamburguesa
document.getElementById("hamburguesa").addEventListener("click", () => {
    document.getElementById("menu").classList.toggle("activo");
});

// Animación al hacer scroll
const animados = document.querySelectorAll(".animado");
function mostrarAnimados() {
    animados.forEach(el => {
        const pos = el.getBoundingClientRect().top;
        if (pos < window.innerHeight - 100) {
            el.classList.add("mostrar");
        }
    });
}
window.addEventListener("scroll", mostrarAnimados);

// Carrusel automático
let slideIndex = 0;
const slides = document.querySelectorAll(".carrusel-slide");

function mostrarCarrusel() {
    slides.forEach(s => s.style.display = "none");
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1 }
    slides[slideIndex - 1].style.display = "block";
    setTimeout(mostrarCarrusel, 3000); // Cambia cada 3s
}

mostrarCarrusel();
