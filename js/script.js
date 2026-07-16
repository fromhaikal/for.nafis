/* ============================================
   CONFIGURATION & SETUP
   ============================================ */

// Media paths and captions configuration
const MEDIA_CONFIG = {
    // Section 2: Happy Moments (Cheerful photos)
    happyMoments: [
        {
            path: 'assets/images/happy-moment-01.jpeg',
            caption: 'Momen terbaik adalah saat kita bersama. Tawa yang tulus, kebahagiaan yang mengular.'
        },
        {
            path: 'assets/images/happy-moment-02.jpeg',
            caption: 'Energi positifmu menular ke semua orang di sekitar. Terus bersinar seperti ini!'
        },
        {
            path: 'assets/images/happy-moment-03.jpeg',
            caption: 'Kebahagiaan sejati ada di detail-detail sederhana. Dan kamu selalu tau caranya.'
        },
        {
            path: 'assets/images/happy-moment-04.jpeg',
            caption: 'Ceria, penuh tawa, selalu siap membuat orang lain tersenyum. Itulah dirimu.'
        },
        {
            path: 'assets/images/happy-moment-05.jpeg',
            caption: 'Momen seperti ini yang membuat hidup terasa berwarna dan bermakna.'
        },
        {
            path: 'assets/images/happy-moment-06.jpeg',
            caption: 'Kebersamaan adalah arti sebenarnya dari kebahagiaan. Terima kasih sudah ada.'
        }
    ],
    
    // Section 4: Memories with friends (More intimate photos)
    memories: [
        {
            path: 'assets/images/memory-01.jpeg',
            caption: 'Kenangan yang tak terlupakan, bersama orang-orang terkasih.'
        },
        {
            path: 'assets/images/memory-02.jpeg',
            caption: 'Setiap momen bersama kalian adalah hadiah berharga bagi aku.'
        },
        {
            path: 'assets/images/memory-03.jpeg',
            caption: 'Tawa dan cerita yang akan aku simpan selamanya di hati.'
        },
        {
            path: 'assets/images/memory-04.jpeg',
            caption: 'Dengan teman-teman seperti kalian, hidup terasa lebih bermakna.'
        },
        {
            path: 'assets/images/memory-05.jpeg',
            caption: 'Hari-hari bersama kalian adalah hari-hari terbaik.'
        },
        {
            path: 'assets/images/memory-06.jpeg',
            caption: 'Persahabatan seperti ini adalah anugerah paling berharga.'
        },
        {
            path: 'assets/images/memory-07.jpeg',
            caption: 'Bersyukur setiap hari bisa memiliki sahabat seperti kalian semua.'
        },
        {
            path: 'assets/images/memory-08.jpeg',
            caption: 'Momen-momen indah ini adalah bukti cinta dan persahabatan yang sejati.'
        },
        {
            path: 'assets/images/memory-09.jpeg',
            caption: 'Kebersamaan adalah yang paling aku hargai dari semuanya.'
        },
        {
            path: 'assets/images/memory-10.jpeg',
            caption: 'Kalian adalah alasan aku tersenyum setiap hari.'
        },
        {
            path: 'assets/images/memory-11.jpeg',
            caption: 'Terima kasih sudah menjadi bagian dari cerita hidupku.'
        },
        {
            path: 'assets/images/memory-12.jpeg',
            caption: 'Kenangan indah bersama orang-orang terkasih adalah harta sejati.'
        },
        {
            path: 'assets/images/memory-13.jpeg',
            caption: 'Persahabatan kalian membuat hidupku lebih berwarna dan bermakna.'
        }
    ]
};

/* ============================================
   DOM ELEMENTS REFERENCES
   ============================================ */

const giftOpeningScreen = document.getElementById('giftOpeningScreen');
const giftBox = document.getElementById('giftBox');
const mainContent = document.getElementById('mainContent');
const bgMusic = document.getElementById('bgMusic');
const musicControl = document.getElementById('musicControl');
const hugButton = document.getElementById('hugButton');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');
const happyGallery = document.getElementById('happyGallery');
const memoriesCarousel = document.getElementById('memoriesCarousel');
const particleContainer = document.getElementById('particleContainer');

let isMusicPlaying = false;

/* ============================================
   GIFT BOX OPENING ANIMATION
   ============================================ */

function openGift() {
    // Hide gift opening screen
    giftOpeningScreen.style.animation = 'fadeOut 0.6s ease-out forwards';
    
    // Create particle burst effect
    createParticleBurst(giftBox);
    
    // Trigger gift box opening animation
    giftBox.style.animation = 'giftUnwrap 0.8s ease-out forwards';
    
    // Play music after a slight delay
    setTimeout(() => {
        bgMusic.play().catch(err => {
            console.log('Audio playback prevented:', err);
        });
        isMusicPlaying = true;
        updateMusicButton();
    }, 300);
    
    // Show main content
    setTimeout(() => {
        giftOpeningScreen.style.display = 'none';
        mainContent.style.display = 'block';
        
        // Trigger scroll animations
        triggerScrollAnimations();
    }, 800);
}

// Gift unwrap animation keyframe (added dynamically)
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
    
    @keyframes giftUnwrap {
        0% {
            transform: scale(1) rotateZ(0deg);
            opacity: 1;
        }
        50% {
            transform: scale(1.2) rotateZ(-10deg);
        }
        100% {
            transform: scale(0.3) rotateZ(20deg);
            opacity: 0;
        }
    }
    
    @keyframes giftSparkle {
        0%, 100% {
            filter: brightness(1) drop-shadow(0 0 5px rgba(217, 30, 99, 0.5));
        }
        50% {
            filter: brightness(1.3) drop-shadow(0 0 20px rgba(217, 30, 99, 1));
        }
    }
`;
document.head.appendChild(style);

// Add sparkle animation to gift box
giftBox.style.animation = 'giftSparkle 2s ease-in-out infinite';

/* ============================================
   PARTICLE BURST EFFECT
   ============================================ */

function createParticleBurst(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const particleCount = 80;
    const colors = ['#d91e63', '#f8b7d3', '#e0346c', '#f5d5e3', '#b81651', '#a01446', '#ff69b4'];
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        const angle = (i / particleCount) * Math.PI * 2;
        const velocity = 5 + Math.random() * 5;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        const size = 4 + Math.random() * 8;
        const color = colors[Math.floor(Math.random() * colors.length)];
        
        particle.style.left = centerX + 'px';
        particle.style.top = centerY + 'px';
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.background = color;
        particle.style.borderRadius = '50%';
        particle.style.boxShadow = `0 0 10px ${color}`;
        
        particleContainer.appendChild(particle);
        
        // Animate particle
        let x = centerX;
        let y = centerY;
        let velocityY = vy;
        let life = 1;
        
        const animate = () => {
            x += vx;
            y += velocityY;
            velocityY += 0.1; // gravity
            life -= 0.02;
            
            particle.style.transform = `translate(${x - centerX}px, ${y - centerY}px)`;
            particle.style.opacity = life;
            
            if (life > 0) {
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        };
        
        animate();
    }
}

/* ============================================
   GALLERY CREATION
   ============================================ */

function createGallery() {
    // Create happy moments gallery
    MEDIA_CONFIG.happyMoments.forEach((item, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.innerHTML = `
            <img src="${item.path}" alt="Happy moment ${index + 1}" loading="lazy">
            <div class="gallery-caption">${item.caption}</div>
        `;
        galleryItem.addEventListener('click', () => {
            openLightbox(item.path, item.caption);
        });
        happyGallery.appendChild(galleryItem);
    });
    
    // Create memories carousel
    MEDIA_CONFIG.memories.forEach((item, index) => {
        const memoryCard = document.createElement('div');
        memoryCard.className = 'memory-card';
        memoryCard.innerHTML = `<img src="${item.path}" alt="Memory ${index + 1}" loading="lazy">`;
        memoryCard.addEventListener('click', () => {
            openLightbox(item.path, item.caption);
        });
        memoriesCarousel.appendChild(memoryCard);
    });
}

/* ============================================
   LIGHTBOX FUNCTIONALITY
   ============================================ */

function openLightbox(imagePath, caption) {
    lightboxImage.src = imagePath;
    lightboxCaption.textContent = caption;
    lightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) {
        closeLightbox();
    }
});

// Close lightbox on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
        closeLightbox();
    }
});

/* ============================================
   MUSIC CONTROL
   ============================================ */

function updateMusicButton() {
    if (isMusicPlaying) {
        musicControl.classList.remove('muted');
        musicControl.title = 'Matikan musik';
    } else {
        musicControl.classList.add('muted');
        musicControl.title = 'Nyalakan musik';
    }
}

musicControl.addEventListener('click', () => {
    if (isMusicPlaying) {
        bgMusic.pause();
        isMusicPlaying = false;
    } else {
        bgMusic.play().catch(err => {
            console.log('Audio playback prevented:', err);
        });
        isMusicPlaying = true;
    }
    updateMusicButton();
});

// Try to autoplay with muted audio first (browser policy)
bgMusic.volume = 0.5;

/* ============================================
   HUG BUTTON - CONFETTI EFFECT
   ============================================ */

function createConfetti() {
    const confettiPieces = 200;
    const colors = ['#d91e63', '#f8b7d3', '#e0346c', '#f5d5e3', '#b81651', '#a01446', '#ff1493', '#ff69b4'];
    
    for (let i = 0; i < confettiPieces; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'particle';
        
        const startX = Math.random() * window.innerWidth;
        const startY = window.innerHeight + 10;
        const angle = Math.random() * Math.PI * 2;
        const velocity = 3 + Math.random() * 6;
        const vx = Math.cos(angle) * velocity;
        const vy = -Math.abs(Math.sin(angle) * velocity) - 5; // Shoot upward
        const size = 4 + Math.random() * 10;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const rotation = Math.random() * 360;
        
        confetti.style.left = startX + 'px';
        confetti.style.top = startY + 'px';
        confetti.style.width = size + 'px';
        confetti.style.height = size + 'px';
        confetti.style.background = color;
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.opacity = '1';
        
        document.body.appendChild(confetti);
        
        let x = startX;
        let y = startY;
        let vxCurrent = vx;
        let vyCurrent = vy;
        let rotCurrent = rotation;
        let life = 1;
        
        const animate = () => {
            x += vxCurrent;
            y += vyCurrent;
            vyCurrent += 0.1; // gravity
            vxCurrent *= 0.99; // air resistance
            rotCurrent += 5;
            life -= 0.008;
            
            confetti.style.transform = `translate(${x}px, ${y}px) rotate(${rotCurrent}deg)`;
            confetti.style.opacity = life;
            
            if (life > 0 && y < window.innerHeight + 100) {
                requestAnimationFrame(animate);
            } else {
                confetti.remove();
            }
        };
        
        animate();
    }
}

hugButton.addEventListener('click', () => {
    createConfetti();
    
    // Add heart floating animation
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.style.position = 'fixed';
            heart.style.fontSize = '2rem';
            heart.style.pointerEvents = 'none';
            heart.innerHTML = '💝';
            heart.style.left = Math.random() * window.innerWidth + 'px';
            heart.style.top = window.innerHeight - 50 + 'px';
            document.body.appendChild(heart);
            
            let x = parseFloat(heart.style.left);
            let y = parseFloat(heart.style.top);
            let opacity = 1;
            
            const animateHeart = () => {
                y -= 5;
                opacity -= 0.02;
                heart.style.transform = `translateY(${window.innerHeight - 50 - y}px)`;
                heart.style.opacity = opacity;
                
                if (opacity > 0) {
                    requestAnimationFrame(animateHeart);
                } else {
                    heart.remove();
                }
            };
            
            animateHeart();
        }, i * 30);
    }
});

/* ============================================
   SCROLL TRIGGER ANIMATIONS
   ============================================ */

function triggerScrollAnimations() {
    // Use Intersection Observer API untuk smooth scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                
                // Animate gallery items on scroll
                const galleryItems = entry.target.querySelectorAll('.gallery-item, .memory-card');
                galleryItems.forEach((item, index) => {
                    item.style.animation = `galleryItemAppear 0.6s ease-out ${index * 0.1}s backwards`;
                    item.style.opacity = '0';
                    item.style.animation = `galleryItemAppear 0.6s ease-out ${index * 0.1}s forwards`;
                });
            }
        });
    }, observerOptions);
    
    // Observe all sections
    document.querySelectorAll('.section').forEach(section => {
        observer.observe(section);
    });
}

/* ============================================
   LAZY LOADING IMAGES
   ============================================ */

function setupLazyLoading() {
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[loading="lazy"]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

/* ============================================
   MOBILE TOUCH HANDLING
   ============================================ */

function setupTouchHandlers() {
    giftBox.addEventListener('touchstart', () => {
        giftBox.style.transform = 'scale(0.95)';
    });
    
    giftBox.addEventListener('touchend', () => {
        giftBox.style.transform = 'scale(1)';
        openGift();
    });
}

/* ============================================
   EVENT LISTENERS
   ============================================ */

// Gift box click to open
giftBox.addEventListener('click', openGift);

// Music ended - restart if needed
bgMusic.addEventListener('ended', () => {
    bgMusic.currentTime = 0;
    bgMusic.play().catch(err => {
        console.log('Audio playback prevented:', err);
    });
});

/* ============================================
   INITIALIZATION
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    // Create gallery items
    createGallery();
    
    // Setup touch handlers for mobile
    setupTouchHandlers();
    
    // Setup lazy loading for images
    setupLazyLoading();
    
    // Initial music button state
    updateMusicButton();
    generateBloomingFlowers();
    
    console.log('Birthday Website Initialized! 🎉');
});

/* ============================================
   BLOOMING FLOWERS ANIMATION
   ============================================ */

function generateBloomingFlowers() {
    const container = document.getElementById('flowersContainer');
    if (!container) return;
    
    const flowerEmojis = ['🌸', '🌺', '🌼', '🌻', '💜', '💙'];
    const colors = ['purple', 'blue', 'purple', 'blue'];
    
    // Create 12 blooming flowers
    for (let i = 0; i < 12; i++) {
        const flower = document.createElement('div');
        flower.className = `flower ${colors[i % colors.length]}`;
        flower.innerHTML = flowerEmojis[Math.floor(Math.random() * flowerEmojis.length)];
        
        // Random positioning
        const randomX = Math.random() * 100;
        const randomY = Math.random() * 60 + 10;
        const randomDelay = Math.random() * 3;
        const randomDuration = 4 + Math.random() * 2;
        
        flower.style.left = randomX + '%';
        flower.style.top = randomY + '%';
        flower.style.animationDelay = randomDelay + 's';
        flower.style.animationDuration = randomDuration + 's, 6s';
        flower.style.filter = `drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1))`;
        
        container.appendChild(flower);
    }
}

/* ============================================
   PERFORMANCE OPTIMIZATION
   ============================================ */

// Preload hero image
window.addEventListener('load', () => {
    const heroImg = document.querySelector('.hero-image');
    if (heroImg) {
        heroImg.style.willChange = 'auto';
    }
});

// Reduce animations on low-end devices
if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
    document.documentElement.style.setProperty('--transition', 'all 0.2s ease-out');
}
