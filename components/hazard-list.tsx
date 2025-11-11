"use client"

import { useEffect, useMemo, useState } from "react"
import { translations } from "@/lib/i18n"
import { Badge } from "@/components/ui/badge"
import { getData } from "@/lib/storage"
import { CheckCircle2 } from "lucide-react"

interface HazardListProps {
  language: "en" | "bn"
  activeHazard?: string
  onHazardSelect: (hazardId: string) => void
}

export function HazardList({ language, activeHazard, onHazardSelect }: HazardListProps) {
  // ✅ mount gate to avoid SSR/CSR mismatch
  const [mounted, setMounted] = useState(false)
  const [hazards, setHazards] = useState(() => [] as ReturnType<typeof getData>["hazards"])

  useEffect(() => {
    setMounted(true)
    const load = () => setHazards(getData().hazards)
    load()

    const onStorage = () => load()
    const onChanged = () => load()
    window.addEventListener("storage", onStorage)
    window.addEventListener("hazards:changed", onChanged)

    const onVis = () => document.visibilityState === "visible" && load()
    document.addEventListener("visibilitychange", onVis)

    return () => {
      window.removeEventListener("storage", onStorage)
      window.removeEventListener("hazards:changed", onChanged)
      document.removeEventListener("visibilitychange", onVis)
    }
  }, [])

  const t = translations[language]
  const unknownLocation = language === "bn" ? "অজানা লোকেশন" : "Unknown location"
  const noDescription = language === "bn" ? "কোনও বর্ণনা নেই" : "No description"

  const typeLabels: Record<string, string> = useMemo(
    () => ({
      flooding: language === "bn" ? "জলাবদ্ধতা" : "Flooding",
      road_closure: language === "bn" ? "সড়ক বন্ধ" : "Road closure",
      power_outage: language === "bn" ? "বিদ্যুৎ বিভ্রাট" : "Power outage",
      rally: language === "bn" ? "সমাবেশ" : "Rally",
      accident: language === "bn" ? "দুর্ঘটনা" : "Accident",
      pothole: language === "bn" ? "গর্ত" : "Pothole",
    }),
    [language],
  )

  const severityColors: Record<string, string> = {
    high: "bg-destructive text-destructive-foreground",
    medium: "bg-yellow-500/15 text-yellow-700",
    low: "bg-emerald-500/15 text-emerald-700",
  }

  return (
    <div className="space-y-4" suppressHydrationWarning>
      <h3 className="font-semibold">{t.map.filters}</h3>

      {/* ⬇️ SSR-এ skeleton/empty render; client mount-এর পর আসল list */}
      {!mounted ? (
        <div className="space-y-3">
          <div className="h-16 rounded-lg bg-muted/40 animate-pulse" />
          <div className="h-16 rounded-lg bg-muted/40 animate-pulse" />
          <div className="h-16 rounded-lg bg-muted/40 animate-pulse" />
        </div>
      ) : (
        hazards.map((hazard) => (
          <button
            key={hazard.id}
            onClick={() => onHazardSelect(hazard.id)}
            className={`w-full text-left p-4 rounded-lg border transition hover:bg-muted/60 ${
              activeHazard === hazard.id ? "bg-muted/80" : ""
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="flex-1">
                <p className="font-medium">{hazard.location || unknownLocation}</p>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {hazard.description || noDescription}
                </p>
                <div className="flex gap-2 mt-2">
                  <Badge variant="outline" className="text-xs">
                    {typeLabels[hazard.type] || hazard.type}
                  </Badge>
                  <Badge className={`text-xs ${severityColors[hazard.severity]}`}>{hazard.severity}</Badge>
                </div>
              </div>
              <div className="flex-shrink-0">
                {hazard.verified && <CheckCircle2 className="w-4 h-4 text-primary" />}
              </div>
            </div>
          </button>
        ))
      )}
    </div>
  )
}
