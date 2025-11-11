"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Play, Pause, RotateCcw, MapPin } from "lucide-react"

interface RouteReplayProps {
  route: {
    id: string
    name: string
    fromLocation: string
    toLocation: string
    distance: number
    estimatedTime: number
    coordinates: [number, number][]
  }
}

export function RouteReplay({ route }: RouteReplayProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [currentCoordinate, setCurrentCoordinate] = useState(route.coordinates[0])

  useEffect(() => {
    if (!isPlaying) return

    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = prev + 1
        if (next >= 100) {
          setIsPlaying(false)
          return 100
        }

        const coordinateIndex = Math.floor((next / 100) * (route.coordinates.length - 1))
        setCurrentCoordinate(route.coordinates[coordinateIndex])

        return next
      })
    }, 100)

    return () => clearInterval(interval)
  }, [isPlaying, route.coordinates])

  const handleReset = () => {
    setProgress(0)
    setCurrentCoordinate(route.coordinates[0])
    setIsPlaying(false)
  }

  return (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-secondary to-primary rounded-lg p-8 text-center">
        <div className="text-4xl mb-2">📍</div>
        <h3 className="text-lg font-semibold text-primary-foreground mb-1">{route.name}</h3>
        <p className="text-sm text-primary-foreground/80">
          {route.fromLocation} → {route.toLocation}
        </p>
      </div>

      <div className="bg-card rounded-lg p-4 border border-border space-y-4">
        <div>
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-semibold text-foreground">Progress</span>
            <span className="text-sm text-muted-foreground">{progress}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div className="bg-primary rounded-full h-2 transition" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center text-sm">
          <div className="bg-muted rounded p-2">
            <p className="text-xs text-muted-foreground">Distance</p>
            <p className="font-semibold text-foreground">{route.distance} km</p>
          </div>
          <div className="bg-muted rounded p-2">
            <p className="text-xs text-muted-foreground">Duration</p>
            <p className="font-semibold text-foreground">{route.estimatedTime} min</p>
          </div>
          <div className="bg-muted rounded p-2">
            <p className="text-xs text-muted-foreground">Coords</p>
            <p className="font-semibold text-foreground">
              {currentCoordinate[0].toFixed(2)}, {currentCoordinate[1].toFixed(2)}
            </p>
          </div>
        </div>

        <div className="flex gap-2 pt-4 border-t border-border">
          <Button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex-1 gap-2"
            variant={isPlaying ? "destructive" : "default"}
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4" />
                Pause
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                Play
              </>
            )}
          </Button>
          <Button onClick={handleReset} variant="outline" className="gap-2 bg-transparent">
            <RotateCcw className="w-4 h-4" />
            Reset
          </Button>
        </div>
      </div>

      <div className="bg-card rounded-lg p-4 border border-border">
        <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
          <MapPin className="w-4 h-4" />
          Route Info
        </h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Waypoints</span>
            <span className="font-semibold text-foreground">{route.coordinates.length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Start</span>
            <span className="font-semibold text-foreground">{route.fromLocation}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">End</span>
            <span className="font-semibold text-foreground">{route.toLocation}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
