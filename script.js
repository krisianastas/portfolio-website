const year = document.querySelector("#year");
if (year) {
  year.textContent = new Date().getFullYear();
}

const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
const navLinks = document.querySelectorAll(".nav a");
const themeToggle = document.querySelector(".theme-toggle");
const root = document.documentElement;
const scrollThumb = document.querySelector(".scroll-thumb");

if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    nav.classList.toggle("is-open");
  });
}

const updateScrollIndicator = () => {
  if (!scrollThumb) {
    return;
  }

  const scrollTop = window.scrollY;
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? scrollTop / maxScroll : 0;
  const trackHeight = scrollThumb.parentElement
    ? scrollThumb.parentElement.clientHeight
    : 0;
  const thumbHeight = scrollThumb.clientHeight;
  const maxTranslate = Math.max(trackHeight - thumbHeight, 0);

  scrollThumb.style.transform = `translateY(${progress * maxTranslate}px)`;
};

const brandButton = document.querySelector(".brand");
if (brandButton) {
  brandButton.addEventListener("click", () => {
    if (window.location.hash) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

const prefersLight = window.matchMedia("(prefers-color-scheme: light)");

const applyTheme = (theme) => {
  if (!root) {
    return;
  }
  root.setAttribute("data-theme", theme);
  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", theme === "light" ? "true" : "false");
  }
};

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "light" || savedTheme === "dark") {
  applyTheme(savedTheme);
} else {
  applyTheme(prefersLight.matches ? "light" : "dark");
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    localStorage.setItem("theme", nextTheme);
    applyTheme(nextTheme);
  });
}

if (nav && navLinks.length > 0) {
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
    });
  });
}

document.addEventListener("click", (event) => {
  if (!nav || !navToggle) {
    return;
  }

  if (!nav.contains(event.target) && !navToggle.contains(event.target)) {
    nav.classList.remove("is-open");
  }
});

const header = document.querySelector(".site-header");
let lastScrollY = window.scrollY;
let wasAtTop = window.scrollY === 0;

if (header) {
  const headerItems = header.querySelectorAll(
    ".brand, .nav a, .theme-toggle, .nav-toggle"
  );
  headerItems.forEach((item, index) => {
    item.style.setProperty("--stagger", `${index * 90}ms`);
  });

  window.addEventListener("scroll", () => {
    updateScrollIndicator();
    const currentScrollY = window.scrollY;
    const isAtTop = currentScrollY <= 40;
    header.classList.toggle("is-hidden", !isAtTop);
    header.classList.toggle("is-transparent", !isAtTop);
    if (isAtTop && !wasAtTop) {
      header.classList.remove("is-at-top");
      requestAnimationFrame(() => header.classList.add("is-at-top"));
    }

    if (isAtTop && wasAtTop === false) {
      wasAtTop = true;
    } else if (!isAtTop) {
      wasAtTop = false;
      header.classList.remove("is-at-top");
    }
    lastScrollY = currentScrollY;
  });
}

window.addEventListener("resize", updateScrollIndicator);
updateScrollIndicator();

const reveals = document.querySelectorAll(".reveal");
if (reveals.length > 0) {
  reveals.forEach((section) => {
    section.querySelectorAll(":scope > *").forEach((child, index) => {
      child.style.setProperty("--stagger", index);
    });
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        entry.target.classList.toggle("is-visible", entry.isIntersecting);
      });
    },
    { threshold: 0.2 }
  );

  reveals.forEach((section) => observer.observe(section));
}
