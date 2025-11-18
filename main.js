document.addEventListener('DOMContentLoaded', function () {
    const track = document.querySelector('.carousel-track');
    const slides = Array.from(document.querySelectorAll('.news-card'));
    const prevBtn = document.querySelector('.carousel-btn.prev');
    const nextBtn = document.querySelector('.carousel-btn.next');
    const indicators = Array.from(document.querySelectorAll('.indicator'));

    if (!track || slides.length === 0) return;

    let index = 0;
    let autoplayTimer = null;
    const AUTOPLAY_DELAY = 5000;

    // calcula ancho sin sumar gaps (gap es 0 en CSS)
    const slideWidth = () => slides[0].getBoundingClientRect().width;

    const updatePosition = () => {
        const w = slideWidth();
        track.style.transform = `translateX(-${index * w}px)`;
    };

    const goTo = (i) => {
        index = (i + slides.length) % slides.length;
        updatePosition();
        indicators.forEach(btn => btn.classList.remove('active'));
        if (indicators[index]) indicators[index].classList.add('active');
    };

    const next = () => goTo(index + 1);
    const prev = () => goTo(index - 1);

    // botones
    nextBtn && nextBtn.addEventListener('click', () => { next(); resetAutoplay(); });
    prevBtn && prevBtn.addEventListener('click', () => { prev(); resetAutoplay(); });

    // indicadores
    indicators.forEach((btn, i) => {
        btn.addEventListener('click', () => { goTo(i); resetAutoplay(); });
    });

    // autoplay
    const startAutoplay = () => {
        stopAutoplay();
        autoplayTimer = setInterval(next, AUTOPLAY_DELAY);
    };
    const stopAutoplay = () => {
        if (autoplayTimer) { clearInterval(autoplayTimer); autoplayTimer = null; }
    };
    const resetAutoplay = () => { stopAutoplay(); startAutoplay(); };

    // pausa al hover / touch
    track.addEventListener('mouseenter', stopAutoplay);
    track.addEventListener('mouseleave', startAutoplay);
    track.addEventListener('touchstart', stopAutoplay, {passive:true});
    track.addEventListener('touchend', startAutoplay, {passive:true});

    // impedir scroll horizontal por touchpad/trackpad en el area del carrusel
    track.style.touchAction = 'pan-y';

    window.addEventListener('resize', () => {
        // forzamos recálculo y reposicionamos sin animación brusca
        track.style.transition = 'none';
        updatePosition();
        // forzar reflow y restaurar transición
        void track.offsetWidth;
        track.style.transition = 'transform 450ms cubic-bezier(.22,.9,.17,1)';
    });

    // inicio
    goTo(0);
    startAutoplay();
});

// ===== DROPDOWN MÓVIL CORREGIDO =====
document.querySelectorAll(".dropdown > a").forEach(link => {
    link.addEventListener("click", (e) => {
        if (window.innerWidth <= 900) {
            e.preventDefault();
            const parent = link.parentElement;

            // cerrar otros
            document.querySelectorAll(".dropdown.open").forEach(d => {
                if (d !== parent) d.classList.remove("open");
            });

            parent.classList.toggle("open");
        }
    });
});

// ===== HAMBURGUESA =====
const hamburger = document.getElementById("hamburger-btn");
const nav = document.querySelector(".navbar");

hamburger.addEventListener("click", () => {
    nav.classList.toggle("open");
});