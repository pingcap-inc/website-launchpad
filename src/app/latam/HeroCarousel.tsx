'use client'

import { type ReactNode, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { Pause, Play } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { LatamCopy } from './translations'

const VIDEO_ID = 'X38SWDkslNs'
const YOUTUBE_ORIGIN = 'https://www.youtube-nocookie.com'
const SLIDE_MS = 5000
const PLAYER_ENDED = 0

type Slide = 'map' | 'video'
const SLIDES: Slide[] = ['map', 'video']

/**
 * Alternates the hero map with a customer video.
 *
 * The video slide is a poster until it is clicked: a player that rotated away
 * every five seconds would never be watchable, and loading YouTube up front
 * would slow the hero for everyone. Playing stops the rotation; the end of the
 * video returns to the map and restarts it.
 */
export function HeroCarousel({
  map,
  copy,
  reducedMotion,
}: {
  map: ReactNode
  copy: LatamCopy['hero']['carousel']
  reducedMotion: boolean
}) {
  const [slide, setSlide] = useState<Slide>('map')
  const [playing, setPlaying] = useState(false)
  // Hovering or focusing the poster holds it, so it can't vanish mid-click.
  const [held, setHeld] = useState(false)
  // null until the visitor uses the button; until then motion preference decides.
  const [pausedChoice, setPausedChoice] = useState<boolean | null>(null)
  const paused = pausedChoice ?? reducedMotion
  const iframeRef = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    if (paused || held || playing) return
    const timer = window.setTimeout(
      () => setSlide((current) => (current === 'map' ? 'video' : 'map')),
      SLIDE_MS
    )
    return () => window.clearTimeout(timer)
  }, [slide, paused, held, playing])

  useEffect(() => {
    if (!playing) return
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== YOUTUBE_ORIGIN) return
      if (event.source !== iframeRef.current?.contentWindow) return
      if (typeof event.data !== 'string') return
      try {
        const message = JSON.parse(event.data)
        if (message.event === 'onStateChange' && message.info === PLAYER_ENDED) {
          setPlaying(false)
          setSlide('map')
        }
      } catch {
        // Not a player event.
      }
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [playing])

  // The player only reports its state once it has been asked to.
  const subscribeToPlayer = () => {
    const player = iframeRef.current?.contentWindow
    player?.postMessage(JSON.stringify({ event: 'listening' }), YOUTUBE_ORIGIN)
    player?.postMessage(
      JSON.stringify({ event: 'command', func: 'addEventListener', args: ['onStateChange'] }),
      YOUTUBE_ORIGIN
    )
  }

  const goTo = (next: Slide) => {
    setPlaying(false)
    setHeld(false)
    setSlide(next)
  }

  const slideClass = (name: Slide) =>
    cn(
      'col-start-1 row-start-1 min-w-0 transition-[opacity,visibility] duration-700 motion-reduce:transition-none',
      slide === name ? 'visible opacity-100' : 'invisible opacity-0'
    )

  return (
    <div role="group" aria-roledescription="carousel" aria-label={copy.label} className="w-full">
      <div className="grid items-center">
        <div className={slideClass('map')}>{map}</div>

        <div className={slideClass('video')}>
          <div className="mx-auto w-full max-w-[640px]">
            <div className="relative aspect-video w-full overflow-hidden border border-carbon-800 bg-bg-primary">
              {playing ? (
                <iframe
                  ref={iframeRef}
                  src={`${YOUTUBE_ORIGIN}/embed/${VIDEO_ID}?autoplay=1&rel=0&playsinline=1&enablejsapi=1`}
                  title={copy.videoTitle}
                  allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  onLoad={subscribeToPlayer}
                  className="absolute inset-0 h-full w-full"
                />
              ) : (
                <button
                  type="button"
                  aria-label={`${copy.playVideo}: ${copy.videoTitle}`}
                  onClick={() => {
                    setHeld(false)
                    setPlaying(true)
                  }}
                  onPointerEnter={(event) => event.pointerType === 'mouse' && setHeld(true)}
                  onPointerLeave={() => setHeld(false)}
                  onFocus={() => setHeld(true)}
                  onBlur={() => setHeld(false)}
                  className="group absolute inset-0 h-full w-full"
                >
                  <Image
                    src="/images/latam-bling-video-poster.jpg"
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 45vw, 100vw"
                    className="object-cover"
                  />
                  {/* Below centre: the poster's two logos fill the middle. */}
                  <span className="absolute left-1/2 top-[82%] flex h-12 w-12 sm:h-14 sm:w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand-red-primary text-text-inverse transition-transform duration-200 ease-in-out group-hover:scale-110">
                    <Play className="ml-0.5 h-6 w-6 fill-current" strokeWidth={1.5} />
                  </span>
                </button>
              )}
            </div>
            <p className="mt-4 text-center text-body-md text-carbon-400">{copy.videoTitle}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 flex items-center justify-center gap-1">
        {SLIDES.map((name) => (
          <button
            key={name}
            type="button"
            aria-label={name === 'map' ? copy.showMap : copy.showVideo}
            aria-current={slide === name}
            onClick={() => goTo(name)}
            className="group flex h-8 items-center px-1"
          >
            <span
              className={cn(
                'block h-1 w-8 transition-colors duration-200',
                slide === name ? 'bg-text-inverse' : 'bg-carbon-700 group-hover:bg-carbon-500'
              )}
            />
          </button>
        ))}
        <button
          type="button"
          aria-label={paused ? copy.resume : copy.pause}
          onClick={() => setPausedChoice(!paused)}
          className="flex h-8 w-8 items-center justify-center text-carbon-400 transition-colors duration-200 hover:text-text-inverse"
        >
          {paused ? (
            <Play className="h-4 w-4" strokeWidth={1.5} />
          ) : (
            <Pause className="h-4 w-4" strokeWidth={1.5} />
          )}
        </button>
      </div>
    </div>
  )
}
