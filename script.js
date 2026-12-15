const projectsToggle = document.getElementById("projects-toggle");
const collapsibleProjects = document.querySelectorAll(".project-row.is-collapsed");

if (projectsToggle && collapsibleProjects.length) {
  projectsToggle.addEventListener("click", () => {
    const isExpanded = projectsToggle.getAttribute("aria-expanded") === "true";

    collapsibleProjects.forEach((project) => {
      project.classList.toggle("is-collapsed", isExpanded);
    });

    projectsToggle.setAttribute("aria-expanded", String(!isExpanded));
    projectsToggle.textContent = isExpanded ? "Show more" : "Show less";
  });
}

const burgerBtn = document.getElementById("burger-btn");
const mainNav = document.getElementById("main-nav");

if (burgerBtn && mainNav) {
  burgerBtn.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    burgerBtn.classList.toggle("collapsed", !isOpen);
    burgerBtn.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("is-open");
      burgerBtn.classList.add("collapsed");
      burgerBtn.setAttribute("aria-expanded", "false");
    });
  });
}

// Reveal content once; leave everything readable without JavaScript.
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
if (!motionPreference.matches && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.remove('reveal-pending');
      entry.target.classList.add('reveal-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.section-heading, .info-card, .security-project-card, .education-card, .project-showcase, .contact-panel').forEach((element) => {
    element.classList.add('reveal-pending');
    revealObserver.observe(element);
  });
  motionPreference.addEventListener('change', () => {
    if (motionPreference.matches) {
      document.querySelectorAll('.reveal-pending').forEach((element) => element.classList.remove('reveal-pending'));
      revealObserver.disconnect();
    }
  });
}

const progressBar = document.querySelector('.reading-progress');
let scrollQueued = false;
function updateProgress() {
  const distance = document.documentElement.scrollHeight - window.innerHeight;
  if (progressBar) progressBar.style.transform = `scaleX(${distance > 0 ? window.scrollY / distance : 0})`;
  scrollQueued = false;
}
window.addEventListener('scroll', () => {
  if (!scrollQueued) {
    scrollQueued = true;
    window.requestAnimationFrame(updateProgress);
  }
}, { passive: true });
window.addEventListener('resize', updateProgress);
updateProgress();

if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      document.querySelectorAll('.nav-link[href^="#"]').forEach((link) => {
        const active = link.hash === `#${entry.target.id}`;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-15% 0px -60% 0px' });
  document.querySelectorAll('section[id]').forEach((section) => sectionObserver.observe(section));
}

if (burgerBtn && mainNav) {
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mainNav.classList.contains('is-open')) {
      mainNav.classList.remove('is-open');
      burgerBtn.classList.add('collapsed');
      burgerBtn.setAttribute('aria-expanded', 'false');
      burgerBtn.focus();
    }
  });
}
