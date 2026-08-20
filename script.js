const heartsContainer = document.querySelector('.hearts-container');
const emojis = ['💗', '💖', '💕', '🤍', '💝', '💓'];

function createHeart() {
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.fontSize = (1.5 + Math.random() * 2) + 'rem';
    heart.style.animationDuration = (3 + Math.random() * 4) + 's';
    
    heartsContainer.appendChild(heart);
    
    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, 7000);
}

// Create hearts continuously
setInterval(createHeart, 400);

// Create initial hearts
for (let i = 0; i < 5; i++) {
    setTimeout(createHeart, i * 200);
}

// Add click effect on words
document.querySelectorAll('.word').forEach(word => {
    word.addEventListener('click', () => {
        // Burst of hearts
        for (let i = 0; i < 8; i++) {
            setTimeout(createHeart, i * 100);
        }
    });
});