import { useEffect, useRef, useState } from 'react'

// Radius (in px) kept between the real desktop cursor and the custom ring —
// the ring never sits exactly on top of the pointer, it always orbits it
// at this distance and eases along as the mouse moves.
const GAP_RADIUS = 26

export default function CustomCursor() {
  const ringRef = useRef(null)
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)
  const [hidden, setHidden] = useState(true)

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    setEnabled(isFinePointer)
    if (!isFinePointer) return

    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let ringX = mouseX
    let ringY = mouseY
    let angle = -45 // degrees, direction of the gap offset
    let raf

    const onMove = (e) => {
      const dx = e.clientX - mouseX
      const dy = e.clientY - mouseY
      // only update the offset angle when the pointer is actually moving,
      // so the ring keeps trailing from a consistent direction at rest
      if (Math.hypot(dx, dy) > 2) {
        angle = Math.atan2(dy, dx) * (180 / Math.PI)
      }
      mouseX = e.clientX
      mouseY = e.clientY
      setHidden(false)
      const target = e.target
      setHovering(!!target.closest('a, button, input, textarea, select, [role="button"], .cursor-hover'))
    }

    const onLeaveWindow = () => setHidden(true)
    const onEnterWindow = () => setHidden(false)

    const animate = () => {
      const rad = ((angle + 180) * Math.PI) / 180
      const targetX = mouseX + Math.cos(rad) * GAP_RADIUS
      const targetY = mouseY + Math.sin(rad) * GAP_RADIUS
      ringX += (targetX - ringX) * 0.16
      ringY += (targetY - ringY) * 0.16
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`
      }
      raf = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove)
    document.documentElement.addEventListener('mouseleave', onLeaveWindow)
    document.documentElement.addEventListener('mouseenter', onEnterWindow)
    raf = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMove)
      document.documentElement.removeEventListener('mouseleave', onLeaveWindow)
      document.documentElement.removeEventListener('mouseenter', onEnterWindow)
      cancelAnimationFrame(raf)
    }
  }, [])

  if (!enabled) return null

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 w-7 h-7 rounded-full pointer-events-none z-[9999] border-2 transition-[opacity,background-color,border-color,width,height] duration-200 ease-out ${
        hidden ? 'opacity-0' : 'opacity-100'
      } ${
        hovering
          ? 'w-10 h-10 border-primary bg-primary/30'
          : 'border-primary bg-primary/10'
      }`}
    />
  )
}
