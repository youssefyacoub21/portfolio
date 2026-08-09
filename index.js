// قائمة المسميات الوظيفية والألوان المخصصة
const titlesData = [
    { text: "Front-End Developer", color: "#38bdf8" },
    { text: "Full Stack Developer", color: "#f5f0eb" },
    { text: "Web Designer", color: "#60a5fa" },
    { text: "UI/UX Enthusiast", color: "#60a5fa" },
    { text: "Zero to Hero Creator", color: "#f5f0eb" }
];

let titleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const typewriterElement = document.getElementById("typewriter-text");
    if (!typewriterElement) return;

    const currentGoal = titlesData[titleIndex];
    const fullText = currentGoal.text;

    typewriterElement.style.color = currentGoal.color;
    typewriterElement.style.textShadow = `0 0 12px ${currentGoal.color}88`;

    if (isDeleting) {
        typewriterElement.textContent = fullText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typewriterElement.textContent = fullText.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === fullText.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % titlesData.length;
        typeSpeed = 500;
    }

    setTimeout(typeEffect, typeSpeed);
}

// إنشاء خلفية تساقط النجوم/الثلج
function createSnowfall() {
    const container = document.querySelector('.snowflake-bg');
    if (!container) return;

    const numberOfSnowflakes = 120; 

    for (let i = 0; i < numberOfSnowflakes; i++) {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        snowflake.innerHTML = '&#10052;';

        snowflake.style.left = (Math.random() * 120 - 10) + 'vw'; 
        snowflake.style.fontSize = (Math.random() * 14 + 8) + 'px';
        snowflake.style.opacity = Math.random() * 0.3 + 0.1;
        
        snowflake.style.animationDuration = (Math.random() * 2.5 + 1.2) + 's';
        snowflake.style.animationDelay = (Math.random() * 4) + 's';

        container.appendChild(snowflake);
    }
}

// إضافة ظلال للهيدر عند التمرير
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (header) {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
        } else {
            header.style.boxShadow = 'none';
        }
    }
});

// بدء الوظائف بعد جاهزية الـ DOM
document.addEventListener("DOMContentLoaded", () => {
    typeEffect();
    createSnowfall();
});