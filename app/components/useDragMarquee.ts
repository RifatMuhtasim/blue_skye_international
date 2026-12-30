import { useEffect, type RefObject } from 'react'

const GLIDE_MS = 325 // how quickly a flick slows down
const MIN_SPEED = 0.02 // px per ms; below this the glide is over
const MAX_SPEED = 2.5 // px per ms; keeps a hard flick to about 800px, so visitors don't lose their place

/**
 * Lets visitors slide a `.marquee` by mouse drag, touch swipe or sideways trackpad scroll.
 * It moves the playhead of the CSS animation instead of scrolling, so there is no scrollbar and the loop
 * stays endless both ways. Without the animation (reduced motion) it does nothing.
 */
export function useDragMarquee(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const marquee = ref.current
    const track = marquee?.firstElementChild as HTMLElement | null | undefined
    if (!marquee || !track) return

    let pointer: number | null = null
    let lastX = 0
    let lastTime = 0
    let speed = 0
    let frame = 0

    /** Shift the logos by `px` (positive = right). Half the track is one full loop of the animation. */
    const shift = (px: number) => {
      const animation = track.getAnimations()[0]
      const loop = Number(animation?.effect?.getComputedTiming().duration)
      const width = track.offsetWidth / 2
      if (!animation || !loop || !width) return
      const time = Number(animation.currentTime) - (px / width) * loop
      animation.currentTime = ((time % loop) + loop) % loop
    }

    const glide = (from: number) => {
      frame = requestAnimationFrame((now) => {
        const elapsed = Math.max(0, now - from)
        shift(speed * elapsed)
        speed *= Math.exp(-elapsed / GLIDE_MS)
        if (Math.abs(speed) > MIN_SPEED) glide(now)
      })
    }

    const onDown = (e: PointerEvent) => {
      if (pointer !== null || e.button !== 0) return
      cancelAnimationFrame(frame)
      pointer = e.pointerId
      lastX = e.clientX
      lastTime = e.timeStamp
      speed = 0
      marquee.setPointerCapture(pointer)
      marquee.dataset.dragging = ''
    }
    const onMove = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return
      const moved = e.clientX - lastX
      const elapsed = e.timeStamp - lastTime
      shift(moved)
      if (elapsed > 0) speed = 0.7 * (moved / elapsed) + 0.3 * speed
      lastX = e.clientX
      lastTime = e.timeStamp
    }
    const onEnd = (e: PointerEvent) => {
      if (e.pointerId !== pointer) return
      pointer = null
      delete marquee.dataset.dragging
      // Glide on after a flick, but not after holding still or when the page took over for a vertical scroll.
      if (e.type === 'pointerup' && e.timeStamp - lastTime < 80) {
        speed = Math.max(-MAX_SPEED, Math.min(MAX_SPEED, speed))
        glide(performance.now())
      }
    }
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || !track.getAnimations().length) return
      e.preventDefault() // otherwise a sideways scroll can trigger the browser's back gesture
      cancelAnimationFrame(frame)
      shift(-e.deltaX)
    }

    marquee.addEventListener('pointerdown', onDown)
    marquee.addEventListener('pointermove', onMove)
    marquee.addEventListener('pointerup', onEnd)
    marquee.addEventListener('pointercancel', onEnd)
    marquee.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      cancelAnimationFrame(frame)
      marquee.removeEventListener('pointerdown', onDown)
      marquee.removeEventListener('pointermove', onMove)
      marquee.removeEventListener('pointerup', onEnd)
      marquee.removeEventListener('pointercancel', onEnd)
      marquee.removeEventListener('wheel', onWheel)
    }
  }, [ref])
}
