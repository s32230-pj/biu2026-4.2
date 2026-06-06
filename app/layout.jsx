'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import './globals.css'

function Nav() {
  const pathname = usePathname()

  const links = [
    { href: '/', label: 'Start' },
    { href: '/filmy', label: 'Filmy' },
  ]

  return (
    <nav className="site-nav" aria-label="Glowna nawigacja">
      {links.map((link) => {
        const isActive =
          link.href === '/' ? pathname === '/' : pathname.startsWith(link.href)

        return (
          <Link
            aria-current={isActive ? 'page' : undefined}
            className={isActive ? 'active' : undefined}
            href={link.href}
            key={link.href}
          >
            {link.label}
          </Link>
        )
      })}
    </nav>
  )
}

export default function RootLayout({ children }) {
  return (
    <html lang="pl">
      <body>
        <div id="root">
          <Nav />
          {children}
        </div>
      </body>
    </html>
  )
}
