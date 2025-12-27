// 🔒 Authentication Logic
const loginOverlay = document.getElementById('login-overlay');
const loginBtn = document.getElementById('login-btn');
const loginMsg = document.getElementById('login-msg');
const mainContent = document.querySelector('.main-content');

// Lock body initially
document.body.classList.add('locked');

if (loginBtn) {
    loginBtn.addEventListener('click', handleLogin);
}

// Allow Enter key
document.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !loginOverlay.classList.contains('hidden-fade')) {
        handleLogin();
    }
});

// Prevent multiple triggers
let isLoggingIn = false;

function handleLogin() {
    if (isLoggingIn) return;

    // const id = document.getElementById('login-id').value.trim().toLowerCase();
    const pass = document.getElementById('login-pass').value.trim().toLowerCase();

    // Check Credentials
    if (pass === 'zahira') {
        isLoggingIn = true; // Lock
        // Success
        loginMsg.innerText = "Welcome, my love... ❤️";
        loginMsg.style.color = "#4caf50"; // Green
        loginMsg.style.opacity = 1;

        setTimeout(() => {
            loginOverlay.classList.add('hidden-fade');
            document.body.classList.remove('locked');

            // Try to play music automatically after interaction
            const music = document.getElementById('bg-music');
            if (music) {
                music.play().catch(e => console.log("Auto-play blocked, waiting for interaction"));
                const musicBtn = document.getElementById('music-toggle');
                if (musicBtn) musicBtn.innerText = '⏸️ Pause Music';
            }

            confetti({
                particleCount: 100,
                spread: 70,
                origin: { y: 0.6 }
            });

            // Show Gift Box Trigger (Moved from auto-load)
            const giftModal = document.getElementById('gift-modal');
            if (giftModal) giftModal.style.display = 'flex';
        }, 1000);
    } else {
        // Failure
        isLoggingIn = false; // key
        loginMsg.innerText = "Oops! Wrong details 🙈 Try again!";
        loginMsg.style.color = "#ff4444";
        loginMsg.style.opacity = 1;
        vibrate(200);

        // Shake animation
        const card = document.querySelector('.login-card');
        card.style.animation = 'none';
        card.offsetHeight; /* trigger reflow */
        card.style.animation = 'shake 0.5s';
        setTimeout(() => {
            card.style.animation = 'float 6s ease-in-out infinite';
        }, 500);
    }
}

// Add Shake Animation Keyframes via JS if not in CSS
const styleSheet = document.createElement("style");
styleSheet.innerText = `
@keyframes shake {
  0% { transform: translateX(0); }
  25% { transform: translateX(-10px); }
  50% { transform: translateX(10px); }
  75% { transform: translateX(-10px); }
  100% { transform: translateX(0); }
}`;
document.head.appendChild(styleSheet);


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
// Scroll Animation (Observer Removed for stability)
// Content will be visible by default.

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
// Helper: Haptic Feedback (with Visual Fallback)
function vibrate(ms = 50) {
    // 1. Try Native Vibration (Android)
    if (navigator.vibrate) {
        try { navigator.vibrate(ms); } catch (e) { }
    }

    // 2. Visual Shake (iOS/Desktop) - Adds "impact" feel
    document.body.classList.remove('haptic-active');
    void document.body.offsetWidth; // Trigger reflow
    document.body.classList.add('haptic-active');

    setTimeout(() => {
        document.body.classList.remove('haptic-active');
    }, ms > 200 ? 200 : ms);
}

// 1. Digital Gift Box
const giftModal = document.getElementById('gift-modal');
const giftBox = document.getElementById('gift-box');

// Show gift after 1s
// setTimeout(() => {
//     if (giftModal) giftModal.style.display = 'flex';
// }, 1000);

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

// 4. Floating Lanterns Logic
const lanternBtn = document.getElementById('release-lantern-btn');
const lanternSky = document.getElementById('lantern-sky');

if (lanternBtn && lanternSky) {
    lanternBtn.addEventListener('click', () => {
        createLantern();
        vibrate(30);
    });

    function createLantern() {
        const lantern = document.createElement('div');
        lantern.classList.add('lantern');

        // Random Horizontal Position
        const randomX = Math.random() * 90; // 0% to 90%
        lantern.style.left = randomX + '%';

        // Start near bottom
        lantern.style.bottom = '-50px';

        // Random Float Duration (slow/fast)
        const duration = Math.random() * 3 + 4; // 4s to 7s
        lantern.style.animationDuration = duration + 's';

        lanternSky.appendChild(lantern);

        // Cleanup after animation
        setTimeout(() => {
            lantern.remove();
        }, duration * 1000);
    }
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
