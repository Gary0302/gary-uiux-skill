'use client'

/**
 * 輪播。底層：embla-carousel-react 8.6（穩定版）。
 * 預設不自動播放；真的需要時傳 autoplayMs，會附暫停鈕並遵守 reduced motion。
 */
import Autoplay from 'embla-carousel-autoplay'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react'
import * as React from 'react'
import { cn } from './cn'

type CarouselProps = {
  label: string
  children: React.ReactNode
  /** 每張寬度，用 flex-basis class 控制。例：'basis-full sm:basis-1/2 lg:basis-1/3' */
  slideClassName?: string
  loop?: boolean
  autoplayMs?: number
  className?: string
}

export function Carousel({
  label,
  children,
  slideClassName = 'basis-full',
  loop = false,
  autoplayMs,
  className,
}: CarouselProps) {
  const slides = React.Children.toArray(children)
  const reducedMotion = usePrefersReducedMotion()
  const plugins = React.useMemo(
    () =>
      autoplayMs && !reducedMotion
        ? [Autoplay({ delay: autoplayMs, stopOnFocusIn: true, stopOnMouseEnter: true, stopOnInteraction: true })]
        : [],
    [autoplayMs, reducedMotion],
  )
  const [viewportRef, api] = useEmblaCarousel(
    { loop, align: 'start', containScroll: 'trimSnaps', duration: reducedMotion ? 0 : 25 },
    plugins,
  )
  const [state, setState] = React.useState({ index: 0, snaps: 0, prev: false, next: false, playing: false })

  React.useEffect(() => {
    if (!api) return
    const sync = () =>
      setState({
        index: api.selectedScrollSnap(),
        snaps: api.scrollSnapList().length,
        prev: api.canScrollPrev(),
        next: api.canScrollNext(),
        playing: api.plugins()?.autoplay?.isPlaying() ?? false,
      })
    sync()
    api.on('select', sync).on('reInit', sync).on('autoplay:play', sync).on('autoplay:stop', sync)
    return () => {
      api.off('select', sync).off('reInit', sync).off('autoplay:play', sync).off('autoplay:stop', sync)
    }
  }, [api])

  const toggleAutoplay = () => {
    const autoplay = api?.plugins()?.autoplay
    if (autoplay) (autoplay.isPlaying() ? autoplay.stop : autoplay.play)()
  }

  return (
    <section
      aria-roledescription="輪播"
      aria-label={label}
      className={cn('min-w-0', className)}
      onKeyDown={(event) => {
        if (event.target instanceof HTMLElement && event.target.closest('input,textarea,select')) return
        if (event.key === 'ArrowLeft') api?.scrollPrev()
        if (event.key === 'ArrowRight') api?.scrollNext()
      }}
    >
      <div ref={viewportRef} className="relative overflow-hidden">
        {/* 間距做在 slide 的 padding，Embla 才算得準；不要用 gap + loop */}
        <div className="-ml-4 flex touch-pan-y">
          {slides.map((slide, i) => (
            <div
              key={i}
              role="group"
              aria-roledescription="投影片"
              aria-label={`第 ${i + 1} 張，共 ${slides.length} 張`}
              className={cn('min-w-0 shrink-0 grow-0 pl-4', slideClassName)}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>

      {state.snaps > 1 && (
        <div className="mt-3 flex items-center gap-2">
          <IconButton label="上一張" disabled={!state.prev} onClick={() => api?.scrollPrev()}>
            <ChevronLeft />
          </IconButton>
          <IconButton label="下一張" disabled={!state.next} onClick={() => api?.scrollNext()}>
            <ChevronRight />
          </IconButton>
          {plugins.length > 0 && (
            <IconButton label={state.playing ? '暫停自動播放' : '開始自動播放'} onClick={toggleAutoplay}>
              {state.playing ? <Pause /> : <Play />}
            </IconButton>
          )}
          <p className="ml-auto text-sm tabular-nums text-muted-foreground" aria-live={state.playing ? 'off' : 'polite'}>
            {state.index + 1} / {state.snaps}
          </p>
        </div>
      )}
    </section>
  )
}

function IconButton({ label, children, ...props }: React.ComponentProps<'button'> & { label: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      className="grid size-11 place-items-center rounded-control border bg-card transition-colors hover:bg-accent disabled:opacity-40 [&_svg]:size-4"
      {...props}
    >
      {children}
    </button>
  )
}

function usePrefersReducedMotion() {
  return React.useSyncExternalStore(
    (notify) => {
      const query = window.matchMedia('(prefers-reduced-motion: reduce)')
      query.addEventListener('change', notify)
      return () => query.removeEventListener('change', notify)
    },
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    () => false,
  )
}
