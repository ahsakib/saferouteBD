"use client"

import { useState } from "react"
import { addFeedItem } from "@/lib/storage"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import type { HazardType } from "@/lib/types"

const hazardTypes: HazardType[] = ["flooding", "road_closure", "power_outage", "rally", "accident", "pothole"]

export default function AddFeedClient() {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [area, setArea] = useState("Dhaka")
  const [type, setType] = useState<HazardType>("pothole")
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit() {
    if (!title.trim()) {
      alert("Please enter a title")
      return
    }

    setIsSubmitting(true)
    try {
      addFeedItem({
        title: title.trim(),
        description: description.trim(),
        area,
        type,
        timeLabel: new Date().toLocaleTimeString(),
        verified: false,
        severity: "medium",
        userName: "You",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=user",
      })

      // Reset form
      setTitle("")
      setDescription("")
      setArea("Dhaka")
      setType("pothole")

      // Dispatch storage event for real-time updates
      window.dispatchEvent(new Event("storage"))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="mb-8 p-6 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
      <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
        <span className="text-xl">📝</span> Share Your Experience
      </h3>

      <div className="space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <Input
            placeholder="Report title (e.g., Pothole near Gulshan)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="bg-background border-border"
          />
          <Select value={type} onValueChange={(v) => setType(v as HazardType)}>
            <SelectTrigger className="bg-background border-border">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              {hazardTypes.map((t) => (
                <SelectItem key={t} value={t}>
                  {t.replace("_", " ")}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <Input
            placeholder="Area/Location"
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="bg-background border-border"
          />
        </div>

        <Textarea
          placeholder="Add details about what you observed... This helps other commuters stay safe."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="bg-background border-border min-h-24 resize-none"
        />

        <div className="flex gap-2 justify-end">
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting || !title.trim()}
            className="bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            {isSubmitting ? "Posting..." : "Post Report"}
          </Button>
        </div>
      </div>
    </Card>
  )
}
