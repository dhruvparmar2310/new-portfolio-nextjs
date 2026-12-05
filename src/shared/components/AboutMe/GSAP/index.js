import { useEffect, useLayoutEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
  ScrollTrigger.config({ ignoreMobileResize: true })
}

// useLayoutEffect on the client, useEffect during SSR (no Next.js warning)
export const useIsoLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect

export const MOTION = '(prefers-reduced-motion: no-preference)'
export const DESKTOP = '(min-width: 992px)'

export { gsap, ScrollTrigger }