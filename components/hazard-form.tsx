"use client"

import type React from "react"
import { useState } from "react"

import type { Hazard, HazardType, Severity } from "@/lib/types"
import { addHazard, updateHazard } from "@/lib/storage"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"

const hazardTypes: HazardType[] = ["flooding", "road_closure", "power_outage", "rally", "accident", "pothole"]
const severities: Severity[] = ["low", "medium", "high"]

export default function HazardForm({
  initial,
  onDone,
}: {
  initial?: Partial<Hazard>
  onDone?: (createdOrUpdated: Hazard | null) => void
}) {
  const [form, setForm] = useState<Partial<Hazard>>({
    // safe defaults so controlled inputs never break
    type: "flooding",
    severity: "medium",
    lat: 23.8103,
    lng: 90.4125,
    location: "",
    description: "",
    reports: 1,
    verified: false,
    ...initial,
  })
  const [mode] = useState<"create" | "edit">(initial?.id ? "edit" : "create")
  const [isSubmitting, setIsSubmitting] = useState(false)

  function change<K extends keyof Hazard>(k: K, v: any) {
    setForm((f) => ({ ...f, [k]: v }))
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsSubmitting(true)
    try {
      if (mode === "create") {
        const created = addHazard({
          type: (form.type as Hazard["type"]) ?? "flooding",
          severity: (form.severity as Hazard["severity"]) ?? "medium",
          lat: Number.isFinite(Number(form.lat)) ? Number(form.lat) : 23.8103,
          lng: Number.isFinite(Number(form.lng)) ? Number(form.lng) : 90.4125,
          location: (form.location ?? "").toString(),
          description: (form.description ?? "").toString(),
          reports: Number.isFinite(Number(form.reports)) ? Number(form.reports) : 1,
          verified: !!form.verified,
        })
        onDone?.(created)
      } else if (mode === "edit" && form.id) {
        updateHazard(form.id, {
          type: (form.type as Hazard["type"]) ?? "flooding",
          severity: (form.severity as Hazard["severity"]) ?? "medium",
          lat: Number.isFinite(Number(form.lat)) ? Number(form.lat) : 23.8103,
          lng: Number.isFinite(Number(form.lng)) ? Number(form.lng) : 90.4125,
          location: (form.location ?? "").toString(),
          description: (form.description ?? "").toString(),
          reports: Number.isFinite(Number(form.reports)) ? Number(form.reports) : 1,
          verified: !!form.verified,
        })
        onDone?.(null)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      {/* type + severity */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="type" className="text-sm font-medium">
            Hazard Type
          </Label>
          <Select
            value={(form.type as string) ?? "flooding"}
            onValueChange={(v) => change("type", v as HazardType)}
          >
            <SelectTrigger id="type" className="bg-background border-border">
              <SelectValue placeholder="Choose hazard type" />
            </SelectTrigger>
            {/* high z-index so it opens over map/modal */}
            <SelectContent className="z-[9999]">
              {hazardTypes.map((t) => (
                <SelectItem key={t} value={t}>
                  {t.replace("_", " ")}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="severity" className="text-sm font-medium">
            Severity
          </Label>
          <Select
            value={(form.severity as string) ?? "medium"}
            onValueChange={(v) => change("severity", v as Severity)}
          >
            <SelectTrigger id="severity" className="bg-background border-border">
              <SelectValue placeholder="Choose severity" />
            </SelectTrigger>
            <SelectContent className="z-[9999]">
              {severities.map((s) => (
                <SelectItem key={s} value={s}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* lat + lng */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="lat" className="text-sm font-medium">
            Latitude
          </Label>
          <Input
            id="lat"
            type="number"
            step="0.0001"
            value={(form.lat as number) ?? 23.8103}
            onChange={(e) => {
              const n = parseFloat(e.target.value)
              change("lat", Number.isFinite(n) ? n : undefined)
            }}
            className="bg-background border-border"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="lng" className="text-sm font-medium">
            Longitude
          </Label>
          <Input
            id="lng"
            type="number"
            step="0.0001"
            value={(form.lng as number) ?? 90.4125}
            onChange={(e) => {
              const n = parseFloat(e.target.value)
              change("lng", Number.isFinite(n) ? n : undefined)
            }}
            className="bg-background border-border"
          />
        </div>
      </div>

      {/* location */}
      <div className="space-y-2">
        <Label htmlFor="location" className="text-sm font-medium">
          Location Name
        </Label>
        <Input
          id="location"
          value={(form.location as string) ?? ""}
          onChange={(e) => change("location", e.target.value)}
          placeholder="e.g., Gulshan Circle"
          className="bg-background border-border"
        />
      </div>

      {/* description */}
      <div className="space-y-2">
        <Label htmlFor="description" className="text-sm font-medium">
          Description
        </Label>
        <Textarea
          id="description"
          value={(form.description as string) ?? ""}
          onChange={(e) => change("description", e.target.value)}
          placeholder="Describe the hazard in detail..."
          className="bg-background border-border min-h-24 resize-none"
        />
      </div>

      {/* reports + verified */}
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="reports" className="text-sm font-medium">
            Reports
          </Label>
          <Input
            id="reports"
            type="number"
            min={0}
            value={Number.isFinite(Number(form.reports)) ? Number(form.reports) : 1}
            onChange={(e) => {
              const n = parseInt(e.target.value || "0", 10)
              change("reports", Number.isFinite(n) ? n : 0)
            }}
            className="bg-background border-border"
          />
        </div>

        <div className="flex items-end gap-2">
          <div className="flex items-center gap-2">
            <Checkbox
              id="verified"
              checked={!!form.verified}
              onCheckedChange={(checked) => change("verified", !!checked)}
            />
            <Label htmlFor="verified" className="text-sm font-medium cursor-pointer">
              Verified
            </Label>
          </div>
        </div>
      </div>

      <Button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
      >
        {isSubmitting ? "Saving..." : mode === "create" ? "Add Hazard" : "Save Changes"}
      </Button>
    </form>
  )
}
