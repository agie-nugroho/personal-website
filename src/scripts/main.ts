/* Theme toggle, header state, active nav link, mobile menu, scroll reveal and
   copy-email. Everything on the page is readable without JavaScript: the
   reveal styles only apply under the `.js` class set in BaseLayout. */

const root = document.documentElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

/* Theme ------------------------------------------------------------- */
const themeToggle = document.querySelector<HTMLButtonElement>("#theme-toggle");

function syncThemeState() {
  const isDark = root.classList.contains("dark");
  themeToggle?.setAttribute("aria-pressed", String(isDark));
  themeToggle?.setAttribute(
    "aria-label",
    isDark ? "Switch to light theme" : "Switch to dark theme",
  );
}

function applyTheme(dark: boolean) {
  root.classList.toggle("dark", dark);
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch {
    /* storage blocked: the theme just won't persist */
  }
  syncThemeState();
}

let fadeTimer = 0;

/* The switch animates even when the OS asks for reduced motion, but then it
   is a plain colour fade with nothing moving across the screen. */
themeToggle?.addEventListener("click", () => {
  const next = !root.classList.contains("dark");

  if (!document.startViewTransition) {
    root.classList.add("theme-fading");
    window.clearTimeout(fadeTimer);
    fadeTimer = window.setTimeout(() => root.classList.remove("theme-fading"), 550);
    applyTheme(next);
    return;
  }

  const transition = document.startViewTransition(() => applyTheme(next));
  transition.ready
    .then(() => {
      if (reduceMotion.matches) {
        root.animate(
          { opacity: [0, 1] },
          { duration: 450, easing: "ease", pseudoElement: "::view-transition-new(root)" },
        );
        return;
      }
      const box = themeToggle.getBoundingClientRect();
      const x = box.left + box.width / 2;
      const y = box.top + box.height / 2;
      const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        {
          duration: 700,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    })
    .catch(() => {
      /* transition skipped: the theme is already applied */
    });
});

syncThemeState();

/* Header + active section ------------------------------------------- */
const header = document.getElementById("site-header");
const navLinks = Array.from(
  document.querySelectorAll<HTMLAnchorElement>("[data-nav-link]"),
);
const sections = Array.from(
  document.querySelectorAll<HTMLElement>("section[data-section]"),
);
const toTop = document.querySelector<HTMLButtonElement>("[data-to-top]");
const toTopRing = document.querySelector<SVGCircleElement>("[data-to-top-ring]");
const parallax = document.querySelector<HTMLElement>("[data-parallax]");

function onScroll() {
  const y = window.scrollY;

  // Reading progress: the top line and the ring around the back-to-top button.
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? Math.min(y / scrollable, 1) : 0;
  root.style.setProperty("--progress", progress.toFixed(4));
  toTopRing?.style.setProperty("stroke-dashoffset", String(100 - progress * 100));
  toTop?.classList.toggle("is-visible", y > window.innerHeight * 0.8);

  // The hero photo moves a little slower than the page while it is on screen.
  if (parallax && !reduceMotion.matches && y < window.innerHeight * 1.2) {
    parallax.style.setProperty("--parallax", `${Math.min(y * 0.06, 18).toFixed(1)}px`);
  }

  // The header stays on screen; it only gains a background once scrolled.
  header?.classList.toggle("is-scrolled", y > 8);

  if (sections.length === 0) return;
  const marker = y + window.innerHeight * 0.3;
  let active = "";
  for (const section of sections) {
    if (section.offsetTop <= marker) active = section.id;
  }
  navLinks.forEach((link) => {
    if (link.dataset.navLink === active) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  });
}

let ticking = false;
window.addEventListener(
  "scroll",
  () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      onScroll();
      ticking = false;
    });
  },
  { passive: true },
);
onScroll();

/* Smooth scroll to sections ------------------------------------------ */
// Done in script rather than with CSS scroll-behavior, so every in-page link
// glides the same way, lands just below the fixed header, and works even when
// the browser's own smooth scrolling is switched off.
let scrollFrame = 0;

function smoothScrollTo(top: number) {
  cancelAnimationFrame(scrollFrame);
  const startY = window.scrollY;
  const distance = top - startY;
  if (Math.abs(distance) < 2) return;
  // Longer jumps take a little longer, within 500 to 1000 ms.
  const duration = Math.min(1000, Math.max(500, Math.abs(distance) * 0.35));
  const startTime = performance.now();
  root.style.scrollBehavior = "auto";

  const step = (now: number) => {
    const t = Math.min((now - startTime) / duration, 1);
    const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    window.scrollTo(0, startY + distance * eased);
    if (t < 1) scrollFrame = requestAnimationFrame(step);
    else root.style.scrollBehavior = "";
  };
  scrollFrame = requestAnimationFrame(step);
}

// A wheel or touch during the glide hands control straight back to the reader.
["wheel", "touchstart"].forEach((type) =>
  window.addEventListener(
    type,
    () => {
      cancelAnimationFrame(scrollFrame);
      root.style.scrollBehavior = "";
    },
    { passive: true },
  ),
);

function sectionTop(target: HTMLElement) {
  const headerHeight = header?.offsetHeight ?? 0;
  const y = target.getBoundingClientRect().top + window.scrollY - headerHeight - 8;
  return Math.max(0, target.id === "top" ? 0 : y);
}

document.addEventListener("click", (event) => {
  if (event.defaultPrevented || event.button !== 0) return;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target instanceof Element ? event.target.closest("a") : null;
  if (!link || link.origin !== location.origin || link.pathname !== location.pathname) return;
  if (!link.hash || link.hash === "#") return;
  const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
  if (!target) return;

  event.preventDefault();
  smoothScrollTo(sectionTop(target));
  history.pushState(null, "", link.hash);
  // Move keyboard focus to the section without a second jump.
  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
});

toTop?.addEventListener("click", () => {
  smoothScrollTo(0);
  history.replaceState(null, "", location.pathname + location.search);
  // Send keyboard focus back to the start of the page as well.
  document.querySelector<HTMLElement>("#site-header a")?.focus({ preventScroll: true });
});

/* Mobile menu ------------------------------------------------------- */
const menuToggle = document.querySelector<HTMLButtonElement>("#menu-toggle");
const menu = document.getElementById("mobile-menu");
const menuIconOpen = document.querySelector("[data-menu-icon-open]");
const menuIconClose = document.querySelector("[data-menu-icon-close]");

function setMenu(open: boolean) {
  if (!menu || !menuToggle) return;
  menu.hidden = !open;
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  header?.classList.toggle("is-open", open);
  menuIconOpen?.classList.toggle("hidden", open);
  menuIconClose?.classList.toggle("hidden", !open);
}

menuToggle?.addEventListener("click", () => setMenu(menu?.hidden ?? false));

menu?.addEventListener("click", (event) => {
  if (event.target instanceof Element && event.target.closest("a")) setMenu(false);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu && !menu.hidden) {
    setMenu(false);
    menuToggle?.focus();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 1024 && menu && !menu.hidden) setMenu(false);
});

/* Scroll reveal ----------------------------------------------------- */
const revealTargets = document.querySelectorAll<HTMLElement>("[data-reveal], .timeline");

if (reduceMotion.matches || !("IntersectionObserver" in window)) {
  revealTargets.forEach((el) => el.classList.add("is-in"));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );
  revealTargets.forEach((el) => observer.observe(el));
}

/* Masked lines: stop clipping once the line is in place, so no browser's
   font metrics can cut the top of a capital or the tail of a "g". */
document.querySelectorAll<HTMLElement>(".mask").forEach((mask) => {
  const inner = mask.querySelector<HTMLElement>(".mask-inner");
  const settle = () => mask.classList.add("is-settled");
  if (!inner || reduceMotion.matches) {
    settle();
    return;
  }
  inner.addEventListener("animationend", (event) => {
    if (event.target === inner) settle();
  });
  inner.addEventListener("transitionend", (event) => {
    if (event.target === inner && event.propertyName === "transform") settle();
  });
});

/* Count-up for key figures ([data-count]) --------------------------- */
// Counts the first number in the text up from zero once it is on screen, then
// leaves the original text in place, so "4 of 35" or "3.80 / 4.00" stay exact.
function countUp(el: HTMLElement) {
  const text = el.textContent ?? "";
  const match = text.match(/\d+(?:\.\d+)?/);
  if (!match || match.index === undefined) return;
  const target = Number(match[0]);
  const decimals = match[0].split(".")[1]?.length ?? 0;
  const before = text.slice(0, match.index);
  const after = text.slice(match.index + match[0].length);
  const duration = 1400;
  const start = performance.now();
  el.setAttribute("aria-label", text.trim());

  function frame(now: number) {
    const t = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - t, 3);
    el.textContent = `${before}${(target * eased).toFixed(decimals)}${after}`;
    if (t < 1) requestAnimationFrame(frame);
    else {
      el.textContent = text;
      el.removeAttribute("aria-label");
    }
  }
  requestAnimationFrame(frame);
}

const counters = document.querySelectorAll<HTMLElement>("[data-count]");
if (!reduceMotion.matches && "IntersectionObserver" in window) {
  const countObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        countUp(entry.target as HTMLElement);
        countObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.6 },
  );
  counters.forEach((el) => countObserver.observe(el));
}

/* Read more (phones and tablets) ------------------------------------ */
const readMores = Array.from(document.querySelectorAll<HTMLElement>("[data-read-more]"));
const desktop = window.matchMedia("(min-width: 1024px)");

function setReadMore(block: HTMLElement, open: boolean) {
  const body = block.querySelector<HTMLElement>(".read-more-body");
  const toggle = block.querySelector<HTMLButtonElement>(".read-more-toggle");
  const label = block.querySelector("[data-rm-label]");
  if (!body || !toggle) return;
  block.style.setProperty("--rm-full", `${body.scrollHeight}px`);
  block.classList.toggle("is-open", open);
  toggle.setAttribute("aria-expanded", String(open));
  if (label) label.textContent = open ? "Show less" : "Read more";
}

function measureReadMores() {
  readMores.forEach((block) => {
    const body = block.querySelector<HTMLElement>(".read-more-body");
    const toggle = block.querySelector<HTMLButtonElement>(".read-more-toggle");
    if (!body || !toggle) return;
    if (desktop.matches) {
      block.classList.remove("is-clamped");
      toggle.hidden = true;
      return;
    }
    if (block.classList.contains("is-open")) return;
    block.classList.add("is-clamped");
    // Only collapse when it actually saves space; short text stays as is.
    const overflows = body.scrollHeight > body.clientHeight + 24;
    block.classList.toggle("is-clamped", overflows);
    toggle.hidden = !overflows;
  });
}

readMores.forEach((block) => {
  const toggle = block.querySelector<HTMLButtonElement>(".read-more-toggle");
  toggle?.addEventListener("click", () => {
    const open = !block.classList.contains("is-open");
    setReadMore(block, open);
    if (!open) {
      const top = block.getBoundingClientRect().top;
      if (top < 80) window.scrollBy({ top: top - 100 });
    }
  });
  // A keyboard user tabbing to a link inside collapsed text should see it.
  block.querySelector(".read-more-body")?.addEventListener("focusin", () => {
    if (block.classList.contains("is-clamped") && !block.classList.contains("is-open")) {
      setReadMore(block, true);
    }
  });
});

measureReadMores();
document.fonts?.ready.then(measureReadMores);
let resizeTimer: number | undefined;
window.addEventListener("resize", () => {
  window.clearTimeout(resizeTimer);
  resizeTimer = window.setTimeout(measureReadMores, 150);
});

/* Project carousel (below 1024px) ----------------------------------- */
document.querySelectorAll<HTMLElement>("[data-carousel]").forEach((carousel) => {
  const track = carousel.querySelector<HTMLElement>("[data-carousel-track]");
  const prev = carousel.querySelector<HTMLButtonElement>("[data-carousel-prev]");
  const next = carousel.querySelector<HTMLButtonElement>("[data-carousel-next]");
  const current = carousel.querySelector("[data-carousel-current]");
  if (!track) return;
  const cards = Array.from(track.children) as HTMLElement[];

  const step = () => (cards[1] ? cards[1].offsetLeft - cards[0].offsetLeft : track.clientWidth);

  function update() {
    if (!track) return;
    const index = Math.round(track.scrollLeft / Math.max(step(), 1));
    // Two cards are in view on tablets, so show the range ("1-2 of 5").
    const perView = Math.max(1, Math.round(track.clientWidth / Math.max(step(), 1)));
    const first = Math.min(index + 1, cards.length);
    const last = Math.min(index + perView, cards.length);
    if (current) current.textContent = first === last ? String(first) : `${first}–${last}`;
    const max = track.scrollWidth - track.clientWidth - 4;
    if (prev) prev.disabled = track.scrollLeft <= 4;
    if (next) next.disabled = track.scrollLeft >= max;
  }

  const behavior: ScrollBehavior = reduceMotion.matches ? "auto" : "smooth";
  prev?.addEventListener("click", () => track.scrollBy({ left: -step(), behavior }));
  next?.addEventListener("click", () => track.scrollBy({ left: step(), behavior }));
  track.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
  window.addEventListener("resize", update);
  update();
});

/* Certificates "Show all" (phones) ---------------------------------- */
document.querySelectorAll<HTMLElement>("[data-cert-list]").forEach((list) => {
  const toggle = list.querySelector<HTMLButtonElement>("[data-cert-toggle]");
  const label = list.querySelector("[data-cert-label]");
  if (!toggle) return;
  const total = list.querySelectorAll("li").length;
  toggle.hidden = false;
  toggle.addEventListener("click", () => {
    const open = list.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    if (label) label.textContent = open ? "Show fewer" : `Show all ${total} certificates`;
    // Newly shown items have not been seen by the reveal observer yet.
    list.querySelectorAll(".cert-extra").forEach((el) => el.classList.add("is-in"));
  });
});

/* Copy email -------------------------------------------------------- */
const toast = document.getElementById("toast");
let toastTimer: number | undefined;

function showToast(message: string) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

document.querySelectorAll<HTMLButtonElement>("[data-copy-email]").forEach((button) => {
  button.addEventListener("click", async () => {
    const email = button.dataset.copyEmail ?? "";
    try {
      await navigator.clipboard.writeText(email);
      showToast("Email address copied");
    } catch {
      // Clipboard blocked (e.g. insecure context): show the address so it can be copied by hand.
      showToast(email);
    }
  });
});
