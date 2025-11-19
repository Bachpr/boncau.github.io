// ============================================
// INTRO SCREEN & START BUTTON
// ============================================
const introScreen = document.getElementById('introScreen');
const mainContent = document.getElementById('mainContent');
const startBtn = document.getElementById('startBtn');

startBtn.addEventListener('click', () => {
    introScreen.classList.add('hidden');
    setTimeout(() => {
        mainContent.classList.add('active');
        initParticles();
        init3DCanvas();
    }, 500);
});

// ============================================
// 3D CANVAS BACKGROUND
// ============================================
function init3DCanvas() {
    const canvas = document.getElementById('canvas3d');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    const particleCount = 100;
    
    class Particle3D {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.z = Math.random() * 1000;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.vz = Math.random() * 2 + 1;
        }
        
        update() {
            this.x += this.vx;
            this.y += this.vy;
            this.z -= this.vz;
            
            if (this.z <= 0) {
                this.z = 1000;
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
            }
        }
        
        draw() {
            const scale = 1000 / (1000 + this.z);
            const x2d = (this.x - canvas.width / 2) * scale + canvas.width / 2;
            const y2d = (this.y - canvas.height / 2) * scale + canvas.height / 2;
            const size = (1 - this.z / 1000) * 3;
            
            ctx.beginPath();
            ctx.arc(x2d, y2d, size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(102, 126, 234, ${1 - this.z / 1000})`;
            ctx.fill();
        }
    }
    
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle3D());
    }
    
    function animate() {
        ctx.fillStyle = 'rgba(10, 10, 10, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// ============================================
// PARTICLES SYSTEM
// ============================================
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    
    for (let i = 0; i < 50; i++) {
        const particle = document.createElement('div');
        const size = Math.random() * 4 + 2;
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;
        
        particle.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            width: ${size}px;
            height: ${size}px;
            background: radial-gradient(circle, rgba(102, 126, 234, 0.8), transparent);
            border-radius: 50%;
            animation: floatParticle ${duration}s linear ${delay}s infinite;
        `;
        
        particlesContainer.appendChild(particle);
    }
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatParticle {
            0% { transform: translate(0, 0); opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { transform: translate(${Math.random() * 200 - 100}px, ${Math.random() * 200 - 100}px); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
}

// ============================================
// SPOTLIGHT EFFECT
// ============================================
const spotlight = document.querySelector('.spotlight');

document.addEventListener('mousemove', (e) => {
    spotlight.style.left = e.clientX - 300 + 'px';
    spotlight.style.top = e.clientY - 300 + 'px';
});

// ============================================
// 3D CARD TILT EFFECT
// ============================================
const cards = document.querySelectorAll('.card-3d');

cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 10;
        const rotateY = (centerX - x) / 10;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
    });
});

// ============================================
// CELEBRATE BUTTON - FIREWORKS
// ============================================
const celebrateBtn = document.getElementById('celebrateBtn');
const fireworksContainer = document.getElementById('fireworksContainer');

celebrateBtn.addEventListener('click', () => {
    // Tạo nhiều pháo hoa
    for (let i = 0; i < 10; i++) {
        setTimeout(() => createFirework(), i * 200);
    }
    
    // Tạo confetti
    for (let i = 0; i < 100; i++) {
        setTimeout(() => createConfetti(), i * 30);
    }
    
    // Hiệu ứng button
    celebrateBtn.style.transform = 'scale(0.9)';
    setTimeout(() => {
        celebrateBtn.style.transform = 'scale(1)';
    }, 100);
});

function createFirework() {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * (window.innerHeight * 0.7);
    
    const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ffffff', '#ff6b6b', '#4ecdc4'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    // Tạo tâm pháo hoa
    const center = document.createElement('div');
    center.style.cssText = `
        position: absolute;
        left: ${x}px;
        top: ${y}px;
        width: 10px;
        height: 10px;
        background: ${color};
        border-radius: 50%;
        box-shadow: 0 0 30px ${color};
    `;
    fireworksContainer.appendChild(center);
    
    // Tạo các tia
    for (let i = 0; i < 40; i++) {
        const particle = document.createElement('div');
        const angle = (Math.PI * 2 * i) / 40;
        const velocity = 100 + Math.random() * 100;
        const size = Math.random() * 4 + 2;
        
        particle.style.cssText = `
            position: absolute;
            left: ${x}px;
            top: ${y}px;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: 50%;
            box-shadow: 0 0 10px ${color};
        `;
        
        fireworksContainer.appendChild(particle);
        
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;
        
        let opacity = 1;
        let currentX = x;
        let currentY = y;
        let velocityX = tx / 50;
        let velocityY = ty / 50;
        
        const animate = () => {
            currentX += velocityX;
            currentY += velocityY;
            velocityY += 0.5; // Gravity
            opacity -= 0.02;
            
            particle.style.left = currentX + 'px';
            particle.style.top = currentY + 'px';
            particle.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                particle.remove();
            }
        };
        
        animate();
    }
    
    setTimeout(() => center.remove(), 1000);
}

function createConfetti() {
    const confetti = document.createElement('div');
    const x = Math.random() * window.innerWidth;
    const emojis = ['🎊', '🎉', '⭐', '💪', '🏆', '👑', '🔥', '✨', '🌟'];
    const emoji = emojis[Math.floor(Math.random() * emojis.length)];
    
    confetti.textContent = emoji;
    confetti.style.cssText = `
        position: fixed;
        left: ${x}px;
        top: -50px;
        font-size: ${Math.random() * 30 + 20}px;
        z-index: 10000;
        pointer-events: none;
    `;
    
    document.body.appendChild(confetti);
    
    let currentY = -50;
    let currentX = x;
    let rotation = 0;
    let velocityX = (Math.random() - 0.5) * 3;
    let velocityY = Math.random() * 2 + 3;
    
    const animate = () => {
        currentY += velocityY;
        currentX += velocityX;
        rotation += 5;
        
        confetti.style.top = currentY + 'px';
        confetti.style.left = currentX + 'px';
        confetti.style.transform = `rotate(${rotation}deg)`;
        
        if (currentY < window.innerHeight + 100) {
            requestAnimationFrame(animate);
        } else {
            confetti.remove();
        }
    };
    
    animate();
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe timeline items
document.querySelectorAll('.timeline-item').forEach(item => {
    observer.observe(item);
});

// ============================================
// AUTO CELEBRATE ON LOAD (after 2 seconds)
// ============================================
setTimeout(() => {
    if (mainContent.classList.contains('active')) {
        for (let i = 0; i < 5; i++) {
            setTimeout(() => createFirework(), i * 300);
        }
    }
}, 2000);

// ============================================
// MATRIX RAIN EFFECT
// ============================================
function initMatrixRain() {
    const canvas = document.getElementById('matrixCanvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const chars = '01BẢO HÂN MINH💪🎯🏆⭐👑';
    const fontSize = 16;
    const columns = canvas.width / fontSize;
    const drops = Array(Math.floor(columns)).fill(1);
    
    function draw() {
        ctx.fillStyle = 'rgba(10, 10, 10, 0.05)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#667eea';
        ctx.font = fontSize + 'px monospace';
        
        for (let i = 0; i < drops.length; i++) {
            const text = chars[Math.floor(Math.random() * chars.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }
    
    setInterval(draw, 50);
    
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// ============================================
// FLOATING BUBBLES
// ============================================
function initBubbles() {
    const container = document.getElementById('bubblesContainer');
    
    setInterval(() => {
        const bubble = document.createElement('div');
        bubble.className = 'bubble';
        
        const size = Math.random() * 60 + 20;
        const left = Math.random() * window.innerWidth;
        const duration = Math.random() * 5 + 5;
        
        bubble.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${left}px;
            bottom: -100px;
            animation-duration: ${duration}s;
        `;
        
        container.appendChild(bubble);
        
        setTimeout(() => bubble.remove(), duration * 1000);
    }, 500);
}

// ============================================
// ACHIEVEMENT NOTIFICATION
// ============================================
function showAchievement() {
    const achievement = document.getElementById('achievement');
    achievement.classList.add('show');
    
    // Play sound effect (if available)
    playSound('achievement');
    
    setTimeout(() => {
        achievement.classList.remove('show');
    }, 4000);
}

// ============================================
// STATS COUNTER ANIMATION
// ============================================
function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.dataset.target);
                let current = 0;
                const increment = target / 100;
                const duration = 2000;
                const stepTime = duration / 100;
                
                const counter = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        entry.target.textContent = target;
                        clearInterval(counter);
                    } else {
                        entry.target.textContent = Math.floor(current);
                    }
                }, stepTime);
                
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statNumbers.forEach(stat => observer.observe(stat));
}

// ============================================
// WHEEL OF FORTUNE
// ============================================
function initWheel() {
    const canvas = document.getElementById('wheelCanvas');
    const ctx = canvas.getContext('2d');
    const spinBtn = document.getElementById('spinBtn');
    const resultDiv = document.getElementById('wheelResult');
    
    const prizes = [
        { text: '💪 Sức Mạnh Vô Hạn', color: '#667eea' },
        { text: '🎯 Quyết Tâm Thép', color: '#764ba2' },
        { text: '🏆 Thành Công Rực Rỡ', color: '#f093fb' },
        { text: '⭐ Tỏa Sáng Mãi Mãi', color: '#00fff9' },
        { text: '🔥 Đam Mê Bất Tận', color: '#ff6b6b' },
        { text: '👑 Vương Miện Huyền Thoại', color: '#ffd700' },
        { text: '✨ May Mắn Trọn Đời', color: '#4ecdc4' },
        { text: '🌟 Vinh Quang Vĩnh Cửu', color: '#f5576c' }
    ];
    
    let currentAngle = 0;
    let isSpinning = false;
    
    function drawWheel() {
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const radius = 180;
        const sliceAngle = (Math.PI * 2) / prizes.length;
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        prizes.forEach((prize, i) => {
            const startAngle = currentAngle + i * sliceAngle;
            const endAngle = startAngle + sliceAngle;
            
            // Draw slice
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.arc(centerX, centerY, radius, startAngle, endAngle);
            ctx.closePath();
            ctx.fillStyle = prize.color;
            ctx.fill();
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 3;
            ctx.stroke();
            
            // Draw text
            ctx.save();
            ctx.translate(centerX, centerY);
            ctx.rotate(startAngle + sliceAngle / 2);
            ctx.textAlign = 'center';
            ctx.fillStyle = '#fff';
            ctx.font = 'bold 14px Arial';
            ctx.fillText(prize.text, radius / 1.5, 5);
            ctx.restore();
        });
        
        // Draw pointer
        ctx.beginPath();
        ctx.moveTo(centerX, 20);
        ctx.lineTo(centerX - 15, 50);
        ctx.lineTo(centerX + 15, 50);
        ctx.closePath();
        ctx.fillStyle = '#ff0000';
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();
    }
    
    function spinWheel() {
        if (isSpinning) return;
        
        isSpinning = true;
        spinBtn.classList.add('spinning');
        resultDiv.classList.remove('show');
        resultDiv.textContent = '';
        
        const spinDuration = 4000;
        const spinRotations = 5 + Math.random() * 3;
        const finalAngle = spinRotations * Math.PI * 2;
        const startTime = Date.now();
        
        playSound('spin');
        
        function animate() {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / spinDuration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            
            currentAngle = finalAngle * easeOut;
            drawWheel();
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                isSpinning = false;
                spinBtn.classList.remove('spinning');
                showResult();
            }
        }
        
        animate();
    }
    
    function showResult() {
        const sliceAngle = (Math.PI * 2) / prizes.length;
        const normalizedAngle = (currentAngle % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2);
        const pointerAngle = (Math.PI * 2 - normalizedAngle + Math.PI / 2) % (Math.PI * 2);
        const winningIndex = Math.floor(pointerAngle / sliceAngle);
        const prize = prizes[winningIndex];
        
        resultDiv.textContent = `🎉 ${prize.text} 🎉`;
        resultDiv.classList.add('show');
        
        playSound('win');
        
        // Create confetti
        for (let i = 0; i < 50; i++) {
            setTimeout(() => createConfetti(), i * 20);
        }
    }
    
    drawWheel();
    spinBtn.addEventListener('click', spinWheel);
}

// ============================================
// MOUSE TRAIL PARTICLES
// ============================================
let lastMouseX = 0;
let lastMouseY = 0;
let mouseTrailEnabled = true;

document.addEventListener('mousemove', (e) => {
    if (!mouseTrailEnabled) return;
    
    const dx = e.clientX - lastMouseX;
    const dy = e.clientY - lastMouseY;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    if (distance > 10) {
        createTrailParticle(e.clientX, e.clientY);
        lastMouseX = e.clientX;
        lastMouseY = e.clientY;
    }
});

function createTrailParticle(x, y) {
    const particle = document.createElement('div');
    particle.className = 'particle-trail';
    
    const colors = ['#667eea', '#764ba2', '#f093fb', '#00fff9'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    particle.style.cssText = `
        left: ${x}px;
        top: ${y}px;
        background: ${color};
        box-shadow: 0 0 10px ${color};
    `;
    
    document.body.appendChild(particle);
    
    setTimeout(() => particle.remove(), 1000);
}

// ============================================
// SOUND SYSTEM
// ============================================
let soundEnabled = false;
const soundToggle = document.getElementById('soundToggle');

soundToggle.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    soundToggle.textContent = soundEnabled ? '🔊' : '🔇';
    soundToggle.classList.toggle('muted');
    
    if (soundEnabled) {
        playBackgroundMusic();
    } else {
        stopBackgroundMusic();
    }
});

function playSound(type) {
    if (!soundEnabled) return;
    
    // Create simple beep sounds using Web Audio API
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    switch(type) {
        case 'achievement':
            oscillator.frequency.value = 800;
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.5);
            break;
        case 'spin':
            oscillator.frequency.value = 400;
            gainNode.gain.setValueAtTime(0.2, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.3);
            break;
        case 'win':
            oscillator.frequency.value = 1000;
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.8);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.8);
            break;
    }
}

function playBackgroundMusic() {
    // Placeholder for background music
    console.log('Background music started');
}

function stopBackgroundMusic() {
    // Placeholder for stopping background music
    console.log('Background music stopped');
}

// ============================================
// GALLERY INTERACTION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            // Create explosion effect
            const rect = item.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            for (let i = 0; i < 20; i++) {
                setTimeout(() => {
                    createTrailParticle(
                        centerX + (Math.random() - 0.5) * 100,
                        centerY + (Math.random() - 0.5) * 100
                    );
                }, i * 20);
            }
            
            playSound('achievement');
        });
    });
});

// ============================================
// INITIALIZE ALL EFFECTS
// ============================================
startBtn.addEventListener('click', () => {
    setTimeout(() => {
        initMatrixRain();
        initBubbles();
        animateStats();
        initWheel();
        
        // Show achievement after 3 seconds
        setTimeout(showAchievement, 3000);
    }, 500);
});

// ============================================
// EASTER EGG - KONAMI CODE
// ============================================
let konamiCode = [];
const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if (konamiCode.join(',') === konamiSequence.join(',')) {
        activateEasterEgg();
    }
});

function activateEasterEgg() {
    alert('🎉 CHEAT CODE ACTIVATED! 🎉\n\nBảo Hân & Minh đã mở khóa chế độ SIÊU HUYỀN THOẠI! 👑');
    
    // Create massive fireworks
    for (let i = 0; i < 50; i++) {
        setTimeout(() => createFirework(), i * 100);
    }
    
    // Rainbow background
    document.body.style.animation = 'holographicShift 2s ease infinite';
}

// ============================================
// THEME SWITCHER
// ============================================
const themes = {
    purple: { primary: '#667eea', secondary: '#764ba2' },
    blue: { primary: '#4facfe', secondary: '#00f2fe' },
    red: { primary: '#ff6b6b', secondary: '#f5576c' },
    green: { primary: '#43e97b', secondary: '#38f9d7' },
    gold: { primary: '#ffd700', secondary: '#ffed4e' }
};

document.querySelectorAll('.theme-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const theme = btn.dataset.theme;
        const colors = themes[theme];
        
        document.documentElement.style.setProperty('--primary-color', colors.primary);
        document.documentElement.style.setProperty('--secondary-color', colors.secondary);
        
        // Visual feedback
        btn.style.transform = 'scale(1.5) rotate(720deg)';
        setTimeout(() => {
            btn.style.transform = '';
        }, 500);
        
        incrementCombo();
    });
});

// ============================================
// COMBO SYSTEM
// ============================================
let comboCount = 0;
let comboTimer = null;

function incrementCombo() {
    comboCount++;
    const comboCounter = document.getElementById('comboCounter');
    const comboNumber = comboCounter.querySelector('.combo-number');
    
    comboNumber.textContent = comboCount;
    comboCounter.classList.add('show');
    
    if (comboCount >= 10) {
        triggerComboReward();
    }
    
    clearTimeout(comboTimer);
    comboTimer = setTimeout(() => {
        comboCount = 0;
        comboCounter.classList.remove('show');
    }, 3000);
}

function triggerComboReward() {
    alert('🎉 COMBO x10! BẠN ĐÃ MỞ KHÓA CHẾ ĐỘ SIÊU NĂNG LƯỢNG! 🎉');
    for (let i = 0; i < 20; i++) {
        setTimeout(() => createFirework(), i * 100);
    }
}

// ============================================
// 3D CUBE CONTROLLER
// ============================================
let cubeRotation = { x: 0, y: 0, z: 0 };
let autoRotateInterval = null;

document.querySelectorAll('.cube-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const cube = document.getElementById('powerCube');
        
        if (btn.id === 'autoRotate') {
            if (autoRotateInterval) {
                clearInterval(autoRotateInterval);
                autoRotateInterval = null;
                btn.textContent = 'Auto Rotate';
            } else {
                autoRotateInterval = setInterval(() => {
                    cubeRotation.x += 2;
                    cubeRotation.y += 2;
                    cube.style.transform = `rotateX(${cubeRotation.x}deg) rotateY(${cubeRotation.y}deg) rotateZ(${cubeRotation.z}deg)`;
                }, 50);
                btn.textContent = 'Stop Rotate';
            }
        } else {
            const axis = btn.dataset.axis;
            cubeRotation[axis] += 90;
            cube.style.transform = `rotateX(${cubeRotation.x}deg) rotateY(${cubeRotation.y}deg) rotateZ(${cubeRotation.z}deg)`;
        }
        
        incrementCombo();
    });
});

// ============================================
// QUIZ GAME
// ============================================
const quizQuestions = [
    {
        question: "Ngày Quốc tế Nam giới là ngày nào?",
        options: ["19/11", "8/3", "20/10", "1/6"],
        correct: 0
    },
    {
        question: "Phẩm chất quan trọng nhất của đàn ông là gì?",
        options: ["Sức mạnh", "Trách nhiệm", "Tiền bạc", "Ngoại hình"],
        correct: 1
    },
    {
        question: "Ai là những người đàn ông tuyệt vời nhất?",
        options: ["Superman", "Iron Man", "Bảo Hân & Minh", "Batman"],
        correct: 2
    },
    {
        question: "Thành công đến từ đâu?",
        options: ["May mắn", "Nỗ lực không ngừng", "Tài năng bẩm sinh", "Cơ hội"],
        correct: 1
    },
    {
        question: "Điều gì làm nên một huyền thoại?",
        options: ["Không bao giờ từ bỏ", "Giàu có", "Nổi tiếng", "Quyền lực"],
        correct: 0
    }
];

let currentQuizIndex = 0;
let quizScore = 0;

function loadQuiz() {
    const question = quizQuestions[currentQuizIndex];
    document.getElementById('quizQuestion').textContent = question.question;
    
    const optionsContainer = document.getElementById('quizOptions');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'quiz-option';
        optionDiv.textContent = option;
        optionDiv.addEventListener('click', () => checkAnswer(index, optionDiv));
        optionsContainer.appendChild(optionDiv);
    });
}

function checkAnswer(selected, element) {
    const correct = quizQuestions[currentQuizIndex].correct;
    
    if (selected === correct) {
        element.classList.add('correct');
        quizScore += 10;
        document.getElementById('quizScore').textContent = quizScore;
        playSound('win');
        incrementCombo();
        
        // Disable all options
        document.querySelectorAll('.quiz-option').forEach(opt => {
            opt.style.pointerEvents = 'none';
        });
    } else {
        element.classList.add('wrong');
        playSound('achievement');
    }
}

document.getElementById('quizNext').addEventListener('click', () => {
    currentQuizIndex = (currentQuizIndex + 1) % quizQuestions.length;
    loadQuiz();
});

// ============================================
// TYPING GAME
// ============================================
const typingTexts = [
    "Bảo Hân & Minh là những huyền thoại!",
    "Thành công thuộc về người kiên trì!",
    "Đàn ông thực sự không bao giờ từ bỏ!",
    "Mỗi ngày là một cơ hội mới!",
    "Hãy tỏa sáng theo cách của bạn!"
];

let typingStartTime = null;
let typingInterval = null;
let currentTypingText = '';

document.getElementById('typingStart').addEventListener('click', startTypingGame);

function startTypingGame() {
    currentTypingText = typingTexts[Math.floor(Math.random() * typingTexts.length)];
    document.getElementById('typingText').textContent = currentTypingText;
    document.getElementById('typingInput').value = '';
    document.getElementById('typingInput').disabled = false;
    document.getElementById('typingInput').focus();
    
    typingStartTime = Date.now();
    
    if (typingInterval) clearInterval(typingInterval);
    typingInterval = setInterval(updateTypingStats, 100);
}

document.getElementById('typingInput').addEventListener('input', (e) => {
    const input = e.target.value;
    const target = currentTypingText;
    
    if (input === target) {
        clearInterval(typingInterval);
        e.target.disabled = true;
        alert('🎉 HOÀN THÀNH! Bạn đánh máy rất nhanh!');
        incrementCombo();
        playSound('win');
    }
    
    updateTypingStats();
});

function updateTypingStats() {
    if (!typingStartTime) return;
    
    const elapsed = (Date.now() - typingStartTime) / 1000;
    document.getElementById('typingTime').textContent = elapsed.toFixed(1);
    
    const input = document.getElementById('typingInput').value;
    const words = input.split(' ').length;
    const wpm = Math.round((words / elapsed) * 60);
    document.getElementById('typingWPM').textContent = wpm || 0;
    
    let correct = 0;
    for (let i = 0; i < input.length; i++) {
        if (input[i] === currentTypingText[i]) correct++;
    }
    const accuracy = input.length > 0 ? Math.round((correct / input.length) * 100) : 100;
    document.getElementById('typingAccuracy').textContent = accuracy;
}

// ============================================
// MEMORY CARD GAME
// ============================================
const memoryEmojis = ['💪', '🎯', '🏆', '⭐', '👑', '🔥', '✨', '🌟'];
let memoryCards = [];
let flippedCards = [];
let matchedPairs = 0;
let moves = 0;

function initMemoryGame() {
    const grid = document.getElementById('memoryGrid');
    grid.innerHTML = '';
    
    // Create pairs
    memoryCards = [...memoryEmojis, ...memoryEmojis]
        .sort(() => Math.random() - 0.5)
        .map((emoji, index) => ({ emoji, id: index, matched: false }));
    
    memoryCards.forEach((card, index) => {
        const cardDiv = document.createElement('div');
        cardDiv.className = 'memory-card';
        cardDiv.dataset.index = index;
        cardDiv.textContent = '?';
        cardDiv.addEventListener('click', () => flipCard(index, cardDiv));
        grid.appendChild(cardDiv);
    });
    
    matchedPairs = 0;
    moves = 0;
    document.getElementById('memoryMoves').textContent = moves;
    document.getElementById('memoryPairs').textContent = matchedPairs;
}

function flipCard(index, element) {
    if (flippedCards.length >= 2 || memoryCards[index].matched) return;
    
    element.textContent = memoryCards[index].emoji;
    element.classList.add('flipped');
    flippedCards.push({ index, element });
    
    if (flippedCards.length === 2) {
        moves++;
        document.getElementById('memoryMoves').textContent = moves;
        checkMatch();
    }
}

function checkMatch() {
    const [card1, card2] = flippedCards;
    
    if (memoryCards[card1.index].emoji === memoryCards[card2.index].emoji) {
        // Match!
        card1.element.classList.add('matched');
        card2.element.classList.add('matched');
        memoryCards[card1.index].matched = true;
        memoryCards[card2.index].matched = true;
        matchedPairs++;
        document.getElementById('memoryPairs').textContent = matchedPairs;
        flippedCards = [];
        
        playSound('win');
        incrementCombo();
        
        if (matchedPairs === 8) {
            setTimeout(() => {
                alert('🎉 CHIẾN THẮNG! Bạn đã tìm được tất cả các cặp!');
                for (let i = 0; i < 10; i++) {
                    setTimeout(() => createFirework(), i * 100);
                }
            }, 500);
        }
    } else {
        // No match
        setTimeout(() => {
            card1.element.textContent = '?';
            card2.element.textContent = '?';
            card1.element.classList.remove('flipped');
            card2.element.classList.remove('flipped');
            flippedCards = [];
        }, 1000);
    }
}

document.getElementById('memoryReset').addEventListener('click', initMemoryGame);

// ============================================
// ADVANCED FIREWORKS LAUNCHER
// ============================================
function initFireworksLauncher() {
    const canvas = document.getElementById('fireworksCanvas');
    const ctx = canvas.getContext('2d');
    
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    
    const fireworks = [];
    
    class AdvancedFirework {
        constructor(x, y, type) {
            this.x = x;
            this.y = y;
            this.type = type;
            this.particles = [];
            this.exploded = false;
            this.vy = -8;
            this.gravity = 0.1;
            
            this.createParticles();
        }
        
        createParticles() {
            const count = this.type === 'burst' ? 100 : this.type === 'cascade' ? 50 : 40;
            const colors = ['#ff0000', '#00ff00', '#0000ff', '#ffff00', '#ff00ff', '#00ffff', '#ffffff'];
            
            for (let i = 0; i < count; i++) {
                const angle = (Math.PI * 2 * i) / count;
                const velocity = this.type === 'burst' ? 5 + Math.random() * 3 : 3 + Math.random() * 2;
                
                this.particles.push({
                    x: this.x,
                    y: this.y,
                    vx: Math.cos(angle) * velocity,
                    vy: Math.sin(angle) * velocity,
                    color: colors[Math.floor(Math.random() * colors.length)],
                    life: 1,
                    decay: this.type === 'cascade' ? 0.005 : 0.01
                });
            }
        }
        
        update() {
            if (!this.exploded) {
                this.y += this.vy;
                this.vy += this.gravity;
                
                if (this.vy >= 0) {
                    this.exploded = true;
                }
            } else {
                this.particles.forEach(p => {
                    p.x += p.vx;
                    p.y += p.vy;
                    p.vy += 0.1; // Gravity
                    p.life -= p.decay;
                });
                
                this.particles = this.particles.filter(p => p.life > 0);
            }
        }
        
        draw(ctx) {
            if (!this.exploded) {
                ctx.beginPath();
                ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
                ctx.fillStyle = '#ffffff';
                ctx.fill();
            } else {
                this.particles.forEach(p => {
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
                    ctx.fillStyle = p.color;
                    ctx.globalAlpha = p.life;
                    ctx.fill();
                    ctx.globalAlpha = 1;
                });
            }
        }
        
        isDead() {
            return this.exploded && this.particles.length === 0;
        }
    }
    
    function animate() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        fireworks.forEach((fw, index) => {
            fw.update();
            fw.draw(ctx);
            
            if (fw.isDead()) {
                fireworks.splice(index, 1);
            }
        });
        
        requestAnimationFrame(animate);
    }
    
    animate();
    
    // Launcher buttons
    document.querySelectorAll('.launcher-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const type = btn.dataset.type;
            
            if (type === 'finale') {
                for (let i = 0; i < 20; i++) {
                    setTimeout(() => {
                        const x = Math.random() * canvas.width;
                        fireworks.push(new AdvancedFirework(x, canvas.height, 'burst'));
                    }, i * 100);
                }
            } else {
                const x = Math.random() * canvas.width;
                fireworks.push(new AdvancedFirework(x, canvas.height, type));
            }
            
            playSound('spin');
            incrementCombo();
        });
    });
    
    // Click to launch
    canvas.addEventListener('click', (e) => {
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        fireworks.push(new AdvancedFirework(x, canvas.height, 'single'));
        incrementCombo();
    });
}

// ============================================
// INITIALIZE NEW FEATURES
// ============================================
startBtn.addEventListener('click', () => {
    setTimeout(() => {
        loadQuiz();
        initMemoryGame();
        initFireworksLauncher();
    }, 1000);
});

// ============================================
// AI CHATBOT
// ============================================
const chatResponses = {
    'xin chào': 'Chào Bảo Hân & Minh! Hôm nay các bạn thế nào? 😊',
    'hello': 'Hello Bảo Hân & Minh! Chúc mừng ngày 19/11! 🎉',
    'bạn là ai': 'Tôi là trợ lý ảo của Bảo Hân & Minh, được tạo ra để chúc mừng ngày đặc biệt này! 🤖',
    'cảm ơn': 'Không có gì! Bảo Hân & Minh xứng đáng nhận được điều tốt nhất! 💪',
    'tuyệt vời': 'Đúng vậy! Bảo Hân & Minh là những người tuyệt vời nhất! 🌟',
    'ngày 19/11': 'Ngày Quốc tế Nam giới - một ngày để tôn vinh những người đàn ông tuyệt vời như Bảo Hân & Minh! 👑',
    'bảo hân': 'Bảo Hân & Minh là những huyền thoại! Mạnh mẽ, quyết tâm và luôn tỏa sáng! ⭐',
    'minh': 'Bảo Hân & Minh là những huyền thoại! Mạnh mẽ, quyết tâm và luôn tỏa sáng! ⭐',
    'default': 'Thật thú vị! Hãy tiếp tục khám phá trang web này nhé! 🚀'
};

document.getElementById('chatSend').addEventListener('click', sendMessage);
document.getElementById('chatInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

function sendMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (!message) return;
    
    addChatMessage(message, 'user');
    input.value = '';
    
    setTimeout(() => {
        const response = getBotResponse(message);
        addChatMessage(response, 'bot');
    }, 500);
}

function addChatMessage(text, sender) {
    const messagesContainer = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `chat-message ${sender}`;
    messageDiv.textContent = text;
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function getBotResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    for (const [key, response] of Object.entries(chatResponses)) {
        if (lowerMessage.includes(key)) {
            return response;
        }
    }
    
    return chatResponses.default;
}

// ============================================
// SNAKE GAME
// ============================================
let snakeGame = null;

document.getElementById('snakeStart').addEventListener('click', startSnakeGame);

function startSnakeGame() {
    const canvas = document.getElementById('snakeCanvas');
    const ctx = canvas.getContext('2d');
    const gridSize = 20;
    const tileCount = canvas.width / gridSize;
    
    let snake = [{ x: 10, y: 10 }];
    let food = { x: 15, y: 15 };
    let dx = 0;
    let dy = 0;
    let score = 0;
    
    if (snakeGame) clearInterval(snakeGame);
    
    document.addEventListener('keydown', changeDirection);
    
    function changeDirection(e) {
        const key = e.key;
        if (key === 'ArrowLeft' && dx === 0) { dx = -1; dy = 0; }
        if (key === 'ArrowRight' && dx === 0) { dx = 1; dy = 0; }
        if (key === 'ArrowUp' && dy === 0) { dx = 0; dy = -1; }
        if (key === 'ArrowDown' && dy === 0) { dx = 0; dy = 1; }
    }
    
    function gameLoop() {
        // Move snake
        const head = { x: snake[0].x + dx, y: snake[0].y + dy };
        
        // Check collision with walls
        if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount) {
            clearInterval(snakeGame);
            alert(`Game Over! Điểm: ${score}`);
            return;
        }
        
        // Check collision with self
        if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
            clearInterval(snakeGame);
            alert(`Game Over! Điểm: ${score}`);
            return;
        }
        
        snake.unshift(head);
        
        // Check if ate food
        if (head.x === food.x && head.y === food.y) {
            score += 10;
            document.getElementById('snakeScore').textContent = score;
            food = {
                x: Math.floor(Math.random() * tileCount),
                y: Math.floor(Math.random() * tileCount)
            };
            playSound('win');
            incrementCombo();
        } else {
            snake.pop();
        }
        
        // Draw
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw snake
        ctx.fillStyle = '#00ff00';
        snake.forEach(segment => {
            ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 2, gridSize - 2);
        });
        
        // Draw food
        ctx.fillStyle = '#ff0000';
        ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize - 2, gridSize - 2);
    }
    
    snakeGame = setInterval(gameLoop, 100);
}

// ============================================
// MUSIC VISUALIZER
// ============================================
let audioContext = null;
let analyser = null;
let visualizerRunning = false;

document.getElementById('startVisualizer').addEventListener('click', toggleVisualizer);

function toggleVisualizer() {
    if (!visualizerRunning) {
        startVisualizer();
    } else {
        stopVisualizer();
    }
}

function startVisualizer() {
    const canvas = document.getElementById('visualizerCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
    analyser = audioContext.createAnalyser();
    analyser.fftSize = 256;
    
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(analyser);
    analyser.connect(audioContext.destination);
    
    oscillator.frequency.value = 440;
    gainNode.gain.value = 0.1;
    oscillator.start();
    
    visualizerRunning = true;
    document.getElementById('startVisualizer').textContent = '⏸️ Dừng Nhạc';
    
    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
    
    function draw() {
        if (!visualizerRunning) return;
        
        requestAnimationFrame(draw);
        analyser.getByteFrequencyData(dataArray);
        
        ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        const barWidth = (canvas.width / bufferLength) * 2.5;
        let x = 0;
        
        for (let i = 0; i < bufferLength; i++) {
            const barHeight = (dataArray[i] / 255) * canvas.height;
            
            const r = barHeight + 25 * (i / bufferLength);
            const g = 250 * (i / bufferLength);
            const b = 50;
            
            ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
            ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);
            
            x += barWidth + 1;
        }
    }
    
    draw();
}

function stopVisualizer() {
    visualizerRunning = false;
    if (audioContext) {
        audioContext.close();
        audioContext = null;
    }
    document.getElementById('startVisualizer').textContent = '🎵 Bật Nhạc';
}

// ============================================
// COUNTDOWN TIMER
// ============================================
let countdownInterval = null;

document.getElementById('setCountdown').addEventListener('click', () => {
    const dateInput = document.getElementById('countdownDate').value;
    if (!dateInput) {
        alert('Vui lòng chọn ngày mục tiêu!');
        return;
    }
    
    const targetDate = new Date(dateInput).getTime();
    
    if (countdownInterval) clearInterval(countdownInterval);
    
    countdownInterval = setInterval(() => {
        const now = new Date().getTime();
        const distance = targetDate - now;
        
        if (distance < 0) {
            clearInterval(countdownInterval);
            alert('🎉 ĐÃ ĐẾN NGÀY MỤC TIÊU! 🎉');
            for (let i = 0; i < 30; i++) {
                setTimeout(() => createFirework(), i * 100);
            }
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('countDays').textContent = days;
        document.getElementById('countHours').textContent = hours;
        document.getElementById('countMinutes').textContent = minutes;
        document.getElementById('countSeconds').textContent = seconds;
    }, 1000);
});

// ============================================
// VIRTUAL PET
// ============================================
let petStats = {
    hunger: 100,
    happiness: 100,
    energy: 100
};

const petMoods = {
    happy: '😊',
    sad: '😢',
    tired: '😴',
    hungry: '😋',
    excited: '🤩'
};

function updatePetStats() {
    document.getElementById('hungerBar').style.width = petStats.hunger + '%';
    document.getElementById('happyBar').style.width = petStats.happiness + '%';
    document.getElementById('energyBar').style.width = petStats.energy + '%';
    
    // Update mood
    let mood = 'happy';
    if (petStats.hunger < 30) mood = 'hungry';
    else if (petStats.happiness < 30) mood = 'sad';
    else if (petStats.energy < 30) mood = 'tired';
    else if (petStats.happiness > 80 && petStats.energy > 80) mood = 'excited';
    
    document.getElementById('petMood').textContent = petMoods[mood];
}

document.querySelectorAll('.pet-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const action = btn.dataset.action;
        
        switch(action) {
            case 'feed':
                petStats.hunger = Math.min(100, petStats.hunger + 30);
                petStats.energy = Math.max(0, petStats.energy - 5);
                break;
            case 'play':
                petStats.happiness = Math.min(100, petStats.happiness + 30);
                petStats.energy = Math.max(0, petStats.energy - 20);
                petStats.hunger = Math.max(0, petStats.hunger - 10);
                break;
            case 'sleep':
                petStats.energy = Math.min(100, petStats.energy + 40);
                petStats.hunger = Math.max(0, petStats.hunger - 15);
                break;
            case 'train':
                petStats.happiness = Math.min(100, petStats.happiness + 20);
                petStats.energy = Math.max(0, petStats.energy - 30);
                petStats.hunger = Math.max(0, petStats.hunger - 20);
                break;
        }
        
        updatePetStats();
        incrementCombo();
        playSound('achievement');
    });
});

// Pet stats decay over time
setInterval(() => {
    petStats.hunger = Math.max(0, petStats.hunger - 1);
    petStats.happiness = Math.max(0, petStats.happiness - 0.5);
    petStats.energy = Math.max(0, petStats.energy - 0.5);
    updatePetStats();
}, 5000);

updatePetStats();

// ============================================
// FLOATING ACTION BUTTON
// ============================================
const fabMain = document.getElementById('fabMain');
const fabMenu = document.getElementById('fabMenu');

fabMain.addEventListener('click', () => {
    fabMenu.classList.toggle('active');
});

document.querySelectorAll('.fab-item').forEach(item => {
    item.addEventListener('click', () => {
        const action = item.dataset.action;
        
        switch(action) {
            case 'fireworks':
                for (let i = 0; i < 10; i++) {
                    setTimeout(() => createFirework(), i * 200);
                }
                break;
            case 'confetti':
                for (let i = 0; i < 50; i++) {
                    setTimeout(() => createConfetti(), i * 30);
                }
                break;
            case 'achievement':
                showAchievement();
                break;
            case 'surprise':
                triggerSurprise();
                break;
        }
        
        fabMenu.classList.remove('active');
        incrementCombo();
    });
});

function triggerSurprise() {
    alert('🎁 SURPRISE! Bảo Hân & Minh nhận được 1000 điểm bonus! 🎁');
    
    // Rainbow effect
    document.body.style.animation = 'holographicShift 1s ease infinite';
    setTimeout(() => {
        document.body.style.animation = '';
    }, 3000);
    
    // Massive celebration
    for (let i = 0; i < 20; i++) {
        setTimeout(() => {
            createFirework();
            createConfetti();
        }, i * 100);
    }
}

// ============================================
// SCREEN SHAKE TOGGLE
// ============================================
const shakeToggle = document.getElementById('shakeToggle');
let shakeEnabled = false;

shakeToggle.addEventListener('click', () => {
    shakeEnabled = !shakeEnabled;
    shakeToggle.classList.toggle('active');
    
    if (shakeEnabled) {
        document.body.classList.add('shake');
        setTimeout(() => {
            document.body.classList.remove('shake');
        }, 500);
    }
});

// Shake on certain events
function triggerShake() {
    if (shakeEnabled) {
        document.body.classList.add('shake');
        setTimeout(() => {
            document.body.classList.remove('shake');
        }, 500);
    }
}

// Add shake to combo rewards
const originalTriggerComboReward = triggerComboReward;
triggerComboReward = function() {
    originalTriggerComboReward();
    triggerShake();
};

// ============================================
// WELCOME MESSAGE
// ============================================
setTimeout(() => {
    if (mainContent.classList.contains('active')) {
        addChatMessage('Xin chào Bảo Hân & Minh! Chào mừng đến với trải nghiệm đặc biệt! 🎉', 'bot');
    }
}, 2000);

console.log('%c🎉 CHÚC MỪNG BẢO HÂN & MINH! 🎉', 'font-size: 30px; color: #667eea; font-weight: bold;');
console.log('%cBạn đã khám phá được console! Đây là một Easter Egg! 🎁', 'font-size: 16px; color: #00fff9;');
console.log('%cGõ: celebrate() để xem điều kỳ diệu!', 'font-size: 14px; color: #f093fb;');

window.celebrate = function() {
    alert('🎊 BẠN ĐÃ TÌM RA EASTER EGG TRONG CONSOLE! 🎊');
    for (let i = 0; i < 50; i++) {
        setTimeout(() => {
            createFirework();
            createConfetti();
        }, i * 50);
    }
};
