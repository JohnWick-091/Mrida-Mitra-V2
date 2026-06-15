/**
 * Mrida Mitra Organics — Main Application
 * Luxurious animations powered by GSAP + ScrollTrigger + Lenis
 * Inspired by Apple, Stripe, Linear, and Awwwards design principles.
 *
 * "Everything should feel intentional."
 */

(function () {
  "use strict";

  // ── Detect Reduced Motion ──────────────────────────────────────────────
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Shared Lenis reference for smooth anchor scrolling
  let lenis;

  const FORM_ENDPOINT = "https://script.google.com/macros/s/AKfycbxhQrPijzGpa24NaOft6UvnCVM_DAigkwIyqXfnjeIZ7XxBSGdXfEbugfPf5QjQkZzZ/exec";

  if (prefersReducedMotion || typeof gsap === "undefined") {
    // Fallback: just init smooth scroll, skip all animations
    // Lenis may not be globally available yet (loaded as ES module in HTML)
    if (typeof Lenis !== "undefined") initSmoothScroll();
    initNavbarScroll();
    initMobileNav();
    initNavHighlight();
    initFormValidation();
    initSmoothAnchors();
    return;
  }

  // ── Register GSAP Plugins ─────────────────────────────────────────────
  gsap.registerPlugin(ScrollTrigger);

  // ── Lenis Smooth Scroll (integrated with GSAP) ───────────────────────
  lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
    mouseMultiplier: 1,
    touchMultiplier: 1.5,
  });

  // Connect Lenis to GSAP's ticker
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.lagSmoothing(0);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });

  // ── Helper: Split text into word-level spans ─────────────────────────
  function splitTextToSpans(element) {
    if (!element) return [];
    const words = element.textContent.trim().split(/\s+/);
    element.textContent = "";
    const spans = [];
    words.forEach((word, i) => {
      const span = document.createElement("span");
      span.textContent = word;
      span.style.display = "inline-block";
      span.style.willChange = "transform, opacity";
      element.appendChild(span);
      if (i < words.length - 1) {
        element.appendChild(document.createTextNode("\u00A0"));
      }
      spans.push(span);
    });
    return spans;
  }

  // ── Smooth Anchor Links ──────────────────────────────────────────────
  initSmoothAnchors();

  // ── Enhanced Interactions (new) ──────────────────────────────────────
  if (!prefersReducedMotion) {
    initClickParticles();
    initCardTilt();
    initMagneticButtons();
    initActiveStates();
  }
  initWhyCounters();

  // ── DOM Content Loaded ───────────────────────────────────────────────
  document.addEventListener("DOMContentLoaded", () => {
    initNavbarScroll();
    initMobileNav();
    initNavHighlight();
    initFormValidation();
    initHeroAnimations();
    initImpactStatsAnimations();
    initMissionAnimations();
    initPillarsAnimations();
    initProductsAnimations();
    initB2BAnimations();
    initWhyChooseUsAnimations();
    initContactAnimations();
    initFooterAnimations();

    // Refresh ScrollTrigger after everything is set up
    ScrollTrigger.refresh();
  });

  // ═════════════════════════════════════════════════════════════════════
  // HERO SECTION — Parallax, Text Reveal, Staggered Entrance
  // ═════════════════════════════════════════════════════════════════════

  function initHeroAnimations() {
    const hero = document.querySelector(".hero-container");
    const overlay = document.querySelector(".hero-overlay");
    const headline = document.querySelector(".hero-headline");
    const statNumber = document.querySelector(".stat-number");
    const statLabel = document.querySelector(".stat-label");
    const bodyText = document.querySelector(".hero-body-text");
    const pills = document.querySelectorAll(".product-pill-card");
    const rotatedText = document.querySelector(".rotated-text");

    if (!hero) return;

    // ── Background Parallax ─────────────────────────────────
    gsap.to(hero, {
      backgroundPositionY: "30%",
      ease: "none",
      scrollTrigger: {
        trigger: hero,
        start: "top top",
        end: "bottom top",
        scrub: 1.5,
      },
    });

    // Overlay subtle darken on scroll (explicit fromTo to avoid browser quirks)
    gsap.fromTo(
      overlay,
      { backgroundColor: "rgba(10, 28, 14, 0.45)" },
      {
        backgroundColor: "rgba(10, 28, 14, 0.55)",
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom center",
          scrub: 1,
        },
      }
    );

    // ── Headline: Word-by-word text reveal ──────────────────
    if (headline) {
      const wordSpans = splitTextToSpans(headline);
      gsap.set(wordSpans, {
        y: 80,
        opacity: 0,
        rotateX: 25,
        transformOrigin: "50% 0%",
      });

      gsap.to(wordSpans, {
        y: 0,
        opacity: 1,
        rotateX: 0,
        duration: 1.1,
        stagger: 0.035,
        ease: "power4.out",
        scrollTrigger: {
          trigger: hero,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
    }

    // ── Stat Number: scale + fade ───────────────────────────
    if (statNumber) {
      gsap.set(statNumber, { scale: 0.6, opacity: 0 });
      gsap.to(statNumber, {
        scale: 1,
        opacity: 1,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: hero,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      });
    }

    // ── Stat Label ──────────────────────────────────────────
    if (statLabel) {
      gsap.set(statLabel, { y: 20, opacity: 0 });
      gsap.to(statLabel, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        delay: 0.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: hero,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      });
    }

    // ── Body Text ───────────────────────────────────────────
    if (bodyText) {
      gsap.set(bodyText, { y: 40, opacity: 0 });
      gsap.to(bodyText, {
        y: 0,
        opacity: 1,
        duration: 1,
        delay: 0.3,
        ease: "power4.out",
        scrollTrigger: {
          trigger: hero,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
    }

    // ── Product Pills: staggered entrance ───────────────────
    if (pills.length) {
      gsap.set(pills, { y: 60, opacity: 0, scale: 0.95 });
      gsap.to(pills, {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.9,
        stagger: 0.15,
        ease: "power4.out",
        delay: 0.5,
        scrollTrigger: {
          trigger: hero,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
    }

    // ── Rotated Text ────────────────────────────────────────
    if (rotatedText) {
      gsap.set(rotatedText, { opacity: 0, scaleY: 0.6 });
      gsap.to(rotatedText, {
        opacity: 1,
        scaleY: 1,
        duration: 1,
        delay: 0.6,
        ease: "power3.out",
        scrollTrigger: {
          trigger: hero,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      });
    }

    // ── Floating Product Pills (subtle sine wave) ───────────
    if (pills.length) {
      gsap.to(pills, {
        y: "-=5",
        duration: 2.8,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        stagger: 0.5,
        delay: 2,
      });
    }
  }

  // ═════════════════════════════════════════════════════════════════════
  // IMPACT STATS — Staggered Cards, Count-Up Numbers
  // ═════════════════════════════════════════════════════════════════════

  function initImpactStatsAnimations() {
    const section = document.querySelector(".impact-stats-section");
    const left = document.querySelector(".impact-left");
    const cards = document.querySelectorAll(".stat-card");
    const statNumbers = document.querySelectorAll(".stat-card-number");

    if (!section) return;

    // ── Left Content ────────────────────────────────────────
    if (left) {
      gsap.set(left, { x: -60, opacity: 0 });
      gsap.to(left, {
        x: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
    }

    // ── Stat Cards: staggered with scale ────────────────────
    if (cards.length) {
      gsap.set(cards, { y: 80, opacity: 0, scale: 0.92 });
      gsap.to(cards, {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
        stagger: 0.15,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      });
    }

    // ── Count-Up Numbers ────────────────────────────────────
    statNumbers.forEach((numEl) => {
      const originalText = numEl.textContent;
      // Extract numeric value
      let targetNum = parseFloat(originalText.replace(/[^0-9.]/g, ""));
      if (isNaN(targetNum)) return;

      const prefix = originalText.match(/^[^0-9.]*/)?.[0] || "";
      const suffix = originalText.match(/[^0-9.]*$/)?.[0] || "";

      // Use a proxy object to avoid textContent interpolation flicker
      const counter = { val: 0 };
      gsap.to(counter, {
        val: targetNum,
        duration: 2.4,
        ease: "power3.out",
        scrollTrigger: {
          trigger: numEl,
          start: "top 85%",
          toggleActions: "play none none none",
        },
        onUpdate: function () {
          const rounded = Math.round(counter.val);
          numEl.textContent = prefix + rounded.toLocaleString() + suffix;
        },
        onComplete: function () {
          numEl.textContent = originalText;
          numEl.classList.add("stat-card-number--counted");
        },
      });
    });
  }

  // ═════════════════════════════════════════════════════════════════════
  // MISSION — Parallax Image, Text Reveal
  // ═════════════════════════════════════════════════════════════════════

  function initMissionAnimations() {
    const section = document.querySelector(".mission-section");
    const imageWrap = document.querySelector(".mission-image-wrap");
    const imgBg = document.querySelector(".mission-img-bg");
    const textCol = document.querySelector(".mission-text-col");
    const headline = document.querySelector(".mission-headline");
    const body = document.querySelector(".mission-body");
    const sampleBtn = document.querySelector(".mission-sample-btn");
    const learnBtn = document.querySelector(".mission-learn-btn");

    if (!section) return;

    // ── Image Parallax ──────────────────────────────────────
    if (imgBg) {
      gsap.to(imgBg, {
        y: "10%",
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.5,
        },
      });
    }

    if (imageWrap) {
      gsap.set(imageWrap, { opacity: 0, scale: 0.92 });
      gsap.to(imageWrap, {
        opacity: 1,
        scale: 1,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }

    // ── Text Content ────────────────────────────────────────
    if (textCol) {
      gsap.set(textCol, { x: 80, opacity: 0 });
      gsap.to(textCol, {
        x: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }

    // ── Headline word reveal ────────────────────────────────
    if (headline) {
      const words = splitTextToSpans(headline);
      gsap.set(words, { y: 40, opacity: 0 });
      gsap.to(words, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.04,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
    }

    // ── Body text ───────────────────────────────────────────
    if (body) {
      gsap.set(body, { y: 30, opacity: 0 });
      gsap.to(body, {
        y: 0,
        opacity: 1,
        duration: 1,
        delay: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
    }

    // ── Buttons ─────────────────────────────────────────────
    if (sampleBtn) {
      gsap.set(sampleBtn, { y: 30, opacity: 0 });
      gsap.to(sampleBtn, {
        y: 0,
        opacity: 1,
        duration: 0.9,
        delay: 0.3,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
    }

    if (learnBtn) {
      gsap.set(learnBtn, { y: 20, opacity: 0 });
      gsap.to(learnBtn, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        delay: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }
  }

  // ═════════════════════════════════════════════════════════════════════
  // PILLARS — Staggered Cards
  // ═════════════════════════════════════════════════════════════════════

  function initPillarsAnimations() {
    const section = document.querySelector(".pillars-section");
    const headline = document.querySelector(".pillars-headline");
    const cards = document.querySelectorAll(".pillar-card");

    if (!section) return;

    // ── Headline ────────────────────────────────────────────
    if (headline) {
      gsap.set(headline, { y: 40, opacity: 0 });
      gsap.to(headline, {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }

    // ── Cards: stagger with subtle scale ────────────────────
    if (cards.length) {
      gsap.set(cards, { y: 60, opacity: 0, scale: 0.95 });
      gsap.to(cards, {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.9,
        stagger: 0.12,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
    }
  }

  // ═════════════════════════════════════════════════════════════════════
  // PRODUCTS — Staggered Cards, Banner Reveal
  // ═════════════════════════════════════════════════════════════════════

  function initProductsAnimations() {
    const section = document.querySelector(".products-section");
    const header = document.querySelector(".products-header");
    const cards = document.querySelectorAll(".product-card");
    const banner = document.querySelector(".products-banner");

    if (!section) return;

    // ── Header ──────────────────────────────────────────────
    if (header) {
      gsap.set(header, { y: 40, opacity: 0 });
      gsap.to(header, {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }

    // ── Product Cards: stagger ──────────────────────────────
    if (cards.length) {
      gsap.set(cards, { y: 70, opacity: 0, scale: 0.93 });
      gsap.to(cards, {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
        stagger: 0.18,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
    }

    // ── Banner ──────────────────────────────────────────────
    if (banner) {
      gsap.set(banner, { y: 50, opacity: 0 });
      gsap.to(banner, {
        y: 0,
        opacity: 1,
        duration: 1,
        delay: 0.25,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 72%",
          toggleActions: "play none none none",
        },
      });
    }
  }

  // ═════════════════════════════════════════════════════════════════════
  // B2B SECTION — Staggered Cards, Specs Reveal
  // ═════════════════════════════════════════════════════════════════════

  function initB2BAnimations() {
    const section = document.querySelector(".b2b-section");
    const header = document.querySelector(".b2b-header");
    const cards = document.querySelectorAll(".b2b-card");
    const specs = document.querySelector(".b2b-specs");

    if (!section) return;

    // ── Header ──────────────────────────────────────────────
    if (header) {
      gsap.set(header, { y: 40, opacity: 0 });
      gsap.to(header, {
        y: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }

    // ── Cards: stagger with scale ───────────────────────────
    if (cards.length) {
      gsap.set(cards, { y: 60, opacity: 0, scale: 0.95 });
      gsap.to(cards, {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.9,
        stagger: 0.12,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
    }

    // ── Specs ───────────────────────────────────────────────
    if (specs) {
      gsap.set(specs, { y: 40, opacity: 0 });
      gsap.to(specs, {
        y: 0,
        opacity: 1,
        duration: 1,
        delay: 0.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
          toggleActions: "play none none none",
        },
      });
    }
  }

  // ═════════════════════════════════════════════════════════════════════
  // WHY CHOOSE US — Side Reveals, Stat Boxes Stagger
  // ═════════════════════════════════════════════════════════════════════

  function initWhyChooseUsAnimations() {
    const section = document.querySelector(".why-section");
    const left = document.querySelector(".why-left");
    const right = document.querySelector(".why-right");
    const statBoxes = document.querySelectorAll(".why-stat-box");
    const regionTags = document.querySelectorAll(".why-region-tag");
    const reasons = document.querySelectorAll(".why-reason");

    if (!section) return;

    // ── Left Content ────────────────────────────────────────
    if (left) {
      gsap.set(left, { x: -70, opacity: 0 });
      gsap.to(left, {
        x: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }

    // ── Right Content ───────────────────────────────────────
    if (right) {
      gsap.set(right, { x: 70, opacity: 0 });
      gsap.to(right, {
        x: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }

    // ── Stat Boxes: stagger ─────────────────────────────────
    if (statBoxes.length) {
      gsap.set(statBoxes, { y: 50, opacity: 0, scale: 0.92 });
      gsap.to(statBoxes, {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.9,
        stagger: 0.1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
    }

    // ── Reasons: staggered ──────────────────────────────────
    if (reasons.length) {
      gsap.set(reasons, { x: -30, opacity: 0 });
      gsap.to(reasons, {
        x: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
    }

    // ── Region Tags: staggered ──────────────────────────────
    if (regionTags.length) {
      gsap.set(regionTags, { y: 20, opacity: 0, scale: 0.9 });
      gsap.to(regionTags, {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.6,
        stagger: 0.04,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 72%",
          toggleActions: "play none none none",
        },
      });
    }
  }

  // ═════════════════════════════════════════════════════════════════════
  // CONTACT — Form Card Entrance, Left Content Reveal
  // ═════════════════════════════════════════════════════════════════════

  function initContactAnimations() {
    const section = document.querySelector(".contact-section");
    const left = document.querySelector(".contact-left");
    const formCard = document.querySelector(".contact-form-card");
    const formGroups = document.querySelectorAll(".form-group");
    const submitBtn = document.querySelector(".form-submit");

    if (!section) return;

    // ── Left Content ────────────────────────────────────────
    if (left) {
      gsap.set(left, { x: -60, opacity: 0 });
      gsap.to(left, {
        x: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }

    // ── Form Card ──────────────────────────────────────────
    if (formCard) {
      gsap.set(formCard, { y: 80, opacity: 0, scale: 0.95 });
      gsap.to(formCard, {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1.4,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          toggleActions: "play none none none",
        },
      });
    }

    // ── Form Groups: stagger ────────────────────────────────
    if (formGroups.length) {
      gsap.set(formGroups, { y: 30, opacity: 0 });
      gsap.to(formGroups, {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.06,
        ease: "power3.out",
        scrollTrigger: {
          trigger: section,
          start: "top 72%",
          toggleActions: "play none none none",
        },
      });
    }

    // ── Submit Button ───────────────────────────────────────
    if (submitBtn) {
      gsap.set(submitBtn, { y: 30, opacity: 0 });
      gsap.to(submitBtn, {
        y: 0,
        opacity: 1,
        duration: 0.9,
        delay: 0.3,
        ease: "power4.out",
        scrollTrigger: {
          trigger: section,
          start: "top 72%",
          toggleActions: "play none none none",
        },
      });
    }
  }

  // ═════════════════════════════════════════════════════════════════════
  // FOOTER — Subtle Reveal
  // ═════════════════════════════════════════════════════════════════════

  function initFooterAnimations() {
    const footer = document.querySelector(".footer");
    if (!footer) return;

    gsap.set(footer, { opacity: 0, y: 40 });
    gsap.to(footer, {
      opacity: 1,
      y: 0,
      duration: 1,
      ease: "power4.out",
      scrollTrigger: {
        trigger: footer,
        start: "top 90%",
        toggleActions: "play none none none",
      },
    });
  }

  // ═════════════════════════════════════════════════════════════════════
  // NAVBAR SCROLL EFFECT
  // ═════════════════════════════════════════════════════════════════════

  // ═════════════════════════════════════════════════════════════════════
  // MOBILE HAMBURGER NAVIGATION
  // ═════════════════════════════════════════════════════════════════════

  function initMobileNav() {
    const hamburger = document.getElementById("nav-hamburger");
    const navMenu = document.getElementById("nav-menu");
    const overlay = document.getElementById("mobile-overlay");
    if (!hamburger || !navMenu || !overlay) return;

    let isOpen = false;

    function openMenu() {
      isOpen = true;
      hamburger.setAttribute("aria-expanded", "true");
      hamburger.setAttribute("aria-label", "Close menu");
      navMenu.classList.add("is-open");
      overlay.classList.add("is-active");
      overlay.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      document.body.style.touchAction = "none";

      // Sequential link animation
      const links = navMenu.querySelectorAll(".nav-link");
      links.forEach((link, i) => {
        link.style.transitionDelay = `${80 + i * 50}ms`;
      });
    }

    function closeMenu() {
      isOpen = false;
      hamburger.setAttribute("aria-expanded", "false");
      hamburger.setAttribute("aria-label", "Open menu");
      navMenu.classList.remove("is-open");
      overlay.classList.remove("is-active");
      overlay.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      document.body.style.touchAction = "";

      // Reset link delays
      navMenu.querySelectorAll(".nav-link").forEach((link) => {
        link.style.transitionDelay = "";
      });
    }

    hamburger.addEventListener("click", () => {
      isOpen ? closeMenu() : openMenu();
    });

    overlay.addEventListener("click", closeMenu);

    // Close on nav link click
    navMenu.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    // Keyboard: Escape closes menu
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && isOpen) {
        closeMenu();
        hamburger.focus();
      }
    });
  }

  function initNavbarScroll() {
    const mainNavbar = document.getElementById("main-navbar");
    if (!mainNavbar) return;

    // Use CSS transitions for the navbar — class toggle only
    window.addEventListener(
      "scroll",
      () => {
        if (window.scrollY > 30) {
          mainNavbar.classList.add("scrolled");
        } else {
          mainNavbar.classList.remove("scrolled");
        }
      },
      { passive: true }
    );
  }

  // ═════════════════════════════════════════════════════════════════════
  // ACTIVE NAV LINK HIGHLIGHTING
  // ═════════════════════════════════════════════════════════════════════

  function initNavHighlight() {
    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    function updateActiveNavLink() {
      let current = "";
      sections.forEach((section) => {
        const top = section.offsetTop - 120;
        const bottom = top + section.offsetHeight;
        if (window.scrollY >= top && window.scrollY < bottom) {
          current = section.getAttribute("id");
        }
      });

      navLinks.forEach((link) => {
        const href = link.getAttribute("href");
        if (href === `#${current}`) {
          link.setAttribute("aria-current", "section");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    window.addEventListener("scroll", updateActiveNavLink, { passive: true });
    updateActiveNavLink();
  }

  // ═════════════════════════════════════════════════════════════════════
  // FORM VALIDATION & SUBMISSION
  // ═════════════════════════════════════════════════════════════════════

  function initFormValidation() {
    const form = document.querySelector(".contact-form");
    if (!form) return;

    form.querySelectorAll(".form-input").forEach((field) => {
      field.addEventListener("input", () => {
        field.classList.remove("field-error");
        const err = field.parentElement.querySelector(".field-error-msg");
        if (err) err.remove();
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const statusMsg = document.getElementById("form-status-msg");
      const btn = this.querySelector(".form-submit");
      const requiredFields = this.querySelectorAll("[required]");

      form.querySelectorAll(".field-error-msg").forEach((el) => el.remove());
      form.querySelectorAll(".field-error").forEach((el) => el.classList.remove("field-error"));
      if (statusMsg) {
        statusMsg.style.display = "none";
        statusMsg.className = "form-status-msg";
        statusMsg.textContent = "";
      }

      let isValid = true;
      let firstInvalid = null;

      requiredFields.forEach((field) => {
        if (!field.value.trim()) {
          field.classList.add("field-error");
          isValid = false;
          if (!firstInvalid) firstInvalid = field;
          const msg = document.createElement("span");
          msg.className = "field-error-msg";
          msg.textContent = "This field is required";
          msg.setAttribute("role", "alert");
          field.parentElement.appendChild(msg);
        }
      });

      if (!isValid) {
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      console.log("FORM SUBMITTED");

      const name = this.querySelector("#form-name")?.value.trim() || "";
      const phone = this.querySelector("#form-contact")?.value.trim() || "";
      const service = this.querySelector("#form-product")?.value || "";
      const message = this.querySelector("#form-message")?.value.trim() || "";

      const formData = new FormData();
      formData.append("name", name);
      formData.append("phone", phone);
      formData.append("service", service);
      formData.append("message", message);

      console.log("PAYLOAD:", { name, phone, service, message });

      const originalText = btn.textContent;
      btn.textContent = "Sending...";
      btn.disabled = true;
      btn.classList.add("form-submit--loading");

      console.log("SENDING TO:", FORM_ENDPOINT);

      console.log("REQUEST METHOD: POST, mode: no-cors, body: FormData (multipart/form-data)");

      fetch(FORM_ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        body: formData
      })
        .then(() => {
          console.warn("RESPONSE: fetch resolved — opaque (no-cors hides status). Check Network tab for actual HTTP status. A 404/500 will still reach this handler.");
          if (statusMsg) {
            statusMsg.textContent = "Thank you! Your enquiry has been sent successfully.";
            statusMsg.classList.add("success");
          }
          if (btn) {
            btn.textContent = "\u2713 Sent!";
            btn.classList.add("form-submit--success");
            btn.disabled = false;
          }
          form.reset();
          setTimeout(() => {
            if (btn) {
              btn.textContent = originalText;
              btn.classList.remove("form-submit--success", "form-submit--loading");
            }
            if (statusMsg) {
              statusMsg.style.display = "none";
              statusMsg.classList.remove("success");
            }
          }, 5000);
        })
        .catch((error) => {
          console.error("[Form] Error:", error);
          if (statusMsg) {
            statusMsg.textContent = "Something went wrong. Please try again later.";
            statusMsg.classList.add("error");
          }
          if (btn) {
            btn.textContent = originalText;
            btn.classList.remove("form-submit--loading");
            btn.disabled = false;
          }
        });
    });
  }

  // ═════════════════════════════════════════════════════════════════════
  // CLICK PARTICLE SYSTEM — Glowing sparks on interactive element clicks
  // ═════════════════════════════════════════════════════════════════════

  function initClickParticles() {
    const SELECTOR =
      'button, .cta-button, .product-cta, .form-submit, .nav-link, .product-pill-card, .b2b-card, .product-card, .pillar-card, .stat-card, .why-stat-box, .whatsapp-float, .mission-sample-btn, .story-pill-btn, .products-banner-btn, .why-region-tag, .logistics-tag, .product-badge, .footer-nav-link';

    document.addEventListener(
      "click",
      function (e) {
        const target = e.target.closest(SELECTOR);
        if (!target) return;

        const count = 3;
        const particles = [];

        for (let i = 0; i < count; i++) {
          const particle = document.createElement("span");
          particle.className = "click-particle";

          if (i === 1) particle.classList.add("click-particle--alt");
          if (i === 2) particle.classList.add("click-particle--large");

          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.8;
          const distance = 25 + Math.random() * 35;
          const tx = Math.cos(angle) * distance;
          const ty = Math.sin(angle) * distance;

          particle.style.left = e.clientX + "px";
          particle.style.top = e.clientY + "px";
          particle.style.setProperty("--tx", tx + "px");
          particle.style.setProperty("--ty", ty + "px");
          particle.style.animationDuration = 0.45 + Math.random() * 0.2 + "s";

          document.body.appendChild(particle);
          particles.push(particle);

          // Guaranteed cleanup after animation
          particle.addEventListener("animationend", function () {
            particle.remove();
          }, { once: true });

          // Fallback: remove after max duration even if animationend doesn't fire
          setTimeout(() => {
            if (particle.parentNode) particle.remove();
          }, 800);
        }
      },
      { passive: true }
    );
  }

  // ═════════════════════════════════════════════════════════════════════
  // 3D CARD TILT — Mouse-tracking perspective rotation on cards
  // ═════════════════════════════════════════════════════════════════════

  function initCardTilt() {
    if (typeof gsap === "undefined") return;

    const cards = document.querySelectorAll(
      ".product-card, .pillar-card, .b2b-card, .stat-card"
    );

    cards.forEach(function (card) {
      let rafId = null;

      card.addEventListener("mousemove", function (e) {
        if (rafId) cancelAnimationFrame(rafId);

        rafId = requestAnimationFrame(function () {
          const rect = card.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          const centerX = rect.width / 2;
          const centerY = rect.height / 2;

          const rotateY = ((x - centerX) / centerX) * 5;
          const rotateX = ((centerY - y) / centerY) * 4;

          const mousePercentX = ((x / rect.width) * 100).toFixed(1);
          const mousePercentY = ((y / rect.height) * 100).toFixed(1);

          gsap.to(card, {
            rotateX: rotateX,
            rotateY: rotateY,
            transformPerspective: 800,
            duration: 0.4,
            ease: "power2.out",
            overwrite: "auto",
          });

          card.style.setProperty("--mouse-x", mousePercentX + "%");
          card.style.setProperty("--mouse-y", mousePercentY + "%");
        });
      });

      card.addEventListener("mouseleave", function () {
        if (rafId) cancelAnimationFrame(rafId);

        gsap.to(card, {
          rotateX: 0,
          rotateY: 0,
          duration: 0.5,
          ease: "power3.out",
          overwrite: "auto",
        });

        card.style.setProperty("--mouse-x", "50%");
        card.style.setProperty("--mouse-y", "50%");
      });
    });
  }

  // ═════════════════════════════════════════════════════════════════════
  // MAGNETIC BUTTONS — Subtle cursor-following offset on hover
  // ═════════════════════════════════════════════════════════════════════

  function initMagneticButtons() {
    if (typeof gsap === "undefined") return;

    const buttons = document.querySelectorAll(
      ".cta-button, .product-cta, .form-submit, .mission-sample-btn, .story-pill-btn, .products-banner-btn"
    );

    buttons.forEach(function (btn) {
      let rafId = null;
      const strength = 4;

      btn.addEventListener("mousemove", function (e) {
        if (rafId) cancelAnimationFrame(rafId);

        rafId = requestAnimationFrame(function () {
          const rect = btn.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;

          const dx = (x / (rect.width / 2)) * strength;
          const dy = (y / (rect.height / 2)) * strength;

          gsap.to(btn, {
            x: dx,
            y: dy,
            duration: 0.3,
            ease: "power2.out",
            overwrite: "auto",
          });
        });
      });

      btn.addEventListener("mouseleave", function () {
        if (rafId) cancelAnimationFrame(rafId);

        gsap.to(btn, {
          x: 0,
          y: 0,
          duration: 0.4,
          ease: "elastic.out(1, 0.5)",
          overwrite: "auto",
        });
      });
    });
  }

  // ═════════════════════════════════════════════════════════════════════
  // ACTIVE CLICK STATES — Class toggle for mousedown visual feedback
  // ═════════════════════════════════════════════════════════════════════

  function initActiveStates() {
    const SELECTOR =
      ".cta-button, .product-cta, .form-submit, .mission-sample-btn, .story-pill-btn, .products-banner-btn, .product-pill-card, .nav-link, .footer-nav-link";

    document.addEventListener(
      "mousedown",
      function (e) {
        const target = e.target.closest(SELECTOR);
        if (target) target.classList.add("is-active");
      },
      { passive: true }
    );

    document.addEventListener(
      "mouseup",
      function () {
        document
          .querySelectorAll(".is-active")
          .forEach(function (el) {
            el.classList.remove("is-active");
          });
      },
      { passive: true }
    );
  }

  // ═════════════════════════════════════════════════════════════════════
  // WHY SECTION COUNTERS — Count-up for stat boxes (currently static)
  // ═════════════════════════════════════════════════════════════════════

  function initWhyCounters() {
    if (typeof gsap === "undefined") return;

    const statNumbers = document.querySelectorAll(
      ".why-stat-number"
    );

    statNumbers.forEach(function (numEl) {
      const originalText = numEl.textContent.trim();

      let targetNum = parseFloat(originalText.replace(/[^0-9.]/g, ""));
      if (isNaN(targetNum)) return;

      const prefix = originalText.match(/^[^0-9.]*/)?.[0] || "";
      const suffix = originalText.match(/[^0-9.]*$/)?.[0] || "";

      const counter = { val: 0 };
      gsap.to(counter, {
        val: targetNum,
        duration: 2.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: numEl,
          start: "top 88%",
          toggleActions: "play none none none",
        },
        onUpdate: function () {
          const rounded = Math.round(counter.val);
          numEl.textContent = prefix + rounded.toLocaleString() + suffix;
        },
        onComplete: function () {
          numEl.textContent = originalText;
          numEl.classList.add("stat-card-number--counted");
        },
      });
    });
  }

  // ═════════════════════════════════════════════════════════════════════
  // FALLBACK: Smooth Scroll Only (no GSAP)
  // ═════════════════════════════════════════════════════════════════════

  function initSmoothScroll() {
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smooth: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }

  // ── SMOOTH ANCHOR SCROLLING — Works in all code paths ────────────────

  function initSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", function (e) {
        const href = this.getAttribute("href");
        if (!href || href === "#" || href === "") return;
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          const navbar = document.querySelector(".navbar");
          const offset = navbar ? navbar.offsetHeight : 0;
          lenis.scrollTo(target, { offset: -offset - 20, duration: 1.5 });
        }
      });
    });
  }
})();
