


  //////////3

    // Hero Section Animation on Load
  window.addEventListener('load', () => {
    const heroImage = document.getElementById('heroImage').children[0];
    const heroTitle = document.getElementById('heroTitle');
    const heroText = document.getElementById('heroText');
    const heroButtons = document.getElementById('heroButtons');

    setTimeout(() => {
      heroImage.classList.remove('opacity-0', 'translate-y-[-50px]');
      heroTitle.classList.remove('opacity-0', 'translate-y-[-20px]');
      heroText.classList.remove('opacity-0', 'translate-y-[-20px]');
      heroButtons.classList.remove('opacity-0', 'translate-y-[-20px]');
    }, 100); // small delay to trigger transition
  });

  // //////////////////4


      
  AOS.init({ duration: 800, easing: 'ease-in-out', once: true });

  // Theme toggle
  const toggle = document.getElementById('modeToggle');
  const icon = document.getElementById('icon');
  toggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    icon.textContent = document.documentElement.classList.contains('dark') ? '☀' : '🌙';
  });

  // Mobile Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  menuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  // Projects Data
  const projects = [
    { title: "MagicalEgypt", link: "https://me-nna5755.github.io/progect1/", img: "img/mm3.png" },
    { title: "SunnySpain", link: "https://me-nna5755.github.io/project2/", img: "img/mm4.png" },
    { title: "AromaLuxe", link: "https://me-nna5755.github.io/project3/", img: "img/mm1.png" },
    { title: "TastyHup", link: "https://me-nna5755.github.io/project4/", img: "img/mm9.png" },
    { title: "TurKishVibes", link: "https://me-nna5755.github.io/project5/", img: "img/mm6.png" },
    { title: "Food Truk", link: "https://me-nna5755.github.io/project6/ ", img: "img/mm11.png" },
    { title: "Landing Page", link: "https://github.com/project7", img: "img/mm7.png" },
    { title: "Travel Website", link: "https://github.com/project8", img: "img/mm10.png" }
  ];

  // Render Projects
  document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('projects-grid');
    projects.forEach((p, i) => {
      const card = document.createElement('div');
      card.className = "project-card bg-lightCard dark:bg-darkCard rounded-lg shadow hover:scale-105 transition";
      card.setAttribute('data-aos', 'zoom-in');
      card.setAttribute('data-aos-delay', i*100);
      card.innerHTML = `
        <img src="${p.img}" alt="${p.title}" class="w-full h-40 object-cover">
        <div class="project-overlay">
          <a href="${p.link}" target="_blank" class="bg-primary px-3 py-2 rounded shadow hover:bg-blue-700 transition">View Project</a>
        </div>
        <div class="p-4">
          <h4 class="font-semibold mb-2">${p.title}</h4>
        </div>
      `;
      grid.appendChild(card);
    });
  });