/**
 * Cinematic layered zoom + ScrollSmoother
 * ----------------------------------------
 * 1) ScrollSmoother: smooths scroll & applies data-speed “lag” for parallax depth.
 * 2) ScrollTrigger (scrub + pin): drives scale + yPercent on each layer for zoom illusion.
 *
 * ScrollSmoother is a GSAP Club plugin — use a licensed build in production.
 */

gsap.registerPlugin(ScrollTrigger, ScrollSmoother)

/* Smooth scroll root: must match wrapper/content ids in HTML */
ScrollSmoother.create({
  wrapper: '#smooth-wrapper',
  content: '#smooth-content',
  smooth: 1.5,
  effects: true,
})

/* Optional: refresh after fonts/images if you add assets */
window.addEventListener('load', () => {
  ScrollTrigger.refresh()
})

const hero = document.querySelector('.hero')
/** Zoom targets: inner nodes so ScrollSmoother data-speed stays on outer .layer */
const zoomBg = document.querySelector('.layer__zoom--bg')
const zoomMid = document.querySelector('.layer__zoom--mid')
const zoomFg = document.querySelector('.layer__zoom--fg')
const zoomText = document.querySelector('.layer__zoom--text')

/**
 * Zoom timeline — single scrubbed timeline tied to hero scroll distance.
 * - Pin hero while user scrolls through `end` distance.
 * - All tweens run in parallel (position parameter 0) so layers zoom together
 *   but at different scales → depth / “telescope” feel.
 */
const zoomTl = gsap.timeline({
  scrollTrigger: {
    trigger: hero,
    start: 'top top',
    end: '+=200%',
    scrub: true,
    pin: true,
    anticipatePin: 1,
    invalidateOnRefresh: true,
  },
})

/* Background: slowest apparent motion */
zoomTl.fromTo(
  zoomBg,
  { scale: 1, yPercent: 0 },
  { scale: 1.2, yPercent: -8, ease: 'none' },
  0,
)

/* Mid layer */
zoomTl.fromTo(
  zoomMid,
  { scale: 1, yPercent: 0 },
  { scale: 1.4, yPercent: -14, ease: 'none' },
  0,
)

/* Foreground vignette — strongest lateral “push” */
zoomTl.fromTo(
  zoomFg,
  { scale: 1, yPercent: 0 },
  { scale: 1.8, yPercent: -20, ease: 'none' },
  0,
)

/* Typography layer — largest scale = camera rushing toward copy */
zoomTl.fromTo(
  zoomText,
  { scale: 1, yPercent: 0 },
  { scale: 3, yPercent: -12, ease: 'none' },
  0,
)

/* Keep smoother and triggers in sync on resize */
let resizeTimer
window.addEventListener(
  'resize',
  () => {
    clearTimeout(resizeTimer)
    resizeTimer = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 120)
  },
  { passive: true },
)
