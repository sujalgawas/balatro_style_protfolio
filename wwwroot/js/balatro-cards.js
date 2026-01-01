document.addEventListener('DOMContentLoaded', function () {
    const cards = document.querySelectorAll('.skill-card');

    cards.forEach((card, index) => {
        // Initial random float offset to break uniformity
        card.style.animationDelay = `${index * 0.2}s`;

        card.addEventListener('mousemove', function (e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Calculate rotation based on mouse position (3D Tilt)
            const rotateY = ((x / rect.width) - 0.5) * 30; // 30deg max tilt
            const rotateX = ((y / rect.height) - 0.5) * -30;

            this.style.transform = `scale(1.1) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
            this.style.zIndex = "100";
        });

        card.addEventListener('mouseenter', function () {
            this.classList.add('card-shake'); // Keep your shake effect
            setTimeout(() => this.classList.remove('card-shake'), 500);
        });

        card.addEventListener('mouseleave', function () {
            this.style.transform = 'scale(1) rotateX(0) rotateY(0) translateY(0)';
            this.style.zIndex = "1";
        });
    });

    // Balatro "Floating" Animation
    const floatStyle = document.createElement('style');
    floatStyle.textContent = `
        @keyframes balatro-float {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            25% { transform: translateY(-5px) rotate(1deg); }
            75% { transform: translateY(5px) rotate(-1deg); }
        }
        .skill-card {
            animation: balatro-float 4s ease-in-out infinite;
        }
        .skill-card:hover {
            animation-play-state: paused;
        }
    `;
    document.head.appendChild(floatStyle);
});