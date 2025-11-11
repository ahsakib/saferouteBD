export type Severity = "low" | "medium" | "high"
export type HazardType = "flooding" | "road_closure" | "power_outage" | "rally" | "accident" | "pothole" | string

export interface Hazard {
  id: string
  type: HazardType
  severity: Severity
  lat: number
  lng: number
  location: string
  description?: string
  reports: number
  verified: boolean
  lastUpdated: string // ISO
  verifyUp?: number
  verifyDown?: number
}

export interface RouteLine {
  id: string
  name: string
  fromLocation: string
  toLocation: string
  distance: number
  estimatedTime: number
  safetyScore: number // 0–10
  coordinates: [number, number][]
  hazardsOnRoute: string[]
  difficulty?: "easy" | "moderate" | "hard"
}

export interface FeedItem {
  id: string
  hazardId?: string
  title: string
  area: string
  timeLabel: string
  verified: boolean
  type: HazardType
  severity: Severity
  description?: string
  userId?: string
  userName?: string
  avatar?: string
  timestamp?: string
  likes?: number
  routeId?: string
}

export interface AppData {
  hazards: Hazard[]
  routes: RouteLine[]
  feed: FeedItem[]
}
