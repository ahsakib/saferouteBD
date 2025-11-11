"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { RouteCard } from "@/components/route-card"
import { RouteDetails } from "@/components/route-details"
import { translations } from "@/lib/i18n"
import routesData from "@/lib/data/routes.json"

export default function RoutesPage() {
  const [language, setLanguage] = useState<"en" | "bn">("en")
  const [selectedRouteId, setSelectedRouteId] = useState<string>(routesData.routes[0].id)
  const t = translations[language]

  const selectedRoute = routesData.routes.find((r) => r.id === selectedRouteId)

  return (
    <div className="min-h-screen bg-background">
      <Navbar language={language} onLanguageChange={setLanguage} />

      <main className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">{t.routes.title}</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Routes List */}
          <div className="lg:col-span-1 space-y-3">
            <h2 className="font-semibold text-foreground text-sm uppercase tracking-wide">{t.routes.selectRoute}</h2>
            {routesData.routes.map((route) => (
              <RouteCard
                key={route.id}
                id={route.id}
                name={route.name}
                fromLocation={route.fromLocation}
                toLocation={route.toLocation}
                distance={route.distance}
                estimatedTime={route.estimatedTime}
                safetyScore={route.safetyScore}
                difficulty={route.difficulty}
                hazardsCount={route.hazardsOnRoute.length}
                isSelected={selectedRouteId === route.id}
                onSelect={setSelectedRouteId}
              />
            ))}
          </div>

          {/* Route Details */}
          <div className="lg:col-span-2">{selectedRoute && <RouteDetails route={selectedRoute} />}</div>
        </div>
      </main>
    </div>
  )
}
