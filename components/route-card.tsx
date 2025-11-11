"use client"

import { Badge } from "@/components/ui/badge"
import { Clock, MapPin, Shield } from "lucide-react"

interface RouteCardProps {
  id: string
  name: string
  fromLocation: string
  toLocation: string
  distance: number
  estimatedTime: number
  safetyScore: number
  difficulty: string
  hazardsCount: number
  isSelected?: boolean
  onSelect: (id: string) => void
}

export function RouteCard({
  id,
  name,
  fromLocation,
  toLocation,
  distance,
  estimatedTime,
  safetyScore,
  difficulty,
  hazardsCount,
  isSelected,
  onSelect,
}: RouteCardProps) {
  const difficultyColors: Record<string, string> = {
    easy: "bg-secondary text-secondary-foreground",
    moderate: "bg-accent text-accent-foreground",
    hard: "bg-destructive text-destructive-foreground",
  }

  return (
    <button
      onClick={() => onSelect(id)}
      className={`w-full p-4 rounded-lg border transition text-left ${
        isSelected ? "bg-primary/10 border-primary" : "bg-card border-border hover:bg-muted"
      }`}
    >
      <div className="space-y-3">
        <div>
          <h3 className="font-semibold text-foreground">{name}</h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
            <MapPin className="w-4 h-4" />
            {fromLocation} → {toLocation}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Clock className="w-4 h-4" />
            {estimatedTime} min
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Shield className="w-4 h-4" />
            {safetyScore}/10
          </div>
        </div>

        <div className="flex items-center justify-between pt-2">
          <div className="flex gap-2">
            <Badge variant="outline" className="text-xs">
              {distance} km
            </Badge>
            <Badge className={`text-xs ${difficultyColors[difficulty]}`}>{difficulty}</Badge>
          </div>
          <span className="text-xs text-muted-foreground">{hazardsCount} hazards</span>
        </div>
      </div>
    </button>
  )
}
