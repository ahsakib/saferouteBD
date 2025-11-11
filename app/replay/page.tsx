"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { RouteReplay } from "@/components/route-replay"
import { translations } from "@/lib/i18n"
import routesData from "@/lib/data/routes.json"

export default function ReplayPage() {
  const [language, setLanguage] = useState<"en" | "bn">("en")
  const [selectedRouteId, setSelectedRouteId] = useState<string>(routesData.routes[0].id)
  const t = translations[language]

  const selectedRoute = routesData.routes.find((r) => r.id === selectedRouteId)

  return (
    <div className="min-h-screen bg-background">
      <Navbar language={language} onLanguageChange={setLanguage} />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">{t.replay.title}</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Route Selection */}
          <div className="lg:col-span-1 space-y-3">
            <h2 className="font-semibold text-foreground text-sm uppercase tracking-wide">Available Routes</h2>
            <div className="space-y-2">
              {routesData.routes.map((route) => (
                <button
                  key={route.id}
                  onClick={() => setSelectedRouteId(route.id)}
                  className={`w-full p-3 text-left rounded-lg border transition ${
                    selectedRouteId === route.id
                      ? "bg-primary/10 border-primary"
                      : "bg-card border-border hover:bg-muted"
                  }`}
                >
                  <p className="font-semibold text-sm text-foreground">{route.name}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {route.fromLocation} → {route.toLocation}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Replay Component */}
          <div className="lg:col-span-2">{selectedRoute && <RouteReplay route={selectedRoute} />}</div>
        </div>
      </main>
    </div>
  )
}
