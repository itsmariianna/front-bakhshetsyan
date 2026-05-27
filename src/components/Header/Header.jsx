import { useState, useEffect, useRef } from 'react'
import './Header.css'


const navItems = [
  { label: 'Demos', href: '/', submenu: ['Demo 1', 'Demo 2', 'Demo 3'] },
  { label: 'Post', href: '/', submenu: ['Post Header', 'Post Layout', 'Share Buttons', 'Gallery Post', 'Video Post'] },
  { label: 'Features', href: '/', submenu: ['Feature 1', 'Feature 2', 'Feature 3'] },
  { label: 'Categories', href: '/', submenu: ['Lifestyle', 'Style', 'Travel', 'Food'] },
  { label: 'Shop', href: '/', submenu: ['Products', 'Cart', 'Checkout'] },
  { label: 'Buy Now', href: '/' },
]

export default function Header({ searchQuery, onSearchChange }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [openSubmenu, setOpenSubmenu] = useState(null)
  const [navHidden, setNavHidden] = useState(false)
  const [searchActive, setSearchActive] = useState(false)
  const [searchClosing, setSearchClosing] = useState(false)
  const headerTopRef = useRef(null)
  const lastScrollY = useRef(0)
  const stickyScrollStart = useRef(null)
  const searchInputRef = useRef(null)

  const closeSearch = () => {
    setSearchClosing(true)
    setTimeout(() => {
      setSearchActive(false)
      setSearchClosing(false)
    }, 220)
  }

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const logoBarHeight = headerTopRef.current
        ? headerTopRef.current.offsetHeight
        : 0

      if (currentScrollY <= logoBarHeight) {
        setNavHidden(false)
        stickyScrollStart.current = null
      } else {
        if (currentScrollY > lastScrollY.current) {
          if (stickyScrollStart.current === null) {
            stickyScrollStart.current = currentScrollY
          }
          if (currentScrollY - stickyScrollStart.current > 200) {
            setNavHidden(true)
          }
        } else {
          setNavHidden(false)
          stickyScrollStart.current = currentScrollY
        }
      }

      lastScrollY.current = currentScrollY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const handleClick = (e) => {
      if (e.target.closest('.mobile-menu') || e.target.closest('.hamburger')) return
      setMobileOpen(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [mobileOpen])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    if (!mobileOpen) setOpenSubmenu(null)
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  useEffect(() => {
    if (searchActive) {
      searchInputRef.current?.focus()
    } else {
      onSearchChange('')
    }
  }, [searchActive])

  useEffect(() => {
    if (!searchActive) return
    const handleKey = (e) => { if (e.key === 'Escape') closeSearch() }
    document.addEventListener('keydown', handleKey)
    return () => document.removeEventListener('keydown', handleKey)
  }, [searchActive])

  return (
    <>
      <div className="header-top" ref={headerTopRef}>
        <div className="header-top__inner">
          <button
            className={`hamburger${mobileOpen ? ' is-open' : ''}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle mobile menu"
          >
            <span />
            <span />
            <span />
          </button>

          <a href="/" className="logo">
            <img src="/logo.jpg" alt="Logo" className="logo-img" />
          </a>

          <div className="header-top-right">
            {searchActive ? (
              <>
                <div className={`header-search${searchClosing ? ' header-search--closing' : ''}`}>
                  <svg className="header-search__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.35-4.35" />
                  </svg>
                  <input
                    ref={searchInputRef}
                    type="text"
                    className="header-search__input"
                    placeholder="Search…"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                  />
                  <button
                    className="header-search__close"
                    onClick={closeSearch}
                    aria-label="Close search"
                  >
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M18 6 6 18M6 6l12 12" />
                    </svg>
                  </button>
                </div>
                <button
                  className="header-icon mobile-search-close"
                  onClick={closeSearch}
                  aria-label="Close search"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 6 6 18M6 6l12 12" />
                  </svg>
                </button>
              </>
            ) : (
              <button
                className="header-icon"
                aria-label="Search"
                onClick={() => setSearchActive(true)}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>

      {searchActive && (
        <div className={`mobile-search-bar${searchClosing ? ' mobile-search-bar--closing' : ''}`}>
          <div className="mobile-search-bar__inner">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              autoFocus
              type="text"
              className="mobile-search-bar__input"
              placeholder="Search…"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>
        </div>
      )}

      <nav className={`nav${navHidden ? ' nav--hidden' : ''}`}>
        <div className="nav__inner">
          <ul className="nav-list">
            {navItems.map((item) => (
              <li key={item.label} className={`nav-item${item.submenu ? ' has-submenu' : ''}`}>
                <a href={item.href} className="nav-link">
                  {item.label}
                  {item.submenu && (
                    <svg className="nav-arrow" width="18" height="14" viewBox="0 0 24 24" fill="none">
                      <path d="M5.70711 9.71069C5.31658 10.1012 5.31658 10.7344 5.70711 11.1249L10.5993 16.0123C11.3805 16.7927 12.6463 16.7924 13.4271 16.0117L18.3174 11.1213C18.708 10.7308 18.708 10.0976 18.3174 9.70708C17.9269 9.31655 17.2937 9.31655 16.9032 9.70708L12.7176 13.8927C12.3271 14.2833 11.6939 14.2832 11.3034 13.8927L7.12132 9.71069C6.7308 9.32016 6.09763 9.32016 5.70711 9.71069Z" fill="var(--clr-dark)" />
                    </svg>
                  )}
                </a>
                {item.submenu && (
                  <ul className="submenu">
                    {item.submenu.map((sub) => (
                      <li key={sub}>
                        <a href="/" className="submenu-link">
                          <span>{sub}</span>
                          <svg width="6" height="10" viewBox="0 0 6 10" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M1 1l4 4-4 4" />
                          </svg>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <div
        className={`mobile-overlay${mobileOpen ? ' is-open' : ''}`}
        onClick={() => setMobileOpen(false)}
      />

      <aside className={`mobile-menu${mobileOpen ? ' is-open' : ''}`}>
        <div className="mobile-menu__header">
          <a href="/" className="mobile-menu__logo">
            <img src="/logo.jpg" alt="Logo" className="logo-img logo-img--small" />
          </a>
          <div className="mobile-menu__header-right">
            <button
              className="mobile-menu__close"
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
        
          </div>
        </div>

        <nav className="mobile-nav">
          <ul className="mobile-nav-list">
            {navItems.map((item) => {
              const isOpen = openSubmenu === item.label
              return (
                <li key={item.label} className="mobile-nav-item">
                  <a
                    href={item.submenu ? undefined : item.href}
                    className="mobile-nav-link"
                    onClick={(e) => {
                      if (item.submenu) {
                        e.preventDefault()
                        setOpenSubmenu(isOpen ? null : item.label)
                      } else {
                        setMobileOpen(false)
                        setOpenSubmenu(null)
                      }
                    }}
                  >
                    <span>{item.label}</span>
                    {item.submenu && (
                      <svg
                        width="16" height="16" viewBox="0 0 24 24" fill="none"
                        className={`mobile-nav-arrow${isOpen ? ' is-open' : ''}`}
                      >
                        <path d="M5.70711 9.71069C5.31658 10.1012 5.31658 10.7344 5.70711 11.1249L10.5993 16.0123C11.3805 16.7927 12.6463 16.7924 13.4271 16.0117L18.3174 11.1213C18.708 10.7308 18.708 10.0976 18.3174 9.70708C17.9269 9.31655 17.2937 9.31655 16.9032 9.70708L12.7176 13.8927C12.3271 14.2833 11.6939 14.2832 11.3034 13.8927L7.12132 9.71069C6.7308 9.32016 6.09763 9.32016 5.70711 9.71069Z" fill="var(--clr-dark)" />
                      </svg>
                    )}
                  </a>
                  {item.submenu && (
                    <ul className={`mobile-submenu${isOpen ? ' is-open' : ''}`}>
                      {item.submenu.map((sub) => (
                        <li key={sub}>
                          <a
                            href="/"
                            className="mobile-submenu-link"
                            onClick={() => { setMobileOpen(false); setOpenSubmenu(null) }}
                          >
                            {sub}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>
      </aside>
    </>
  )
}
