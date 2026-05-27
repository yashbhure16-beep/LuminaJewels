document.addEventListener("DOMContentLoaded", function () {

    const hiddenElements = document.querySelectorAll('.hidden');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, {
        threshold: 0.1
    });

    hiddenElements.forEach((el) => observer.observe(el));


    // ==========================================
    // UPDATED: Aggressive Seamless Video Loop Logic for Mobiles
    // ==========================================
    const heroVideo = document.querySelector('.back-video');

    if (heroVideo) {
        // Mobile browsers ke liye timeupdate reliable nahi hota, 
        // isliye hum setInterval use karenge jo har 50 milliseconds mein check karega.
        setInterval(function () {
            // Agar video ki length pata chal chuki hai aur wo end ke 0.25 seconds ke andar hai
            if (heroVideo.readyState > 0 && heroVideo.currentTime >= heroVideo.duration - 0.25) {
                heroVideo.currentTime = 0; // Wapas zero pe le aao
                heroVideo.play(); // Aur turant play karo
            }
        }, 50); // Har 50ms (ekdum fast) check karega, no blinking!
    }

    // ==========================================
    // Gallery Hover Effect Logic
    // ==========================================
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            const img = item.querySelector('img');
            if (img) {
                img.style.transform = 'scale(1.08)';
                img.style.transition = 'transform 0.8s ease';
            }
            const overlay = item.querySelector('.item-overlay');
            if (overlay) {
                overlay.style.opacity = '1';
                overlay.style.transform = 'translateY(0)';
                overlay.style.transition = 'all 0.5s ease';
            }
            const line = item.querySelector('.item-line');
            if (line) {
                line.style.width = '50px';
                line.style.transition = 'width 0.6s ease 0.2s';
            }
        });

        item.addEventListener('mouseleave', () => {
            const img = item.querySelector('img');
            if (img) {
                img.style.transform = 'scale(1)';
            }
            const overlay = item.querySelector('.item-overlay');
            if (overlay) {
                overlay.style.opacity = '0';
                overlay.style.transform = 'translateY(20px)';
            }
            const line = item.querySelector('.item-line');
            if (line) {
                line.style.width = '0';
            }
        });
    });

});