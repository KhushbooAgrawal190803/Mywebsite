/* ============================================================
   Khushboo Agrawal — Portfolio
   A few small, friendly interactions. No frameworks, no build.
   ============================================================ */

/* ---------------- 1. CONFIG — edit your links here ---------------- */
const CONFIG = {
  email:     "ka2859@stern.nyu.edu",
  linkedin:  "https://www.linkedin.com/in/khushboo-agrawal-7b3b10265/",
  github:    "https://github.com/KhushbooAgrawal190803",
  resumeUrl: "./resume.pdf",   // drop your PDF next to index.html, or paste a full URL
};

/* ---------------- 2. Apply config to links ---------------- */
(function applyConfig() {
  const set = (id, href, opts = {}) => {
    const el = document.getElementById(id);
    if (!el || !href) return;
    el.href = href;
    if (opts.newTab) {
      el.target = "_blank";
      el.rel = "noopener";
    }
  };
  set("linkedinLink",     CONFIG.linkedin,  { newTab: true });
  set("githubLink",       CONFIG.github,    { newTab: true });
  set("githubInlineLink", CONFIG.github,    { newTab: true });
  set("githubCtaLink",    CONFIG.github,    { newTab: true });

  // Resume
  const resumeTargets = ["resumeLinkNav", "resumeLinkWork", "resumeLinkConnect"];
  resumeTargets.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (CONFIG.resumeUrl) {
      el.href = CONFIG.resumeUrl;
      el.target = "_blank";
      el.rel = "noopener";
    } else {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        alert(
          "Drop a file called resume.pdf next to index.html, and the Resume links will\n" +
          "work automatically. Or set CONFIG.resumeUrl in script.js to a full URL."
        );
      });
    }
  });

  if (CONFIG.email) {
    const em = document.getElementById("emailLink");
    if (em) em.href = `mailto:${CONFIG.email}?subject=Hi%20Khushboo`;
  }
})();

/* ---------------- 3. Date label in masthead ---------------- */
(function dateLabel() {
  const el = document.getElementById("todayLabel");
  if (!el) return;
  const now = new Date();
  const month = now.toLocaleString("en-US", { month: "long" });
  el.textContent = `${month} ${now.getFullYear()}`;
})();

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------------- 4. Mobile nav toggle ---------------- */
(function navToggle() {
  const mast = document.querySelector(".masthead");
  const btn  = document.querySelector(".hamburger");
  if (!mast || !btn) return;
  btn.addEventListener("click", () => {
    const open = mast.getAttribute("data-open") === "true";
    mast.setAttribute("data-open", String(!open));
    btn.setAttribute("aria-expanded", String(!open));
  });
  mast.querySelectorAll(".masthead__nav a").forEach((a) =>
    a.addEventListener("click", () => {
      mast.setAttribute("data-open", "false");
      btn.setAttribute("aria-expanded", "false");
    })
  );
})();

/* ---------------- 5. Scroll progress line ---------------- */
(function scrollProgress() {
  const fill = document.getElementById("scrollFill");
  if (!fill) return;
  let ticking = false;
  const update = () => {
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    const pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
    fill.style.width = pct + "%";
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  update();
})();

/* ---------------- 6. Reveal on scroll ---------------- */
(function revealOnScroll() {
  const targets = document.querySelectorAll(
    ".section__head, .bento__card, .role, .feature, .video-card, .card, .connect__card"
  );
  targets.forEach((el) => el.classList.add("reveal"));
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  targets.forEach((el) => io.observe(el));
})();

/* ---------------- 7. Rotating "currently" status ---------------- */
(function rotatingStatus() {
  const el = document.getElementById("nowRotating");
  if (!el) return;
  const lines = [
    "training an event-classification model",
    "hunting for labeled financial data",
    "sketching QuantEdge.AI's next feature",
    "reading an ML paper (slowly)",
    "eating dark chocolate (research)",
    "losing at Fortnite, gracefully",
    "planning my first skydive",
    "prepping for Summer '26 at EssilorLuxottica",
    "procrastinating by organizing tabs",
  ];
  let i = 0;
  setInterval(() => {
    i = (i + 1) % lines.length;
    el.classList.add("is-fading");
    setTimeout(() => {
      el.textContent = lines[i];
      el.classList.remove("is-fading");
    }, 280);
  }, 3200);
})();

/* ---------------- 8. Chocolate counter ---------------- */
const chocolate = (function chocolate() {
  const btn   = document.getElementById("chocolateBtn");
  const out   = document.getElementById("chocolateCount");
  const card  = document.getElementById("chocolateCard");
  if (!btn || !out) return { eat: () => {} };

  const KEY = "khushboo.chocolate";
  let count = parseInt(localStorage.getItem(KEY) || "0", 10) || 0;
  const render = () => { out.textContent = String(count); };
  render();

  const eat = () => {
    count++;
    localStorage.setItem(KEY, String(count));
    render();
    btn.classList.remove("is-bitten");
    void btn.offsetWidth;
    btn.classList.add("is-bitten");

    if ([1, 5, 10, 25, 50, 100].includes(count)) {
      confetti({ count: Math.min(40, 10 + count) });
    }
    if (count % 3 === 0 && card) {
      card.animate(
        [
          { transform: "rotate(0)" },
          { transform: "rotate(-1deg)" },
          { transform: "rotate(1deg)" },
          { transform: "rotate(0)" },
        ],
        { duration: 260, easing: "ease-out" }
      );
    }
  };

  btn.addEventListener("click", eat);
  return { eat };
})();

/* ---------------- 9. Confetti ---------------- */
function confetti({ count = 30 } = {}) {
  const layer = document.getElementById("confetti");
  if (!layer) return;
  const colors = ["#b54a2a", "#d19a2d", "#7a8d6c", "#1b1410", "#6b3f2b"];
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const p = document.createElement("i");
    p.style.left = Math.random() * 100 + "vw";
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.animationDelay = Math.random() * 0.4 + "s";
    p.style.animationDuration = 1.4 + Math.random() * 1.2 + "s";
    p.style.transform = `rotate(${Math.random() * 360}deg)`;
    p.style.borderRadius = Math.random() > 0.5 ? "2px" : "50%";
    frag.appendChild(p);
    setTimeout(() => p.remove(), 3200);
  }
  layer.appendChild(frag);
}

/* ---------------- 10. Stats count-up ---------------- */
(function countUp() {
  const nums = document.querySelectorAll(".stats__num");
  if (!nums.length) return;

  const animate = (el) => {
    if (el.dataset.static === "true") return;
    const end = parseInt(el.dataset.count || "0", 10);
    if (Number.isNaN(end)) return;
    const start = performance.now();
    const dur = 1100;
    const step = (t) => {
      const p = Math.min(1, (t - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(end * eased);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animate(entry.target);
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  nums.forEach((n) => io.observe(n));
})();

/* ---------------- 11. Shortcuts modal + keyboard ---------------- */
(function shortcuts() {
  const modal = document.getElementById("shortcutsModal");
  if (!modal) return;
  const open  = () => { modal.hidden = false; };
  const close = () => { modal.hidden = true; };

  modal.querySelectorAll("[data-close]").forEach((el) =>
    el.addEventListener("click", close)
  );

  const isTyping = (e) => {
    const t = e.target;
    return t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);
  };

  // Buffer for typed-word easter eggs (e.g. "choco").
  // Checked BEFORE single-letter shortcuts so "choco" still triggers
  // even though "c" also opens the chocolate counter.
  let buf = "";
  let bufTimer = null;

  document.addEventListener("keydown", (e) => {
    if (isTyping(e)) return;

    if (e.key === "Escape" && !modal.hidden) { close(); return; }
    if (e.key === "?") { e.preventDefault(); modal.hidden ? open() : close(); return; }

    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase();

    // --- 1. Typed-word easter eggs (runs first) ---
    if (/^[a-z]$/.test(k)) {
      buf = (buf + k).slice(-8);
      clearTimeout(bufTimer);
      bufTimer = setTimeout(() => (buf = ""), 1500);

      if (buf.endsWith("choco"))    { confetti({ count: 90 }); buf = ""; return; }
      if (buf.endsWith("nyc"))      { confetti({ count: 50 }); buf = ""; return; }
      if (buf.endsWith("quantedge")){ confetti({ count: 120 }); buf = ""; return; }
    }

    // --- 2. Single-letter shortcuts ---
    if (k === "g" && CONFIG.github)   { window.open(CONFIG.github, "_blank", "noopener"); return; }
    if (k === "l" && CONFIG.linkedin) { window.open(CONFIG.linkedin, "_blank", "noopener"); return; }
    if (k === "r" && CONFIG.resumeUrl){ window.open(CONFIG.resumeUrl, "_blank", "noopener"); return; }
    if (k === "t") { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    if (k === "c") { chocolate && chocolate.eat(); return; }
  });
})();

/* ---------------- 12. Toast helper ---------------- */
const toast = (function toastFactory() {
  const el = document.getElementById("toast");
  let timer = null;
  return function show(message, ms = 2400) {
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    // next frame so the transition runs
    requestAnimationFrame(() => el.classList.add("is-visible"));
    clearTimeout(timer);
    timer = setTimeout(() => {
      el.classList.remove("is-visible");
      setTimeout(() => { el.hidden = true; }, 280);
    }, ms);
  };
})();

/* ---------------- 13. Videos: click-to-play with graceful fallback ---------------- */
(function videoCards() {
  const cards = document.querySelectorAll(".video-card[data-video]");
  if (!cards.length) return;

  const playInCard = async (card) => {
    const src = card.dataset.video;
    if (!src) { toast("Video coming soon!"); return; }

    const thumb = card.querySelector(".video-card__thumb");
    const playBtn = card.querySelector(".video-card__play");
    if (!thumb) return;

    // mark loading
    if (playBtn) playBtn.setAttribute("disabled", "true");
    thumb.style.opacity = "0.6";

    // Probe whether the file exists so we can show a friendly toast.
    let exists = true;
    try {
      const res = await fetch(src, { method: "HEAD", cache: "no-store" });
      exists = res.ok;
    } catch (_) {
      // network error, fall through and let <video> try
      exists = true;
    }

    if (!exists) {
      thumb.style.opacity = "";
      if (playBtn) playBtn.removeAttribute("disabled");
      toast("Video coming soon — drop the file in /videos to light it up.");
      return;
    }

    const video = document.createElement("video");
    video.src = src;
    video.controls = true;
    video.autoplay = true;
    video.playsInline = true;
    video.preload = "metadata";
    video.className = "video-card__video";

    video.addEventListener("error", () => {
      // revert if something goes wrong mid-load
      video.replaceWith(thumb);
      thumb.style.opacity = "";
      if (playBtn) playBtn.removeAttribute("disabled");
      toast("Couldn't play that video — check /videos.");
    }, { once: true });

    thumb.replaceWith(video);
  };

  cards.forEach((card) => {
    const thumb = card.querySelector(".video-card__thumb");
    if (!thumb) return;
    thumb.addEventListener("click", () => playInCard(card));
  });
})();

/* ---------------- 14. Friendly fallbacks for "Read the story" links ---------------- */
document.querySelectorAll(".arrow-link[data-project]").forEach((a) => {
  a.addEventListener("click", (e) => {
    if (a.getAttribute("href") === "#") {
      e.preventDefault();
      const name = a.dataset.project || "this project";
      alert(
        `Case study for "${name}" is coming soon. In the meantime, ping me on ` +
        `LinkedIn or email and I'll walk you through it.`
      );
    }
  });
});
