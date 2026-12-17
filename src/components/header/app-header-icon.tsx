'use client'

import { config } from '@/config'

import { useAppInfo } from '@/components/edb/edb-settings'
import { useReducedMotion } from '@/hooks/reduced-motion'
import { COLOR_BLACK } from '@/lib/color/color'
import gsap from 'gsap'
import { useEffect, useRef, useState } from 'react'
import { BaseImage } from '../base-image'
import { AppIcon } from '../icons/app-icon'
import { HomeIcon } from '../icons/home-icon'
import { CenterRow } from '../layout/center-row'
import { ButtonLink } from '../link/button-link'

const TIMELINE_DURATION = 0.4
const TIMELINE_EASE = 'power1.out'

export function AppHeaderIcon({
  showAppIcon = true,
}: {
  showAppIcon?: boolean
}) {
  const { appInfo } = useAppInfo()
  const { reducedMotion } = useReducedMotion()

  const [hover, setHover] = useState(false)
  const iconRef = useRef<HTMLDivElement>(null)
  const homeRef = useRef<HTMLDivElement>(null)
  const timelineRef = useRef<gsap.core.Timeline>(null)

  useEffect(() => {
    if (!iconRef.current || !homeRef.current) {
      return
    }

    if (!reducedMotion) {
      timelineRef.current = gsap
        .timeline({ paused: true })
        .to(
          iconRef.current,
          {
            opacity: 0,
            duration: TIMELINE_DURATION,
            ease: TIMELINE_EASE,
          },
          0
        )
        .to(
          iconRef.current,
          {
            y: '25%',
            duration: TIMELINE_DURATION,
            ease: TIMELINE_EASE,
          },
          '<0.1'
        )
        .fromTo(
          homeRef.current,
          {
            y: '-25%',
          },
          {
            y: '0%',
            duration: TIMELINE_DURATION,
            ease: TIMELINE_EASE,
          },
          0
        )
        .to(
          homeRef.current,
          {
            opacity: 1,
            duration: TIMELINE_DURATION,
            ease: TIMELINE_EASE,
          },
          '<0.1'
        )
    } else {
      timelineRef.current = gsap
        .timeline({ paused: true })
        .set(iconRef.current, { opacity: 0 })
        .set(homeRef.current, { opacity: 1 })
    }

    return () => {
      timelineRef.current?.kill()
      timelineRef.current = null
    }
  }, [reducedMotion])

  useEffect(() => {
    if (hover) {
      timelineRef.current?.play()
    } else {
      timelineRef.current?.reverse()
    }
  }, [hover])

  const color = appInfo
    ? Array.isArray(appInfo.color)
      ? appInfo.color[0]
      : (appInfo.color ?? COLOR_BLACK)
    : null

  return (
    <ButtonLink
      href="/"
      title={`${config.name} Home`}
      size="header"
      rounded="none"
      variant="flat"
      aspect="icon"
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      className="relative"
    >
      <CenterRow
        ref={iconRef}
        className="z-10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      >
        {showAppIcon && appInfo ? (
          <AppIcon appInfo={appInfo} size={2} borderSize={0} />
        ) : (
          <BaseImage
            src="/favicon.svg"
            //width={512}
            //height={512}
            alt={config.name}
            className="w-8 aspect-square shrink-0"
          />
        )}
      </CenterRow>

      <CenterRow
        ref={homeRef}
        className="z-0 opacity-0 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
      >
        <HomeIcon
          stroke=""
          style={{
            fill: color ?? 'var(--color-theme)',
            stroke: color ?? 'var(--color-theme)',
          }}
        />
      </CenterRow>
    </ButtonLink>
  )
}
