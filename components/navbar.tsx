"use client"

import type React from "react"

import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { LanguageToggle } from "./language-toggle"
import { translations } from "@/lib/i18n"
import { Menu, X } from "lucide-react"
import { useState } from "react"

interface NavbarProps {
  language: "en" | "bn"
  onLanguageChange: (language: "en" | "bn") => void
}

export function Navbar({ language, onLanguageChange }: NavbarProps) {
  const pathname = usePathname()
  const t = translations[language]
  const [isOpen, setIsOpen] = useState(false)

  const isActive = (path: string) => pathname === path || (path !== "/" && pathname.startsWith(path))

  return (
    <nav className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg hover:opacity-90 transition">
          <div className="relative w-8 h-8">
            <Image src="/favicon.ico" alt="SafeRouteBD logo" fill className="object-contain rounded-md" priority />
          </div>
          <span className="text-foreground hidden sm:inline">SafeRouteBD</span>
        </Link>

        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-2" aria-label="Toggle menu">
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>

        <div className="hidden md:flex items-center gap-8">
          <NavItem href="/" active={isActive("/")}>
            {t.nav.home}
          </NavItem>
          <NavItem href="/map" active={isActive("/map")}>
            {t.nav.map}
          </NavItem>
          <NavItem href="/routes" active={isActive("/routes")}>
            {t.nav.routes}
          </NavItem>
          <NavItem href="/feed" active={isActive("/feed")}>
            {t.nav.feed}
          </NavItem>
          <NavItem href="/replay" active={isActive("/replay")}>
            {t.nav.replay}
          </NavItem>
        </div>

        <div className="hidden md:block">
          <LanguageToggle currentLanguage={language} onLanguageChange={onLanguageChange} />
        </div>

        {isOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-background border-b border-border py-4 px-4 space-y-3">
            <NavItem href="/" active={isActive("/")}>
              {t.nav.home}
            </NavItem>
            <NavItem href="/map" active={isActive("/map")}>
              {t.nav.map}
            </NavItem>
            <NavItem href="/routes" active={isActive("/routes")}>
              {t.nav.routes}
            </NavItem>
            <NavItem href="/feed" active={isActive("/feed")}>
              {t.nav.feed}
            </NavItem>
            <NavItem href="/replay" active={isActive("/replay")}>
              {t.nav.replay}
            </NavItem>
            <div className="pt-2 border-t border-border">
              <LanguageToggle currentLanguage={language} onLanguageChange={onLanguageChange} />
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

function NavItem({
  href,
  active,
  children,
}: {
  href: string
  active?: boolean
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      className={`transition block ${
        active ? "text-primary font-semibold border-b-2 border-primary pb-1" : "text-foreground hover:text-primary"
      }`}
    >
      {children}
    </Link>
  )
}
