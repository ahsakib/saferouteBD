"use client"

import { useState } from "react"
import dynamic from "next/dynamic"
import { Navbar } from "@/components/navbar"
import { HazardList } from "@/components/hazard-list"
import { translations } from "@/lib/i18n"

const MapView = dynamic(() => import("@/components/map-view").then((mod) => ({ default: mod.MapView })), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full bg-muted flex items-center justify-center rounded-lg">Loading map...</div>
  ),
})

export default function MapPage() {
  const [language, setLanguage] = useState<"en" | "bn">("en")
  const [activeHazard, setActiveHazard] = useState<string | undefined>()
  const t = translations[language]

  return (
    <div className="min-h-screen bg-background">
      <Navbar language={language} onLanguageChange={setLanguage} />

      <main className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">{t.map.title}</h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1 bg-card rounded-lg p-4 border border-border h-fit">
            <HazardList language={language} activeHazard={activeHazard} onHazardSelect={setActiveHazard} />
          </div>

          {/* Map */}
          <div className="lg:col-span-3">
            <MapView activeHazard={activeHazard} />
          </div>
        </div>
      </main>
    </div>
  )
}
