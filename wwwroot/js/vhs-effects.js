// VHS Effects JavaScript
// Implements retro VHS/CRT screen effects

(function () {
    'use strict';

    // Initialize effects on page load
    document.addEventListener('DOMContentLoaded', function () {
        initVHSEffects();
        initCRTScanlines();
        initGlitchEffect();
        initRGBShift();
        initNoiseEffect();
        initAudioControls();
    });

    // Main VHS Effects Initialization
    function initVHSEffects() {
        console.log('🎮 VHS Effects Loaded');

        // Add VHS overlay to body
        const overlay = document.createElement('div');
        overlay.className = 'vhs-overlay';
        document.body.appendChild(overlay);
    }

    // CRT Scanline Effect
    function initCRTScanlines() {
        const scanline = document.createElement('div');
        scanline.className = 'scanline-effect';
        document.body.appendChild(scanline);

        // Animate scanline moving from top to bottom
        setInterval(() => {
            scanline.style.animation = 'none';
            setTimeout(() => {
                scanline.style.animation = 'scanline-move 10s linear';
            }, 10);
        }, 10000);
    }

    // Random Glitch Effect
    function initGlitchEffect() {
        // ONLY apply glitch to the main page title, not card content
        const glitchElements = document.querySelectorAll('.vhs-text-glitch');

        setInterval(() => {
            const randomElement = glitchElements[Math.floor(Math.random() * glitchElements.length)];
            if (randomElement) {
                triggerGlitch(randomElement);
            }
        }, Math.random() * 8000 + 5000); // Increase interval so it happens less often
    }

    function triggerGlitch(element) {
        const originalText = element.textContent;
        const glitchChars = ['█', '▓', '▒', '░', '▄', '▀', '■', '□'];

        // Store original transform
        const originalTransform = element.style.transform || '';

        // Glitch animation sequence
        const glitchSequence = [
            {
                duration: 50, effect: () => {
                    element.style.transform = 'translate(' + (Math.random() * 10 - 5) + 'px, ' + (Math.random() * 10 - 5) + 'px)';
                    element.style.opacity = '0.8';
                }
            },
            {
                duration: 100, effect: () => {
                    // Scramble text briefly
                    if (element.tagName !== 'BUTTON') {
                        const scrambled = originalText.split('').map(char =>
                            Math.random() > 0.7 ? glitchChars[Math.floor(Math.random() * glitchChars.length)] : char
                        ).join('');
                        element.textContent = scrambled;
                    }
                    element.style.filter = 'hue-rotate(' + (Math.random() * 360) + 'deg)';
                }
            },
            {
                duration: 50, effect: () => {
                    element.textContent = originalText;
                    element.style.transform = originalTransform;
                    element.style.opacity = '1';
                    element.style.filter = 'none';
                }
            }
        ];

        // Execute glitch sequence
        let delay = 0;
        glitchSequence.forEach(step => {
            setTimeout(step.effect, delay);
            delay += step.duration;
        });
    }

    // RGB Chromatic Aberration Shift
    function initRGBShift() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes rgb-shift {
                0% {
                    text-shadow: 
                        2px 0 var(--vhs-red),
                        -2px 0 var(--vhs-cyan),
                        0 0 20px var(--vhs-pink);
                }
                25% {
                    text-shadow: 
                        -2px 0 var(--vhs-red),
                        2px 0 var(--vhs-cyan),
                        0 0 25px var(--vhs-pink);
                }
                50% {
                    text-shadow: 
                        3px 1px var(--vhs-red),
                        -3px -1px var(--vhs-cyan),
                        0 0 30px var(--vhs-pink);
                }
                75% {
                    text-shadow: 
                        -1px 2px var(--vhs-red),
                        1px -2px var(--vhs-cyan),
                        0 0 25px var(--vhs-pink);
                }
                100% {
                    text-shadow: 
                        2px 0 var(--vhs-red),
                        -2px 0 var(--vhs-cyan),
                        0 0 20px var(--vhs-pink);
                }
            }

            .scanline-effect {
                position: fixed;
                width: 100%;
                height: 100px;
                background: linear-gradient(
                    0deg,
                    rgba(0, 0, 0, 0) 0%,
                    rgba(255, 255, 255, 0.3) 50%,
                    rgba(0, 0, 0, 0) 100%
                );
                pointer-events: none;
                z-index: 9999;
                top: -100px;
                opacity: 0.5;
                animation: scanline-move 10s linear infinite;
            }

            @keyframes scanline-move {
                0% {
                    top: -100px;
                }
                100% {
                    top: 100%;
                }
            }

            .vhs-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                pointer-events: none;
                z-index: 9998;
                background: 
                    repeating-linear-gradient(
                        0deg,
                        rgba(0, 0, 0, 0.15),
                        rgba(0, 0, 0, 0.15) 1px,
                        transparent 1px,
                        transparent 2px
                    );
                animation: vhs-distortion 0.3s infinite;
            }

            @keyframes vhs-distortion {
                0%, 100% { 
                    transform: translate(0, 0) scale(1); 
                }
                33% { 
                    transform: translate(2px, 1px) scale(1.001); 
                }
                66% { 
                    transform: translate(-1px, -2px) scale(0.999); 
                }
            }

            /* Screen flicker effect */
            @keyframes screen-flicker {
                0%, 100% { opacity: 1; }
                50% { opacity: 0.95; }
            }

            body::after {
                content: '';
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.02);
                pointer-events: none;
                z-index: 9997;
                animation: screen-flicker 0.15s infinite;
            }
        `;
        document.head.appendChild(style);
    }

    // Wrap your existing logic in this function name
    function initBalatroEffects() {
        const cards = document.querySelectorAll('.skill-card');
        cards.forEach((card) => {
            // ... (Your existing mousemove and mouseleave logic here) ...
            card.addEventListener('mousemove', function (e) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const rotateY = ((x / rect.width) - 0.5) * 30;
                const rotateX = ((y / rect.height) - 0.5) * -30;
                this.style.transform = `scale(1.1) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
                this.style.zIndex = "100";
            });
            // ...
        });
    }

    // Call it on load for static cards
    document.addEventListener('DOMContentLoaded', initBalatroEffects);

    // Static Noise Effect
    function initNoiseEffect() {
        // Create canvas for noise
        const canvas = document.createElement('canvas');
        canvas.className = 'noise-canvas';
        canvas.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 9996;
            opacity: 0.05;
            mix-blend-mode: overlay;
        `;
        document.body.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        // Generate static noise
        function generateNoise() {
            const imageData = ctx.createImageData(canvas.width, canvas.height);
            const data = imageData.data;

            for (let i = 0; i < data.length; i += 4) {
                const noise = Math.random() * 255;
                data[i] = noise;     // R
                data[i + 1] = noise; // G
                data[i + 2] = noise; // B
                data[i + 3] = 255;   // A
            }

            ctx.putImageData(imageData, 0, 0);
        }

        // Update noise every frame
        function animateNoise() {
            generateNoise();
            requestAnimationFrame(animateNoise);
        }

        animateNoise();

        // Resize canvas on window resize
        window.addEventListener('resize', () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        });
    }

    // Audio Controls
    function initAudioControls() {
        const audio = document.getElementById('bgMusic');

        if (audio) {
            // Add audio control button
            const audioButton = document.createElement('button');
            audioButton.innerHTML = '🔊';
            audioButton.className = 'audio-control';
            audioButton.style.cssText = `
                position: fixed;
                bottom: 20px;
                right: 20px;
                z-index: 10000;
                background: var(--vhs-pink);
                border: 2px solid var(--vhs-cyan);
                color: var(--vhs-cyan);
                font-size: 24px;
                width: 50px;
                height: 50px;
                border-radius: 50%;
                cursor: pointer;
                box-shadow: 0 0 20px var(--vhs-pink);
                transition: all 0.3s;
            `;

            let isPlaying = true;

            audioButton.addEventListener('click', function () {
                if (isPlaying) {
                    audio.pause();
                    audioButton.innerHTML = '🔇';
                    isPlaying = false;
                } else {
                    audio.play();
                    audioButton.innerHTML = '🔊';
                    isPlaying = true;
                }
            });

            audioButton.addEventListener('mouseenter', function () {
                this.style.transform = 'scale(1.2)';
                this.style.boxShadow = '0 0 40px var(--vhs-pink)';
            });

            audioButton.addEventListener('mouseleave', function () {
                this.style.transform = 'scale(1)';
                this.style.boxShadow = '0 0 20px var(--vhs-pink)';
            });

            document.body.appendChild(audioButton);

            // Auto-play handling
            audio.volume = 0.3; // Set volume to 30%

            // Try to autoplay
            const playPromise = audio.play();
            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    console.log('Autoplay prevented. User interaction required.');
                    audioButton.innerHTML = '🔇';
                    isPlaying = false;
                });
            }
        }
    }

    // Random VHS tracking lines
    function createTrackingLines() {
        setInterval(() => {
            if (Math.random() > 0.95) { // 5% chance every interval
                const line = document.createElement('div');
                line.style.cssText = `
                    position: fixed;
                    left: 0;
                    width: 100%;
                    height: ${Math.random() * 3 + 1}px;
                    background: rgba(255, 255, 255, ${Math.random() * 0.5});
                    top: ${Math.random() * 100}%;
                    pointer-events: none;
                    z-index: 9999;
                `;
                document.body.appendChild(line);

                setTimeout(() => {
                    line.remove();
                }, 100 + Math.random() * 200);
            }
        }, 200);
    }

    createTrackingLines();

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Console Easter Egg
    console.log('%c🎮 SUJAL PORTFOLIO LOADED', 'color: #ff00ff; font-size: 20px; font-weight: bold; text-shadow: 2px 2px #00ffff;');
    console.log('%cVHS MODE: ACTIVE', 'color: #00ffff; font-size: 14px;');
    console.log('%cType "konami()" for a surprise!', 'color: #ffff00; font-size: 12px;');

    // Konami Code Easter Egg
    let konamiCode = [];
    const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA

    window.konami = function () {
        document.body.style.animation = 'rainbow 2s infinite';
        alert('🎮 KONAMI CODE ACTIVATED! 🎮');
    };

    document.addEventListener('keydown', function (e) {
        konamiCode.push(e.keyCode);
        konamiCode = konamiCode.slice(-10);

        if (konamiCode.join(',') === konamiSequence.join(',')) {
            window.konami();
        }
    });

})();
