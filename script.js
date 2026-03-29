// Church music (soft organ/wedding melody)
const music = document.getElementById('churchMusic');
music.volume = 0.3; // Soft background

// Auto‑play with user interaction fallback
document.addEventListener('click', function() {
    if (music.paused) {
        music.play().catch(e => console.log('Music autoplay prevented'));
    }
}, { once: true });

// Countdown
function updateCountdown() {
    const weddingDate = new Date('2026-05-14T11:00:00').getTime();
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance > 0) {
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('days').textContent = days.toString().padStart(2, '0');
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
    } else {
        document.getElementById('countdown').innerHTML = 
            '<h3>✨ Wedding Day! ✨</h3><p>The holy union has been blessed. Glory to God!</p>';
    }
}

setInterval(updateCountdown, 1000);
updateCountdown();

// RSVP Modal
function showRsvp() {
    document.getElementById('rsvpModal').style.display = 'block';
    music.pause(); // Pause music during RSVP
}

function closeRsvp() {
    document.getElementById('rsvpModal').style.display = 'none';
    music.play();
}

// Close modal
window.onclick = function(event) {
    const modal = document.getElementById('rsvpModal');
    if (event.target == modal) {
        closeRsvp();
    }
};

// Form submit
document.querySelector('.modal form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('🙏 Thank you for your precious blessings! May God bless you abundantly.');
    closeRsvp();
});

// Parallax effect for images
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelectorAll('.hero-bg, .event-section, .message-section');
    parallax.forEach(el => {
        el.style.transform = `translateY(${scrolled * 0.5}px)`;
    });
});