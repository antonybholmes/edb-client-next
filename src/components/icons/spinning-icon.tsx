import { ReactNode, useEffect, useRef } from 'react'

import gsap from 'gsap'

export function SpinningIcon({
  spinning = true,
  duration = 2,
  children,
}: {
  spinning?: boolean
  duration?: number
  children: ReactNode
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const tweenRef = useRef<any>(null)

  useEffect(() => {
    if (!spinning && tweenRef.current) {
      tweenRef.current.kill()
      tweenRef.current = null
      return
    }

    tweenRef.current = gsap.to(ref.current, {
      rotation: '+=360',
      duration,
      repeat: -1,
      ease: 'none',
      transformOrigin: '50% 50%',
    })
  }, [spinning, duration])

  return (
    <span ref={ref} className="inline-flex items-center justify-center">
      {children}
    </span>
  )
}
