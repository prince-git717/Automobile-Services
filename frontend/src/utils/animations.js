/**
 * GSAP Animation Presets for Apex Autocare
 * All functions expect raw DOM elements or selectors scoped within a gsap.context().
 */

// ─── Entrance Animations ─────────────────────────────────

export const fadeInUp = (gsap, el, { delay = 0, duration = 0.8, y = 40, ease = 'power3.out' } = {}) => {
  gsap.fromTo(el,
    { opacity: 0, y },
    { opacity: 1, y: 0, duration, delay, ease }
  );
};

export const fadeInDown = (gsap, el, { delay = 0, duration = 0.8, y = -30, ease = 'power3.out' } = {}) => {
  gsap.fromTo(el,
    { opacity: 0, y },
    { opacity: 1, y: 0, duration, delay, ease }
  );
};

export const fadeInLeft = (gsap, el, { delay = 0, duration = 0.8, x = -50, ease = 'power3.out' } = {}) => {
  gsap.fromTo(el,
    { opacity: 0, x },
    { opacity: 1, x: 0, duration, delay, ease }
  );
};

export const fadeInRight = (gsap, el, { delay = 0, duration = 0.8, x = 50, ease = 'power3.out' } = {}) => {
  gsap.fromTo(el,
    { opacity: 0, x },
    { opacity: 1, x: 0, duration, delay, ease }
  );
};

export const scaleIn = (gsap, el, { delay = 0, duration = 0.6, scale = 0.7, ease = 'back.out(1.7)' } = {}) => {
  gsap.fromTo(el,
    { opacity: 0, scale },
    { opacity: 1, scale: 1, duration, delay, ease }
  );
};

// ─── Stagger Animations ──────────────────────────────────

export const staggerFadeInUp = (gsap, els, { stagger = 0.1, delay = 0, duration = 0.7, y = 40 } = {}) => {
  gsap.fromTo(els,
    { opacity: 0, y },
    { opacity: 1, y: 0, duration, stagger, delay, ease: 'power3.out' }
  );
};

export const staggerScaleIn = (gsap, els, { stagger = 0.08, delay = 0, duration = 0.5 } = {}) => {
  gsap.fromTo(els,
    { opacity: 0, scale: 0.8 },
    { opacity: 1, scale: 1, duration, stagger, delay, ease: 'back.out(1.4)' }
  );
};

export const staggerSlideInRight = (gsap, els, { stagger = 0.06, delay = 0, duration = 0.6 } = {}) => {
  gsap.fromTo(els,
    { opacity: 0, x: 30 },
    { opacity: 1, x: 0, duration, stagger, delay, ease: 'power2.out' }
  );
};

// ─── ScrollTrigger Reveal ────────────────────────────────

export const scrollReveal = (gsap, el, ScrollTrigger, { y = 50, duration = 0.8, delay = 0, start = 'top 85%' } = {}) => {
  gsap.fromTo(el,
    { opacity: 0, y },
    {
      opacity: 1, y: 0, duration, delay,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: el,
        start,
        toggleActions: 'play none none none'
      }
    }
  );
};

export const scrollStaggerCards = (gsap, els, ScrollTrigger, { stagger = 0.12, y = 60, duration = 0.7, start = 'top 85%' } = {}) => {
  gsap.fromTo(els,
    { opacity: 0, y, scale: 0.95 },
    {
      opacity: 1, y: 0, scale: 1, duration, stagger,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: els[0]?.parentElement || els[0],
        start,
        toggleActions: 'play none none none'
      }
    }
  );
};

// ─── Counter Roll-Up ─────────────────────────────────────

export const counterRollUp = (gsap, el, endValue, { duration = 2, delay = 0, prefix = '', suffix = '' } = {}) => {
  const obj = { val: 0 };
  gsap.to(obj, {
    val: endValue,
    duration,
    delay,
    ease: 'power2.out',
    onUpdate: () => {
      el.textContent = `${prefix}${Math.round(obj.val).toLocaleString()}${suffix}`;
    }
  });
};

// ─── Parallax / Float ────────────────────────────────────

export const parallaxFloat = (gsap, el, ScrollTrigger, { yPercent = 20, duration = 1 } = {}) => {
  gsap.to(el, {
    yPercent,
    ease: 'none',
    scrollTrigger: {
      trigger: el,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  });
};

// ─── Timeline / Orchestration ────────────────────────────

export const createStaggerTimeline = (gsap, els, {
  fromVars = { opacity: 0, y: 30, scale: 0.9 },
  toVars = { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'power2.out' },
  stagger = 0.1,
  delay = 0
} = {}) => {
  const tl = gsap.timeline({ delay });
  tl.fromTo(els, fromVars, { ...toVars, stagger });
  return tl;
};

// ─── Modal Animations ────────────────────────────────────

export const modalEnter = (gsap, backdrop, panel) => {
  const tl = gsap.timeline();
  tl.fromTo(backdrop,
    { opacity: 0 },
    { opacity: 1, duration: 0.3, ease: 'power2.out' }
  );
  tl.fromTo(panel,
    { opacity: 0, scale: 0.85, y: 30 },
    { opacity: 1, scale: 1, y: 0, duration: 0.5, ease: 'back.out(1.7)' },
    '-=0.15'
  );
  return tl;
};

// ─── Draw Line Animation ─────────────────────────────────

export const drawLine = (gsap, el, { duration = 1.2, delay = 0 } = {}) => {
  gsap.fromTo(el,
    { scaleX: 0, transformOrigin: 'left center' },
    { scaleX: 1, duration, delay, ease: 'power2.inOut' }
  );
};

// ─── Slide Direction (for Wizard steps) ──────────────────

export const slideInFromDirection = (gsap, el, direction = 'left', { duration = 0.5 } = {}) => {
  const x = direction === 'left' ? -60 : 60;
  gsap.fromTo(el,
    { opacity: 0, x },
    { opacity: 1, x: 0, duration, ease: 'power2.out' }
  );
};
