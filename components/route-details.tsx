import { Card } from "@/components/ui/card"
import { CheckCircle2, AlertCircle, BarChart3 } from "lucide-react"
import hazardsData from "@/lib/data/hazards.json"

interface RouteDetailsProps {
  route: {
    id: string
    name: string
    fromLocation: string
    toLocation: string
    distance: number
    estimatedTime: number
    safetyScore: number
    coordinates: [number, number][]
    hazardsOnRoute: string[]
    difficulty: string
  }
}

export function RouteDetails({ route }: RouteDetailsProps) {
  const hazardsOnRoute = hazardsData.hazards.filter((h) => route.hazardsOnRoute.includes(h.id))

  const safetyPercentage = (route.safetyScore / 10) * 100

  return (
    <div className="space-y-4">
      <Card className="p-4">
        <div className="space-y-4">
          <div>
            <h3 className="font-semibold text-foreground mb-3">{route.name}</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground mb-1">Distance</p>
                <p className="text-lg font-semibold text-foreground">{route.distance} km</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground mb-1">Est. Time</p>
                <p className="text-lg font-semibold text-foreground">{route.estimatedTime} min</p>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-border">
            <div className="flex items-center gap-2 mb-2">
              <BarChart3 className="w-4 h-4 text-primary" />
              <span className="text-sm font-semibold text-foreground">Safety Score</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div className="bg-primary rounded-full h-2 transition" style={{ width: `${safetyPercentage}%` }} />
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              {route.safetyScore}/10 -{" "}
              {route.safetyScore >= 8 ? "Very Safe" : route.safetyScore >= 6 ? "Moderate" : "Use Caution"}
            </p>
          </div>
        </div>
      </Card>

      {hazardsOnRoute.length > 0 && (
        <Card className="p-4">
          <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
            <AlertCircle className="w-4 h-4" />
            Hazards on Route
          </h4>
          <div className="space-y-2">
            {hazardsOnRoute.map((hazard) => (
              <div key={hazard.id} className="p-2 bg-muted rounded text-sm">
                <p className="font-medium text-foreground">{hazard.location}</p>
                <p className="text-xs text-muted-foreground mt-1">{hazard.description}</p>
              </div>
            ))}
          </div>
        </Card>
      )}

      {hazardsOnRoute.length === 0 && (
        <Card className="p-4 bg-secondary/20">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-secondary-foreground flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-foreground">No Known Hazards</p>
              <p className="text-sm text-muted-foreground mt-1">This route appears to be clear at the moment.</p>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
