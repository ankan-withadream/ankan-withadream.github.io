// Mobile nav toggle
const hamburger = document.querySelector(".hamburger");
const mobileMenu = document.querySelector(".mobile-menu");
if (hamburger && mobileMenu) {
  hamburger.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");
    hamburger.setAttribute("aria-expanded", mobileMenu.classList.contains("open"));
  });
  mobileMenu.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => mobileMenu.classList.remove("open"));
  });
}

// Smooth scroll for anchor links (enhance native)
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const id = link.getAttribute("href");
    if (id && id.length > 1) {
      const target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  });
});

// Fade-in on scroll
const fadeEls = document.querySelectorAll(".fade-in");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  fadeEls.forEach((el) => io.observe(el));
} else {
  fadeEls.forEach((el) => el.classList.add("visible"));
}

// Active nav link highlighting
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-links a");
const setActive = () => {
  let current = "";
  sections.forEach((sec) => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) current = sec.id;
  });
  navLinks.forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + current);
  });
};
window.addEventListener("scroll", setActive, { passive: true });
setActive();

// Formspree form submission
const form = document.querySelector(".contact-form");
const statusEl = document.querySelector(".form-status");
if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.textContent = "Sending...";
    btn.disabled = true;
    statusEl.className = "form-status";
    statusEl.style.display = "none";
    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        statusEl.textContent = "Thanks! Your message has been sent. I'll get back to you soon.";
        statusEl.className = "form-status success";
        form.reset();
      } else {
        const data = await res.json().catch(() => ({}));
        statusEl.textContent = data.error || "Something went wrong. Please try again or email me directly.";
        statusEl.className = "form-status error";
      }
    } catch (err) {
      statusEl.textContent = "Network error. Please try again or email me directly.";
      statusEl.className = "form-status error";
    } finally {
      btn.textContent = original;
      btn.disabled = false;
    }
  });
}
