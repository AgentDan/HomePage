import React, { useId, useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/** Фон по умолчанию — море: `client/public/video/video1.mp4` */
export const VANQUISH_HERO_VIDEO = '/video/video1.mp4'

/** Запасной ролик (яхта и т.п.), если передать в `videoSrc`. */
export const VANQUISH_REMOTE_VIDEO =
  'https://assets.bravoureprojects.com/videos_local/VQ40_IB.mp4'

/**
 * Hero: 300vh скролла + pin на весь экран (GSAP), видео на фоне, SVG — чёрный rect с маской по тексту
 * (белый прямоугольник маски + чёрный текст = «окна» к видео). GSAP: scale текста в маске при скролле.
 */
export default function VanquishHero({
  videoSrc = VANQUISH_HERO_VIDEO,
  posterSrc,
  maskText = 'OCEAN',
}) {
  const maskId = `text-mask-${useId().replace(/:/g, '')}`
  const heroRef = useRef(null)
  const pinnedRef = useRef(null)
  const maskTextGroupRef = useRef(null)

  useLayoutEffect(() => {
    const hero = heroRef.current
    const pinned = pinnedRef.current
    const textGroup = maskTextGroupRef.current
    if (!hero || !pinned || !textGroup) return

    const ctx = gsap.context(() => {
      // pin: весь блок (видео + маска) остаётся в окне на длине скролла секции — буквы не «уезжают» вверх
      gsap.fromTo(
        textGroup,
        { scale: 1, svgOrigin: '600 200' },
        {
          scale: 6,
          svgOrigin: '600 200',
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom bottom',
            pin: pinned,
            pinSpacing: true,
            scrub: true,
            anticipatePin: 1,
          },
        },
      )
    }, hero)

    const onResize = () => {
      ScrollTrigger.refresh()
    }
    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('resize', onResize)
      ctx.revert()
    }
  }, [])

  return (
    <section ref={heroRef} className="hero h-[300vh] w-full">
      <div
        ref={pinnedRef}
        className="relative h-svh min-h-[500px] w-full overflow-hidden md:min-h-[600px]"
      >
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          {...(posterSrc ? { poster: posterSrc } : {})}
          aria-hidden
        >
          <source src={videoSrc} type="video/mp4" />
        </video>

        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 1200 400"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden
        >
          <defs>
            <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="400">
              <rect width="100%" height="100%" fill="white" />
              <g ref={maskTextGroupRef}>
                <text
                  x="600"
                  y="200"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="black"
                  style={{ fontSize: 200, fontWeight: 900 }}
                >
                  {maskText}
                </text>
              </g>
            </mask>
          </defs>

          <rect width="100%" height="100%" fill="black" mask={`url(#${maskId})`} />
        </svg>
      </div>
    </section>
  )
}
