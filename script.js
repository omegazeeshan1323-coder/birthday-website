// Countdown Logic
const targetDate = new Date('January 3, 2026 00:00:00').getTime(); // Setting to next Jan 3rd relative to now (assuming 2026 based on prompt "upcoming")
// Note: Prompt said "3rd Jan". Assuming upcoming Jan 3rd.

function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance < 0) {
        // If date passed for this year, maybe handle it? For now let's just show 0 or Happy Birthday
        document.getElementById('countdown').innerHTML = "<div><span>It's Today!</span></div>";
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById('days').innerText = String(days).padStart(2, '0');
    document.getElementById('hours').innerText = String(hours).padStart(2, '0');
    document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
    document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');
}

setInterval(updateCountdown, 1000);
updateCountdown();

// 1. Time Since Counter
const startDate = new Date("2023-05-09"); // Date: May 9, 2023
function updateTimeSince() {
    const now = new Date();
    const diff = now - startDate;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / 1000 / 60) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    const dElem = document.getElementById('days-since');
    const hElem = document.getElementById('hours-since');
    const mElem = document.getElementById('minutes-since');
    const sElem = document.getElementById('seconds-since');

    if (dElem && hElem && mElem && sElem) {
        dElem.innerText = days;
        hElem.innerText = hours;
        mElem.innerText = minutes;
        sElem.innerText = seconds;
    }
}
setInterval(updateTimeSince, 1000);
updateTimeSince(); // Run once immediately

// Confetti Interaction
const confettiBtn = document.getElementById('confetti-btn');
if (confettiBtn) {
    confettiBtn.addEventListener('click', () => {
        const duration = 3000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const random = (min, max) => Math.random() * (max - min) + min;

        const interval = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);

            // since particles fall down, start a bit higher than random
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: random(0.1, 0.3), y: random() - 0.2 } }));
            confetti(Object.assign({}, defaults, { particleCount, origin: { x: random(0.7, 0.9), y: random() - 0.2 } }));
        }, 250);
    });
}

// Scroll Animation
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.timeline-item, .gallery-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

// Add visible class style dynamically or in CSS? Added inline logic above, but let's make sure CSS handles the 'visible' state if we used a class. 
// Actually, let's just add the interaction logic here to modify styles directly for simplicity, or add a class.
// Let's add a class and ensure CSS handles it. I will append a style rule to document for the 'visible' class.

const style = document.createElement('style');
style.innerHTML = `
    .visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

// Music Player
const musicBtn = document.getElementById('music-toggle');
const music = document.getElementById('bg-music');
let isPlaying = false;

musicBtn.addEventListener('click', () => {
    if (isPlaying) {
        music.pause();
        musicBtn.innerText = '🎵 Play Music';
    } else {
        music.play();
        musicBtn.innerText = '⏸️ Pause Music';
    }
    isPlaying = !isPlaying;
});

// Try Autoplay Logic
window.addEventListener('load', () => {
    music.play().then(() => {
        // Autoplay worked
        isPlaying = true;
        musicBtn.innerText = '⏸️ Pause Music';
    }).catch(() => {
        // Autoplay blocked - wait for interaction
        const playOnInteract = () => {
            music.play();
            isPlaying = true;
            musicBtn.innerText = '⏸️ Pause Music';
            document.removeEventListener('click', playOnInteract);
        };
        document.addEventListener('click', playOnInteract);
    });
});

// Duplicate lines removed

// Theme Switcher Logic
const themes = {
    midnightRose: {
        bg: "#1A1625", // Midnight Raisin
        primary: "#B76E79", // Dusty Rose
        secondary: "#2D283E", // Deep Plum
        accent: "#B76E79",
        text: "#D1D1D1", // Soft Silver
        glass: "rgba(45, 40, 62, 0.7)",
        border: "rgba(183, 110, 121, 0.2)"
    },
    forestCabin: {
        bg: "#1B211A", // Deep Forest Black
        primary: "#8BAE66", // Sage Green
        secondary: "#2D362E", // Dark Moss
        accent: "#8BAE66",
        text: "#EBD5AB", // Vintage Parchment
        glass: "rgba(45, 54, 46, 0.7)",
        border: "rgba(139, 174, 102, 0.2)"
    },
    nightSky: {
        bg: "#121212", // Material Dark
        primary: "#76ABAE", // Muted Teal
        secondary: "#1E1E1E", // Soft Charcoal
        accent: "#76ABAE",
        text: "#F5F5F5", // Off-White
        glass: "rgba(30, 30, 30, 0.7)",
        border: "rgba(118, 171, 174, 0.2)"
    }
};

function setTheme(themeName) {
    const theme = themes[themeName];
    if (!theme) return;

    const root = document.documentElement;
    root.style.setProperty('--bg-color', theme.bg);
    root.style.setProperty('--primary-color', theme.primary);
    root.style.setProperty('--secondary-color', theme.secondary);
    root.style.setProperty('--accent-color', theme.accent);
    root.style.setProperty('--text-color', theme.text);
    root.style.setProperty('--glass-bg', theme.glass);
    root.style.setProperty('--glass-border', theme.border);

    // Save preference
    localStorage.setItem('selectedTheme', themeName);
}

// Load saved theme
const savedTheme = localStorage.getItem('selectedTheme');
if (savedTheme && themes[savedTheme]) {
    setTheme(savedTheme);
} else {
    // Default to Midnight Rose
    setTheme('midnightRose');
}

// Reasons Generator
const reasons = [
    "Your beautiful smile 💖",
    "The way you laugh at my jokes 😂",
    "Your kindness to everyone around you 🌟",
    "How you make every day better ☀️",
    "Your amazing cooking (sometimes! 😜)",
    "The way you look at me 😍",
    "Simply because you are YOU. ❤️"
];

const reasonBtn = document.getElementById('reason-btn');
const reasonDisplay = document.getElementById('reason-display');

if (reasonBtn) {
    reasonBtn.addEventListener('click', () => {
        const randomReason = reasons[Math.floor(Math.random() * reasons.length)];
        reasonDisplay.style.opacity = 0;
        setTimeout(() => {
            reasonDisplay.innerText = randomReason;
            reasonDisplay.style.opacity = 1;
        }, 300);
    });
}

// Mouse Trail (Hearts)
document.addEventListener('mousemove', (e) => {
    if (Math.random() < 0.1) { // Only create heart 10% of the time to not lag
        const heart = document.createElement('div');
        heart.classList.add('heart-trail');
        heart.innerText = '❤'; // You can swap with other emojis
        heart.style.left = e.clientX + 'px';
        heart.style.top = e.clientY + 'px';
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 1000);
    }
});

// A-Z Reason Generator
const azContainer = document.getElementById('az-container');
const azDisplay = document.getElementById('az-display');
const azLetter = document.getElementById('az-letter');
const azReason = document.getElementById('az-reason');

const alphabetReasons = {
    A: "Adventures we go on 🌍",
    B: "Best hugs ever 🤗",
    C: "Caring heart ❤️",
    D: "Dreams we share 💭",
    E: "Eyes that sparkle ✨",
    F: "Forever my favorite",
    G: "Giggle attacks 🤭",
    H: "Helping me be better",
    I: "Inside jokes 😂",
    J: "Joy you bring me",
    K: "Kisses 💋",
    L: "Love that grows",
    M: "Making memories",
    N: "Never giving up",
    O: "Open communication",
    P: "Patience you have 🧘‍♀️",
    Q: "Quiet moments together",
    R: "Respect for each other",
    S: "Smile that lights up a room ☀️",
    T: "Trust we built",
    U: "Understanding me",
    V: "Voice that calms me",
    W: "Warmth of your love",
    X: "X-tra special to me",
    Y: "You being You",
    Z: "Zeeshan loves you! (Me!) 😉"
};

if (azContainer) {
    for (let char of "ABCDEFGHIJKLMNOPQRSTUVWXYZ") {
        const div = document.createElement('div');
        div.classList.add('az-item');
        div.innerText = char;
        div.addEventListener('click', () => {
            azLetter.innerText = char;
            azReason.innerText = alphabetReasons[char];
            azDisplay.classList.remove('hidden');
            azDisplay.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });

        div.addEventListener('touchstart', (e) => {
            e.preventDefault(); // prevent scroll
            div.click();
        });

        azContainer.appendChild(div);
    }
}

// ------ Quiz Logic ------
let currentQuestion = 0;
const questions = document.querySelectorAll('.question-box');
const quizResult = document.getElementById('quiz-result');

window.checkAnswer = function (btn, isCorrect) {
    if (isCorrect) {
        btn.classList.add('correct');
        vibrate(50);
        confetti({ origin: { y: 0.8 }, particleCount: 50 });

        setTimeout(() => {
            if (currentQuestion < questions.length - 1) {
                questions[currentQuestion].classList.add('hidden');
                currentQuestion++;
                questions[currentQuestion].classList.remove('hidden');
            } else {
                questions[currentQuestion].classList.add('hidden');
                quizResult.classList.remove('hidden');
                vibrate([100, 100, 100]);
                confetti({ duration: 3000 });
            }
        }, 1000);
    } else {
        btn.classList.add('wrong');
        vibrate(200);
    }
};

// ------ Enhanced Booking System (FormSubmit) ------
const bookBtn = document.getElementById('book-btn');
const bookingConfirmation = document.getElementById('booking-confirmation');
const bookingForm = document.querySelector('.booking-form');

if (bookBtn) {
    bookBtn.addEventListener('click', (e) => {
        e.preventDefault(); // Prevent standard submit if any

        const date = document.getElementById('date-picker').value;
        const time = document.getElementById('time-picker').value;
        const type = document.getElementById('date-type').value;
        const note = document.getElementById('date-idea').value;

        if (!date) {
            alert("Baby, pick a date! 📅");
            return;
        }

        // Show loading state
        bookBtn.innerText = "Sending... 💌";
        bookBtn.disabled = true;

        // Use FormSubmit.co via AJAX
        fetch("https://formsubmit.co/ajax/zeeshan.baig.1323@gmail.com", {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify({
                _subject: `New Date Request: ${type} 💖`,
                date: date,
                time: time,
                vibe: type,
                note: note || "No special requests",
                _captcha: "false" // Disable captcha for cleaner UX
            })
        })
            .then(response => response.json())
            .then(data => {
                // Success UI
                if (bookingForm) bookingForm.style.display = 'none';
                if (bookingConfirmation) bookingConfirmation.classList.remove('hidden');

                vibrate(100);
                confetti();
            })
            .catch(error => {
                console.error('Error:', error);
                alert("Oops! Something went wrong correctly. Send me a screenshot instead! 📸");
                bookBtn.innerText = "Confirm Booking ✅";
                bookBtn.disabled = false;
            });
    });
}

// Initialize Flatpickr (Calendar & Time)
if (typeof flatpickr !== 'undefined') {
    flatpickr("#date-picker", {
        dateFormat: "Y-m-d",
        minDate: "today",
        theme: "dark",
        disableMobile: "true" // Force custom calendar on mobile too
    });

    flatpickr("#time-picker", {
        enableTime: true,
        noCalendar: true,
        dateFormat: "H:i",
        time_24hr: false,
        theme: "dark",
        disableMobile: "true"
    });
}

// ------ Mobile "Wow" Features ------

// Helper: Haptic Feedback
function vibrate(ms = 50) {
    if (navigator.vibrate) {
        try { navigator.vibrate(ms); } catch (e) { }
    }
}

// 1. Digital Gift Box
const giftModal = document.getElementById('gift-modal');
const giftBox = document.getElementById('gift-box');

// Show gift after 1s
setTimeout(() => {
    if (giftModal) giftModal.style.display = 'flex';
}, 1000);

if (giftBox) {
    giftBox.addEventListener('click', () => {
        vibrate(200); // Haptic

        // Animation
        giftBox.style.transform = 'scale(5) rotate(10deg)';
        giftBox.style.opacity = '0';
        giftBox.style.transition = 'all 0.5s ease-in';

        // Confetti
        confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });

        // Hide modal after animation
        setTimeout(() => {
            giftModal.style.display = 'none';
        }, 500);
    });
}

// 2. Mood Player Logic
const moodBtns = document.querySelectorAll('.mood-pill');
moodBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update Active State
        moodBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Play Track
        const track = btn.getAttribute('data-track');
        // If file not found, this might fail silent, but logic is sound.
        if (track && music) {
            music.src = track;
            music.play();
            musicBtn.innerText = '⏸️ Pause Music';
            isPlaying = true;
            vibrate(50);
        }
    });
});


// 3. Swipeable Carousel
const carousels = document.querySelectorAll('.carousel');
carousels.forEach(carousel => {
    const track = carousel.querySelector('.carousel-track');
    const nextButton = carousel.querySelector('.carousel-button--right');
    const prevButton = carousel.querySelector('.carousel-button--left');
    const dotsNav = carousel.querySelector('.carousel-nav');

    if (!track || !nextButton || !prevButton || !dotsNav) return;

    const slides = Array.from(track.children);
    const dots = Array.from(dotsNav.children);

    // Initial check: if no slides, hide everything
    if (slides.length === 0) return;

    const slideWidth = slides[0].getBoundingClientRect().width;

    // Arrange slides next to one another
    const setSlidePosition = (slide, index) => {
        slide.style.left = slideWidth * index + 'px';
    };
    slides.forEach(setSlidePosition);

    const moveToSlide = (track, currentSlide, targetSlide) => {
        track.style.transform = 'translateX(-' + targetSlide.style.left + ')';
        currentSlide.classList.remove('current-slide');
        targetSlide.classList.add('current-slide');
    };

    const updateDots = (currentDot, targetDot) => {
        currentDot.classList.remove('current-slide');
        targetDot.classList.add('current-slide');
    };

    const hideShowArrows = (slides, prevButton, nextButton, targetIndex) => {
        if (targetIndex === 0) {
            prevButton.classList.add('is-hidden');
            nextButton.classList.remove('is-hidden');
        } else if (targetIndex === slides.length - 1) {
            prevButton.classList.remove('is-hidden');
            nextButton.classList.add('is-hidden');
        } else {
            prevButton.classList.remove('is-hidden');
            nextButton.classList.remove('is-hidden');
        }
    };

    // Click Events
    prevButton.addEventListener('click', e => {
        const currentSlide = track.querySelector('.current-slide');
        const prevSlide = currentSlide.previousElementSibling;
        const currentDot = dotsNav.querySelector('.current-slide');
        const prevDot = currentDot.previousElementSibling;
        const prevIndex = slides.findIndex(slide => slide === prevSlide);

        moveToSlide(track, currentSlide, prevSlide);
        updateDots(currentDot, prevDot);
        hideShowArrows(slides, prevButton, nextButton, prevIndex);
    });

    nextButton.addEventListener('click', e => {
        const currentSlide = track.querySelector('.current-slide');
        const nextSlide = currentSlide.nextElementSibling;
        const currentDot = dotsNav.querySelector('.current-slide');
        const nextDot = currentDot.nextElementSibling;
        const nextIndex = slides.findIndex(slide => slide === nextSlide);

        moveToSlide(track, currentSlide, nextSlide);
        updateDots(currentDot, nextDot);
        hideShowArrows(slides, prevButton, nextButton, nextIndex);
    });

    // Swipe Support
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const currentSlide = track.querySelector('.current-slide');
        if (touchEndX < touchStartX - 50) {
            // Swipe Left -> Next
            if (currentSlide.nextElementSibling) nextButton.click();
        }
        if (touchEndX > touchStartX + 50) {
            // Swipe Right -> Prev
            if (currentSlide.previousElementSibling) prevButton.click();
        }
    }
});

// 4. Virtual Cake Decorator
const toppingBtns = document.querySelectorAll('.topping-btn');
const cakeCanvas = document.getElementById('cake-canvas');
const blowCandleBtn = document.getElementById('blow-candle');

toppingBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const emoji = btn.getAttribute('data-emoji');
        const topping = document.createElement('div');
        topping.innerText = emoji;
        topping.classList.add('dropped-topping');

        // Random position on cake
        const x = Math.random() * 200; // Cake width approx
        const y = Math.random() * 50;
        topping.style.left = x + 'px';
        topping.style.top = y + 'px';

        cakeCanvas.appendChild(topping);
        vibrate(30);
    });
});

if (blowCandleBtn) {
    blowCandleBtn.addEventListener('click', () => {
        const flame = document.querySelector('.flame');
        if (flame) {
            flame.classList.add('out'); // CSS class to hide opacity
            // Play blowing sound if advanced, or just visual
            vibrate(500);
            confetti({ origin: { y: 0.8 } }); // Party time!
            blowCandleBtn.innerText = "Yay! Make a Wish! ✨";
        }
    });
}

// 4. Love Compass (Haptic Game)
const compassBtn = document.getElementById('start-compass');
const compassNeedle = document.getElementById('compass-needle');
const compassContainer = document.getElementById('compass-container');
const compassStatus = document.getElementById('compass-status');

// Target Location: Gateway School (12.81078, 80.23398)
const targetLat = 12.81078043575563;
const targetLon = 80.23398256123376;
let targetHeading = 0; // Will be calculated based on GPS
const tolerance = 20; // Degrees +/-

// Helper: Calculate Bearing between two GPS points
function calculateBearing(startLat, startLng, destLat, destLng) {
    const y = Math.sin(destLng - startLng) * Math.cos(destLat);
    const x = Math.cos(startLat) * Math.sin(destLat) -
        Math.sin(startLat) * Math.cos(destLat) * Math.cos(destLng - startLng);
    const brng = Math.atan2(y, x);
    return (brng * 180 / Math.PI + 360) % 360; // Degrees
}

function handleOrientation(event) {
    // alpha: rotation around z-axis (compass direction)
    let heading = 0;

    if (event.webkitCompassHeading) {
        // iOS
        heading = event.webkitCompassHeading;
    } else {
        // Android / Non-iOS
        if (event.alpha !== null) {
            heading = 360 - event.alpha;
        }
    }

    // Needle Rotation = Target - Heading
    const needleRotation = targetHeading - heading;
    compassNeedle.style.transform = `rotate(${needleRotation}deg)`;

    // Check if close to target
    const diff = Math.abs(heading - targetHeading);
    const normalizedDiff = diff > 180 ? 360 - diff : diff;

    if (normalizedDiff < tolerance) {
        if (!compassContainer.classList.contains('found-love')) {
            compassContainer.classList.add('found-love');
            compassStatus.innerHTML = "Yayay! <b>Gateway School</b> was the first place we met! ❤️🏫";
            vibrate([200, 100, 200, 100, 500]);
            confetti({ origin: { y: 0.5 } });
        }
    } else {
        compassContainer.classList.remove('found-love');
        compassStatus.innerText = "Keep rotating... Finding our spot 🧭";
    }
}

if (compassBtn) {
    compassBtn.addEventListener('click', () => {
        compassStatus.style.display = 'block';
        compassStatus.innerText = "Getting location...";

        // 1. Get User Location first
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(position => {
                const userLat = position.coords.latitude;
                const userLon = position.coords.longitude;

                // 2. Calculate Bearing to Target
                // Convert to Radians for calc
                const toRad = deg => deg * Math.PI / 180;
                targetHeading = calculateBearing(
                    toRad(userLat), toRad(userLon),
                    toRad(targetLat), toRad(targetLon)
                );

                console.log("Target Heading:", targetHeading);
                compassStatus.innerText = "Location Found! Rotate phone...";

                // 3. Request Orientation Permission (iOS)
                if (typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission === 'function') {
                    DeviceOrientationEvent.requestPermission()
                        .then(permissionState => {
                            if (permissionState === 'granted') {
                                window.addEventListener('deviceorientation', handleOrientation);
                                compassBtn.style.display = 'none';
                            } else {
                                alert("Compass needs orientation permission!");
                            }
                        })
                        .catch(console.error);
                } else {
                    window.addEventListener('deviceorientation', handleOrientation);
                    compassBtn.style.display = 'none';
                }

            }, error => {
                alert("Please enable Location Services to find the secret spot! 🌍");
                compassStatus.innerText = "Location access denied.";
            });
        } else {
            alert("Geolocation is not supported by this browser.");
        }
    });
}

// 5. Envelope Interaction (Click & Swipe)
const envelope = document.getElementById('envelope');
if (envelope) {
    // Click to Open
    envelope.addEventListener('click', () => {
        envelope.classList.toggle('open');
        vibrate(50);
    });

    // Simple Swipe Detection
    let touchStartY = 0;
    envelope.addEventListener('touchstart', e => {
        touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    envelope.addEventListener('touchend', e => {
        let touchEndY = e.changedTouches[0].screenY;
        if (touchStartY - touchEndY > 50) { // Swipe Up
            envelope.classList.add('open');
            vibrate(50);
        } else if (touchEndY - touchStartY > 50) { // Swipe Down
            envelope.classList.remove('open');
        }
    }, { passive: true });
}
