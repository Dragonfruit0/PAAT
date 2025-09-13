document.addEventListener('DOMContentLoaded', () => {
// Modern animations and interactivity for PAAT website
    // Smooth scroll for nav links
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // Parallax effect for banner
    const banner = document.querySelector('.banner');
    window.addEventListener('scroll', () => {
        if (window.scrollY < 400) {
            banner.style.backgroundPositionY = `${window.scrollY * 0.4}px`;
        }
    });

    // Section reveal on scroll
    const revealSections = document.querySelectorAll('.section');
    const revealOnScroll = () => {
        revealSections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top < window.innerHeight - 80) {
                section.style.opacity = 1;
                section.style.transform = 'translateY(0)';
            } else {
                section.style.opacity = 0;
                section.style.transform = 'translateY(60px)';
            }
        });
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    // Gallery lightbox
    const galleryItems = document.querySelectorAll('.gallery-item img, .gallery-item video');
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const overlay = document.createElement('div');
            overlay.style.position = 'fixed';
            overlay.style.top = 0;
            overlay.style.left = 0;
            overlay.style.width = '100vw';
            overlay.style.height = '100vh';
            overlay.style.background = 'rgba(24,28,36,0.95)';
            overlay.style.display = 'flex';
            overlay.style.alignItems = 'center';
            overlay.style.justifyContent = 'center';
            overlay.style.zIndex = 9999;
            overlay.style.cursor = 'pointer';
            let clone;
            if (item.tagName === 'IMG') {
                clone = document.createElement('img');
                clone.src = item.src;
                clone.style.maxWidth = '90vw';
                clone.style.maxHeight = '80vh';
                clone.style.borderRadius = '1.5rem';
                clone.style.boxShadow = '0 8px 32px #38bdf8cc';
            } else if (item.tagName === 'VIDEO') {
                clone = document.createElement('video');
                clone.src = item.querySelector('source') ? item.querySelector('source').src : item.src;
                clone.controls = true;
                clone.autoplay = true;
                clone.style.maxWidth = '90vw';
                clone.style.maxHeight = '80vh';
                clone.style.borderRadius = '1.5rem';
                clone.style.boxShadow = '0 8px 32px #f43f5ecc';
            }
            overlay.appendChild(clone);
            overlay.addEventListener('click', () => document.body.removeChild(overlay));
            document.body.appendChild(overlay);
        });
    });
});
