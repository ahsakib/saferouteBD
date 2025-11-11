"use client"

import { useEffect, useRef, useState, useCallback } from "react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"

import Swal from "sweetalert2"
import "sweetalert2/dist/sweetalert2.min.css"

import { getHazardColor } from "@/lib/utils/getHazardColor"
import { getData, verifyHazard, deleteHazard } from "@/lib/storage"
import HazardForm from "@/components/hazard-form"

interface MapViewProps {
  activeHazard?: string
}

export function MapView({ activeHazard }: MapViewProps) {
  const mapRef = useRef<L.Map | null>(null)
  const markersRef = useRef<Map<string, L.Marker>>(new Map())

  // UI state
  const [showForm, setShowForm] = useState(false)
  const [editTarget, setEditTarget] = useState<string | null>(null)

  // trigger re-render of markers after CRUD
  const [tick, setTick] = useState(0)
  const refresh = useCallback(() => setTick((t) => t + 1), [])

  // SweetAlert helpers
  async function confirmDelete(title = "Delete this hazard?", text = "This action cannot be undone.") {
    const res = await Swal.fire({
      title,
      text,
      icon: "warning",
      showCancelButton: true,
      focusCancel: true,
      reverseButtons: true,
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#ef4444", // red-500
      cancelButtonColor: "#6b7280",  // gray-500
    })
    return res.isConfirmed
  }

  async function toastSuccess(title = "Deleted!", text = "Hazard removed.") {
    await Swal.fire({
      title,
      text,
      icon: "success",
      timer: 1200,
      showConfirmButton: false,
    })
  }

  useEffect(() => {
    if (typeof window === "undefined") return
    const el = document.getElementById("map")
    if (!el) return

    // init map once
    if (!mapRef.current) {
      mapRef.current = L.map(el).setView([23.8103, 90.4125], 13)
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: "© OpenStreetMap contributors",
        maxZoom: 19,
      }).addTo(mapRef.current)
    }

    // clear old markers
    markersRef.current.forEach((m) => m.remove())
    markersRef.current.clear()

    const { hazards } = getData()

    hazards.forEach((hazard) => {
      const color = getHazardColor(hazard.type, hazard.severity)
      const icon = L.divIcon({
        className: "srbd-marker",
        html: `<div style="width:16px;height:16px;border-radius:50%;
                 background:${color};border:3px solid #fff;box-shadow:0 0 0 2px ${color};cursor:pointer;"></div>`,
        iconSize: [16, 16],
        iconAnchor: [8, 8],
      })

      const marker = L.marker([hazard.lat, hazard.lng], { icon }).addTo(mapRef.current!)

      const popupHtml = `
        <div id="popup-${hazard.id}" style="min-width:280px;font-family:system-ui">
          <div style="font-weight:700;margin-bottom:8px;color:#1a1a1a;font-size:14px">${hazard.location}</div>
          <div style="font-size:13px;margin-bottom:6px;color:#666">
            <span style="font-weight:600">${hazard.type.replace("_", " ")}</span> • 
            <span style="background:${color};color:white;padding:2px 6px;border-radius:4px;font-size:11px;font-weight:600">${hazard.severity.toUpperCase()}</span>
            ${hazard.verified ? " • <span style='color:#16a34a'>✅ Verified</span>" : ""}
          </div>
          <div style="font-size:12px;margin-bottom:10px;color:#888">
            Reports: <strong>${hazard.reports}</strong> • Updated: <strong>${new Date(hazard.lastUpdated || Date.now()).toLocaleDateString()}</strong>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px">
            <button data-act="vup" style="padding:6px 10px;border:1px solid #ddd;border-radius:6px;background:#f0f0f0;cursor:pointer;font-size:12px;font-weight:500;transition:all 0.2s">✅ Verify</button>
            <button data-act="vdown" style="padding:6px 10px;border:1px solid #ddd;border-radius:6px;background:#f0f0f0;cursor:pointer;font-size:12px;font-weight:500;transition:all 0.2s">❌ Dispute</button>
            <button data-act="edit" style="padding:6px 10px;border:1px solid #ddd;border-radius:6px;background:#f0f0f0;cursor:pointer;font-size:12px;font-weight:500;transition:all 0.2s">✏️ Edit</button>
            <button data-act="del" style="padding:6px 10px;border:1px solid #fee;border-radius:6px;background:#fef2f2;color:#dc2626;cursor:pointer;font-size:12px;font-weight:500;transition:all 0.2s">🗑 Delete</button>
          </div>
        </div>
      `
      const popup = L.popup({ maxWidth: 300 }).setContent(popupHtml)
      marker.bindPopup(popup)

      marker.on("popupopen", () => {
        const popEl = marker.getPopup()?.getElement()
        if (popEl) {
          L.DomEvent.disableClickPropagation(popEl)
          const wrap = popEl.querySelector(`#popup-${hazard.id}`) as HTMLElement | null
          if (wrap) {
            // verify up
            wrap.querySelector<HTMLButtonElement>("[data-act='vup']")?.addEventListener("click", () => {
              verifyHazard(hazard.id, true)
              marker.closePopup()
              refresh()
              window.dispatchEvent(new Event("storage"))
              window.dispatchEvent(new Event("hazards:changed"))
            })
            // verify down
            wrap.querySelector<HTMLButtonElement>("[data-act='vdown']")?.addEventListener("click", () => {
              verifyHazard(hazard.id, false)
              marker.closePopup()
              refresh()
              window.dispatchEvent(new Event("storage"))
              window.dispatchEvent(new Event("hazards:changed"))
            })
            // edit
            wrap.querySelector<HTMLButtonElement>("[data-act='edit']")?.addEventListener("click", () => {
              setEditTarget(hazard.id)
              setShowForm(true)
            })
            // delete with SweetAlert2
            wrap.querySelector<HTMLButtonElement>("[data-act='del']")?.addEventListener("click", async () => {
              const ok = await confirmDelete("Delete this hazard?", "This cannot be undone.")
              if (!ok) return

              deleteHazard(hazard.id)
              marker.closePopup()
              refresh()
              window.dispatchEvent(new Event("storage"))
              window.dispatchEvent(new Event("hazards:changed"))

              await toastSuccess("Deleted!", "Hazard removed.")
            })
          }
        }
      })

      markersRef.current.set(hazard.id, marker)

      if (activeHazard === hazard.id) {
        marker.openPopup()
        mapRef.current!.panTo([hazard.lat, hazard.lng])
      }
    })

    // refresh on localStorage changes (other tabs/windows)
    function onStorage() {
      refresh()
    }
    window.addEventListener("storage", onStorage)
    return () => window.removeEventListener("storage", onStorage)
  }, [activeHazard, tick, refresh])

  return (
    <>
      {/* Floating Add button */}
      {/* Floating Add button (responsive FAB) */}
<button
  type="button"
  aria-label="Add hazard"
  onClick={() => {
    setEditTarget(null)
    setShowForm(true)
  }}
  className={[
    // position
    "fixed z-[1100]",
    // mobile: bottom-right (thumb zone) with safe-area
    "right-4",
    "bottom-[calc(1rem+env(safe-area-inset-bottom))]",
    // sm+: a bit higher
    "sm:bottom-6",
    // md+: move to top-right like desktop UI
    "md:bottom-auto md:top-24 md:right-8",

    // sizing: mobile = circular fab; md+ = pill with label
    "h-12 w-12 p-0 md:h-auto md:w-auto md:px-5 md:py-3",

    // styling
    "bg-primary text-primary-foreground rounded-full md:rounded-full",
    "shadow-lg hover:bg-primary/90 transition-all",
    "cursor-pointer flex items-center justify-center gap-2",
  ].join(" ")}
>
  {/* plus icon / glyph */}
  <span className="text-xl leading-none">+</span>
  {/* label hidden on mobile, shown on md+ */}
  <span className="hidden md:inline font-semibold">Add Hazard</span>
</button>


      <div
        id="map"
        className="relative w-full h-full rounded-lg overflow-hidden border border-border shadow-lg"
        style={{ minHeight: "600px", height: "100%" }}
      />

      {/* Add/Edit modal */}
      {showForm && (
        <div className="fixed inset-0 z-[2000] bg-black/40 flex items-center justify-center p-4 overflow-auto">
          <div className="bg-background rounded-xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto border border-border shadow-xl">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-semibold text-lg">{editTarget ? "Edit Hazard" : "Add New Hazard"}</h3>
              <button
                onClick={() => setShowForm(false)}
                className="text-2xl leading-none text-muted-foreground hover:text-foreground cursor-pointer"
              >
                ×
              </button>
            </div>
            <HazardForm
              initial={editTarget ? (getData().hazards.find((h) => h.id === editTarget) ?? undefined) : undefined}
              onDone={() => {
                setShowForm(false)
                refresh()
                window.dispatchEvent(new Event("storage"))
                window.dispatchEvent(new Event("hazards:changed"))
              }}
            />
          </div>
        </div>
      )}
    </>
  )
}

export default MapView
