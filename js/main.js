// Initialize AOS
AOS.init({
    duration: 800,
    once: true,
    offset: 100
});

// Loader Logic
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.classList.add('loader-hidden');
    }, 800); // Smooth delay
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const nav = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        nav.classList.add('shadow-sm');
        nav.style.background = 'rgba(5, 5, 5, 0.95)';
    } else {
        nav.classList.remove('shadow-sm');
        nav.style.background = 'rgba(5, 5, 5, 0.8)';
    }
});

// Hero Canvas Animation
const canvas = document.getElementById('heroCanvas');
const ctx = canvas.getContext('2d');

let width, height;
let particles = [];

function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}

class Particle {
    constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2 + 1;
        this.color = `rgba(59, 130, 246, ${Math.random() * 0.5})`; // Blueish
    }

    update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
}

function initParticles() {
    particles = [];
    const particleCount = Math.min(window.innerWidth / 10, 100); // Responsive count
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
}

function animate() {
    ctx.clearRect(0, 0, width, height);

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.update();
        p1.draw();

        for (let j = i + 1; j < particles.length; j++) {
            const p2 = particles[j];
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 150) {
                ctx.beginPath();
                ctx.strokeStyle = `rgba(59, 130, 246, ${0.1 - distance / 1500})`;
                ctx.lineWidth = 1;
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.stroke();
            }
        }
    }
    requestAnimationFrame(animate);
}

window.addEventListener('resize', () => {
    resize();
    initParticles();
});

resize();
initParticles();
animate();

// Quran Quote Logic
const quotes = [
    { text: "Maka sesungguhnya bersama kesulitan ada kemudahan.", source: "QS. Al-Insyirah: 5" },
    { text: "Dan Dia mendapatimu sebagai seorang yang bingung, lalu Dia memberikan petunjuk.", source: "QS. Ad-Dhuha: 7" },
    { text: "Ingatlah, hanya dengan mengingati Allah-lah hati menjadi tenteram.", source: "QS. Ar-Ra'd: 28" },
    { text: "Allah tidak membebani seseorang melainkan sesuai dengan kesanggupannya.", source: "QS. Al-Baqarah: 286" },
    { text: "Dan bersabarlah kamu, sesungguhnya janji Allah adalah benar.", source: "QS. Ar-Rum: 60" }
];

function updateDailyQuote() {
    const quoteElement = document.getElementById('dailyAyah');
    const sourceElement = quoteElement.nextElementSibling;

    // Simple random for demo, in real app use date-based index
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

    quoteElement.innerText = `"${randomQuote.text}"`;
    sourceElement.innerText = randomQuote.source;
}

// Update on load
updateDailyQuote();

// Feature Functions
function toggleDzikir() {
    const modal = new bootstrap.Modal(document.getElementById('dzikirModal'));
    modal.show();
}

function openQuran() {
    window.open('https://quran.com', '_blank');
}

function askUstadz() {
    const message = "Assalamualaikum Ustadz, saya ingin bertanya...";
    const phone = "6281234567890"; // Replace with actual number
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
}

function copyRekening() {
    navigator.clipboard.writeText("1234567890");
    alert("Nomor rekening berhasil disalin!");
}

async function downloadSchedule() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    // Title
    doc.setFontSize(22);
    doc.setTextColor(59, 130, 246); // Primary Blue
    doc.text("Jadwal Kajian Project Dakwah", 20, 20);

    // Line
    doc.setLineWidth(0.5);
    doc.setDrawColor(200, 200, 200);
    doc.line(20, 25, 190, 25);

    // Content
    doc.setFontSize(14);
    doc.setTextColor(0, 0, 0);

    const events = [
        {
            title: "Kajian Kitab Tauhid",
            date: "02 Desember",
            time: "19:30 WIB (Ba'da Isya)",
            location: "Masjid Al-Hikmah"
        },
        {
            title: "Tadabbur Al-Quran",
            date: "05 Desember",
            time: "05:00 WIB (Ba'da Subuh)",
            location: "Zoom Meeting"
        },
        {
            title: "Fiqih Muamalah Dasar",
            date: "07 Desember",
            time: "09:00 WIB",
            location: "Aula Project Dakwah"
        }
    ];

    let y = 40;

    events.forEach((event, index) => {
        doc.setFont("helvetica", "bold");
        doc.text(`${index + 1}. ${event.title}`, 20, y);

        doc.setFont("helvetica", "normal");
        doc.setFontSize(12);
        doc.setTextColor(80, 80, 80);
        doc.text(`   Tanggal: ${event.date}`, 20, y + 7);
        doc.text(`   Waktu: ${event.time}`, 20, y + 14);
        doc.text(`   Tempat: ${event.location}`, 20, y + 21);

        y += 35;
        doc.setFontSize(14);
        doc.setTextColor(0, 0, 0);
    });

    // Footer
    doc.setFontSize(10);
    doc.setTextColor(150, 150, 150);
    doc.text("Project Dakwah - Menebar Hikmah", 20, 280);
    doc.text("www.projectdakwah.id", 150, 280);

    doc.save("Jadwal_Kajian_Project_Dakwah.pdf");
}
