document.addEventListener('DOMContentLoaded', () => {
    // Interactive glitch text effect on load / hover
    const glitchTitle = document.querySelector('.glitch-text');
    
    if (glitchTitle) {
        glitchTitle.addEventListener('mouseover', () => {
            let iterations = 0;
            const originalText = glitchTitle.dataset.text;
            const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%-+=';
            
            const interval = setInterval(() => {
                glitchTitle.innerText = originalText
                    .split('')
                    .map((char, index) => {
                        if (index < iterations) return originalText[index];
                        return chars[Math.floor(Math.random() * chars.length)];
                    })
                    .join('');

                if (iterations >= originalText.length) {
                    clearInterval(interval);
                }
                iterations += 1 / 2;
            }, 30);
        });
    }

    // Console Easter Egg
    console.log("%c SYSTEM READY. Welcome to Austin Berquam's Cyber Portfolio.", "color: #00f3ff; font-weight: bold; font-size: 14px;");
});
