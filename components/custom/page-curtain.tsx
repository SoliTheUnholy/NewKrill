"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { createContext, useCallback, useContext, useLayoutEffect, useRef, type ComponentProps, type ReactNode } from "react"
import styles from "./page-curtain.module.css"

type Navigate = (action: () => void) => void
const CurtainContext = createContext<Navigate>((action) => action())
export const usePageCurtain = () => useContext(CurtainContext)

function canAnimate(curtain: HTMLDivElement | null): curtain is HTMLDivElement {
  return !!curtain?.showPopover && !window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

function play(curtain: HTMLDivElement, phase: "cover" | "reveal") {
  curtain.dataset.phase = phase
  return Promise.allSettled(curtain.getAnimations().map(animation => animation.finished))
}

export function PageCurtain({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const previous = useRef(pathname)
  const overlay = useRef<HTMLDivElement>(null)
  const committed = useRef<(() => void) | null>(null)
  const generation = useRef(0)

  useLayoutEffect(() => {
    if (previous.current === pathname) return
    previous.current = pathname
    if (committed.current) {
      committed.current()
      return
    }

    // History traversal is already committed. Reveal the destination before its first paint.
    const curtain = overlay.current
    if (!canAnimate(curtain)) return
    const id = ++generation.current
    curtain.showPopover()
    void play(curtain, "reveal").then(() => {
      if (id === generation.current) curtain.hidePopover()
    })
  }, [pathname])

  const navigate = useCallback(async (action: () => void) => {
    const curtain = overlay.current
    if (!canAnimate(curtain)) {
      action()
      return
    }
    if (curtain.matches(":popover-open")) return

    const id = ++generation.current
    let timeout: number | undefined
    try {
      curtain.showPopover()
      await play(curtain, "cover")
      if (id !== generation.current) return
      const ready = new Promise<void>(resolve => {
        committed.current = resolve
        timeout = window.setTimeout(resolve, 4000)
      })
      action()
      await ready
      committed.current = null
      await play(curtain, "reveal")
    } finally {
      window.clearTimeout(timeout)
      if (id === generation.current) {
        committed.current = null
        curtain.hidePopover()
        delete curtain.dataset.phase
      }
    }
  }, [])

  return (
    <CurtainContext.Provider value={navigate}>
      {children}
      <div ref={overlay} className={styles.curtain} popover="manual" aria-hidden="true" />
    </CurtainContext.Provider>
  )
}

export function CurtainLink({ href, replace, scroll, ...props }: Omit<ComponentProps<typeof Link>, "href" | "onNavigate" | "as"> & { href: string }) {
  const navigate = usePageCurtain()
  const router = useRouter()
  return (
    <Link {...props} href={href} replace={replace} scroll={scroll} onNavigate={event => {
      const target = new URL(href, window.location.href)
      if (target.origin !== location.origin || target.pathname === location.pathname) return
      event.preventDefault()
      navigate(() => {
        if (replace) router.replace(href, { scroll })
        else router.push(href, { scroll })
      })
    }} />
  )
}
