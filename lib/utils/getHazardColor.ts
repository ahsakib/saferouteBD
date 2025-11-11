export type HazardType =
  | "flooding"
  | "road_closure"
  | "power_outage"
  | "rally"
  | "accident"
  | "pothole"
  | string

export function getHazardColor(type: HazardType, severity?: string): string {
  const t = String(type).toLowerCase()
  const s = String(severity || "").toLowerCase()
  const byType: Record<string, string> = {
    flooding: "#0ea5e9",
    road_closure: "#f59e0b",
    power_outage: "#6b7280",
    rally: "#f97316",
    accident: "#ef4444",
    pothole: "#84cc16",
  }
  if (byType[t]) return byType[t]
  const bySeverity: Record<string, string> = { high: "#ef4444", medium: "#f59e0b", low: "#10b981" }
  if (bySeverity[s]) return bySeverity[s]
  return "#3b82f6"
}
export default getHazardColor
