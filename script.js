// Mobile Navigation
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");

hamburger.addEventListener("click", () => {
  navMenu.classList.toggle("active");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("active");
  });
});

// Smooth Scroll with Offset
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      const offset = 80;
      const targetPosition = target.offsetTop - offset;
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  });
});

// Active Navigation Link on Scroll
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section");
  const scrollPos = window.scrollY + 100;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute("id");

    if (scrollPos >= top && scrollPos < top + height) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${id}`) {
          link.classList.add("active");
        }
      });
    }
  });
});

// Counter Animation for Stats
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);

  const timer = setInterval(() => {
    start += increment;
    if (start >= target) {
      element.textContent = target + "+";
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(start) + "+";
    }
  }, 16);
}

// Intersection Observer for Animations
const observerOptions = {
  threshold: 0.2,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe elements
document
  .querySelectorAll(
    ".skill-card, .project-card, .certification-card, .highlight-item"
  )
  .forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.6s ease-out, transform 0.6s ease-out";
    observer.observe(el);
  });

// Projects Data
// Ganti data ini dengan project Anda sendiri
const projects = [
  {
    title: "Cakra - Data Analyst Portfolio",
    category: "Business Analytics",
    description:
      "Comprehensive portfolio showcasing data analysis projects, technical skills, and professional experience in data analytics.",
    tags: ["Python", "SQL", "Looker Studio", "BigQuery"],
    pdfPath: "projects/cakra-data-analyst-portfolio.pdf",
    gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },
  {
    title: "Analisa Churn Pelanggan Netflix",
    category: "Customer Analytics",
    description:
      "Comprehensive churn analysis of Netflix customers, identifying key factors and patterns affecting customer retention and providing actionable recommendations.",
    tags: ["Python", "Pandas", "Data Visualization", "Churn Analysis"],
    pdfPath: "projects/analisa-churn-netflix.pdf",
    gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
  },
];

// Certifications Data
// Ganti data ini dengan sertifikat Anda sendiri
const certifications = [
  {
    title: "CFT Certificate - Cakra Wangsa May Ahmad Widodo",
    issuer: "Professional Certification",
    date: "2024",
    pdfPath: "certifications/cakra-wangsa-cft-certificate.pdf",
  },
  {
    title: "Data Classification and Summarization Using IBM Granite",
    issuer: "IBM",
    date: "2024",
    pdfPath: "certifications/ibm-granite-certificate.pdf",
  },
];

// Render Projects
function renderProjects() {
  const projectsGrid = document.getElementById("projectsGrid");
  projectsGrid.innerHTML = "";

  projects.forEach((project, index) => {
    const projectCard = document.createElement("div");
    projectCard.className = "project-card";
    projectCard.innerHTML = `
            <div class="project-thumbnail" style="background: ${
              project.gradient
            }">
                <i class="fas fa-chart-line"></i>
            </div>
            <div class="project-info">
                <span class="project-category">${project.category}</span>
                <h3>${project.title}</h3>
                <p>${project.description}</p>
                <div class="project-tags">
                    ${project.tags
                      .map((tag) => `<span class="tag">${tag}</span>`)
                      .join("")}
                </div>
                <a href="#" class="project-link" onclick="openPDF('${
                  project.pdfPath
                }'); return false;">
                    View Analysis <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        `;
    projectsGrid.appendChild(projectCard);
  });

  // Update counter
  document.getElementById("projectCount").textContent = projects.length + "+";
}

// Render Certifications
function renderCertifications() {
  const certificationsGrid = document.getElementById("certificationsGrid");
  certificationsGrid.innerHTML = "";

  certifications.forEach((cert, index) => {
    const certCard = document.createElement("div");
    certCard.className = "certification-card";
    certCard.innerHTML = `
            <div class="cert-icon">
                <i class="fas fa-certificate"></i>
            </div>
            <h3>${cert.title}</h3>
            <p class="cert-issuer">${cert.issuer}</p>
            <p class="cert-date">${cert.date}</p>
            <a href="#" class="cert-link" onclick="openPDF('${cert.pdfPath}'); return false;">
                View Certificate <i class="fas fa-external-link-alt"></i>
            </a>
        `;
    certificationsGrid.appendChild(certCard);
  });

  // Update counter
  document.getElementById("certCount").textContent =
    certifications.length + "+";
}

// PDF Modal Functions
function openPDF(pdfPath) {
  const modal = document.getElementById("pdfModal");
  const container = document.querySelector(".pdf-viewer-container");

  // Display download and preview options
  container.innerHTML = `
        <div class="pdf-options-container">
            <div class="pdf-icon-wrapper">
                <i class="fas fa-file-pdf"></i>
            </div>
            <h2>Document Ready to View</h2>
            <p class="pdf-description">Choose an option to view or download the PDF document</p>
            <div class="pdf-actions">
                <a href="${pdfPath}" target="_blank" class="btn btn-primary btn-large">
                    <i class="fas fa-external-link-alt"></i> Open in New Tab
                </a>
                <a href="${pdfPath}" download class="btn btn-secondary btn-large">
                    <i class="fas fa-download"></i> Download PDF
                </a>
            </div>
            <div class="pdf-embed-container">
                <iframe src="${pdfPath}#toolbar=1&navpanes=1&scrollbar=1" frameborder="0"></iframe>
            </div>
        </div>
    `;

  modal.style.display = "block";
  document.body.style.overflow = "hidden";
}

function closePDF() {
  const modal = document.getElementById("pdfModal");
  const container = document.querySelector(".pdf-viewer-container");

  modal.style.display = "none";
  container.innerHTML = "";
  document.body.style.overflow = "auto";
}

// Close modal on click
document.querySelector(".close-modal").addEventListener("click", closePDF);

window.addEventListener("click", (e) => {
  const modal = document.getElementById("pdfModal");
  if (e.target === modal) {
    closePDF();
  }
});

// Close modal on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closePDF();
  }
});

// Contact Form - Using Formspree (no need for custom handler)
// Form akan otomatis terkirim ke email cakrawangsawork@gmail.com
document.getElementById("contactForm").addEventListener("submit", function (e) {
  // Let the form submit naturally to Formspree
  // Formspree will redirect after submission
});

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  renderProjects();
  renderCertifications();

  // Animate counters when they come into view
  const statsSection = document.querySelector(".hero-stats");
  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const projectCounter = document.getElementById("projectCount");
          const certCounter = document.getElementById("certCount");

          if (projectCounter.textContent === "0") {
            setTimeout(() => {
              animateCounter(projectCounter, projects.length);
            }, 300);
          }

          if (certCounter.textContent === "0") {
            setTimeout(() => {
              animateCounter(certCounter, certifications.length);
            }, 500);
          }

          statsObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  if (statsSection) {
    statsObserver.observe(statsSection);
  }
});

// Parallax Effect on Scroll
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  const parallaxElements = document.querySelectorAll(".hero-content");

  parallaxElements.forEach((el) => {
    const speed = 0.5;
    el.style.transform = `translateY(${scrolled * speed}px)`;
  });
});
