export const ROUTES = {
  home: '/',
  terms: '/termos-de-uso',
  privacy: '/politica-de-privacidade',
} as const

export type AppRoute = (typeof ROUTES)[keyof typeof ROUTES]

export const NAVIGATE_EVENT = 'nexus:navigate'

export function normalizeRoute(pathname: string): AppRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/'
  if (cleaned === ROUTES.terms) return ROUTES.terms
  if (cleaned === ROUTES.privacy) return ROUTES.privacy
  return ROUTES.home
}

export function getCurrentRoute(): AppRoute {
  if (typeof window === 'undefined') return ROUTES.home
  return normalizeRoute(window.location.pathname)
}

export function scrollToSection(hash: string): void {
  const id = hash.replace(/^#/, '')
  if (!id) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }

  let attempts = 0
  const tryScroll = () => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
    if (attempts < 10) {
      attempts += 1
      window.setTimeout(tryScroll, 30)
    }
  }

  window.requestAnimationFrame(tryScroll)
}

export function navigateTo(route: AppRoute, hash?: string): void {
  if (typeof window === 'undefined') return

  const cleanHash = hash ? `#${hash.replace(/^#/, '')}` : ''
  const targetUrl = `${route}${cleanHash}`
  const currentUrl = `${normalizeRoute(window.location.pathname)}${window.location.hash}`

  if (currentUrl !== targetUrl) {
    window.history.pushState({}, '', targetUrl)
  }

  window.dispatchEvent(new CustomEvent(NAVIGATE_EVENT, { detail: { route, hash } }))

  if (hash) {
    scrollToSection(hash)
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }
}

export function isModifiedEvent(e: React.MouseEvent<HTMLAnchorElement>): boolean {
  return e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0
}
