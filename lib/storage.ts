"use client"

import type { AppData, Hazard, FeedItem } from "@/lib/types"
import hazardsSeed from "@/lib/data/hazards.json"
import routesSeed from "@/lib/data/routes.json"
import feedSeed from "@/lib/data/feed.json"

const DATA_KEY = "srbd:data:v1"
const PREF_KEY = "srbd:prefs:v1"
const METRIC_KEY = "srbd:metrics:v1"

const defaultData: AppData = {
  hazards: (hazardsSeed as any)?.hazards ?? [],
  routes: (routesSeed as any)?.routes ?? [],
  feed: (feedSeed as any)?.feed ?? [],
}

export function getData(): AppData {
  if (typeof window === "undefined") return defaultData
  try {
    const raw = localStorage.getItem(DATA_KEY)
    if (!raw) return defaultData
    const parsed = JSON.parse(raw)
    // ছোটখাটো স্কিমা টলারেন্স
    return {
      hazards: Array.isArray(parsed.hazards) ? parsed.hazards : defaultData.hazards,
      routes: Array.isArray(parsed.routes) ? parsed.routes : defaultData.routes,
      feed: Array.isArray(parsed.feed) ? parsed.feed : defaultData.feed,
    }
  } catch {
    return defaultData
  }
}

export function setData(partial: Partial<AppData>) {
  const current = getData()
  const merged = { ...current, ...partial }
  if (typeof window !== "undefined") {
    localStorage.setItem(DATA_KEY, JSON.stringify(merged))
    localStorage.setItem(PREF_KEY, JSON.stringify({ ...(getPrefs() || {}), lastSnapshotAt: new Date().toISOString() }))
  }
  return merged
}

export function getPrefs<T extends Record<string, any> = any>(): T | null {
  if (typeof window === "undefined") return null
  try {
    const raw = localStorage.getItem(PREF_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}
export function setPrefs(partial: Record<string, any>) {
  const cur = getPrefs() || {}
  const next = { ...cur, ...partial }
  if (typeof window !== "undefined") localStorage.setItem(PREF_KEY, JSON.stringify(next))
  return next
}

export function bumpMetric(key: keyof { added: number; edited: number; verifiedUp: number; verifiedDown: number }) {
  if (typeof window === "undefined") return
  const cur = getMetrics()
  cur[key] = (cur[key] || 0) + 1
  localStorage.setItem(METRIC_KEY, JSON.stringify(cur))
}
export function getMetrics(): Record<string, number> {
  if (typeof window === "undefined") return {}
  try {
    return JSON.parse(localStorage.getItem(METRIC_KEY) || "{}")
  } catch {
    return {}
  }
}

// CRUD helpers
export function addHazard(h: Omit<Hazard, "id" | "lastUpdated" | "verifyUp" | "verifyDown">) {
  const id = `hzd-${Math.random().toString(36).slice(2, 8)}`
  const hazard: Hazard = { ...h, id, lastUpdated: new Date().toISOString(), verifyUp: 0, verifyDown: 0 }
  const data = getData()
  setData({ hazards: [hazard, ...data.hazards] })
  bumpMetric("added")
  return hazard
}
export function updateHazard(id: string, patch: Partial<Hazard>) {
  const data = getData()
  const hazards = data.hazards.map((x) => (x.id === id ? { ...x, ...patch, lastUpdated: new Date().toISOString() } : x))
  setData({ hazards })
  bumpMetric("edited")
}
export function deleteHazard(id: string) {
  const data = getData()
  setData({ hazards: data.hazards.filter((x) => x.id !== id) })
}

export function verifyHazard(id: string, up: boolean) {
  const data = getData()
  const hazards = data.hazards.map((h) =>
    h.id === id
      ? {
          ...h,
          verified: up ? true : h.verified,
          verifyUp: (h.verifyUp || 0) + (up ? 1 : 0),
          verifyDown: (h.verifyDown || 0) + (!up ? 1 : 0),
          lastUpdated: new Date().toISOString(),
        }
      : h,
  )
  setData({ hazards })
  bumpMetric(up ? "verifiedUp" : "verifiedDown")
}

// Feed Item CRUD helpers
export function addFeedItem(item: Omit<FeedItem, "id" | "timestamp">) {
  const id = `feed-${Math.random().toString(36).slice(2, 8)}`
  const feedItem: FeedItem = {
    ...item,
    id,
    timestamp: new Date().toISOString(),
    likes: 0,
  }
  const data = getData()
  setData({ feed: [feedItem, ...data.feed] })
  return feedItem
}

export function updateFeedItem(id: string, patch: Partial<FeedItem>) {
  const data = getData()
  const feed = data.feed.map((x) => (x.id === id ? { ...x, ...patch } : x))
  setData({ feed })
}

export function deleteFeedItem(id: string) {
  const data = getData()
  setData({ feed: data.feed.filter((x) => x.id !== id) })
}

export function likeFeedItem(id: string) {
  const data = getData()
  const feed = data.feed.map((item) => (item.id === id ? { ...item, likes: (item.likes || 0) + 1 } : item))
  setData({ feed })
}

export async function importFromFile(file: File) {
  const text = await file.text()
  const parsed = JSON.parse(text)
  if (!parsed || typeof parsed !== "object") throw new Error("Invalid JSON")
  const merged = {
    hazards: Array.isArray(parsed.hazards) ? parsed.hazards : defaultData.hazards,
    routes: Array.isArray(parsed.routes) ? parsed.routes : defaultData.routes,
    feed: Array.isArray(parsed.feed) ? parsed.feed : defaultData.feed,
  } satisfies AppData
  localStorage.setItem(DATA_KEY, JSON.stringify(merged))
  return merged
}

export function exportToFile(filename = "saferoutebd-data.json") {
  const blob = new Blob([JSON.stringify(getData(), null, 2)], { type: "application/json" })
  const a = document.createElement("a")
  a.href = URL.createObjectURL(blob)
  a.download = filename
  a.click()
  URL.revokeObjectURL(a.href)
}

export function clearLocalData() {
  localStorage.removeItem(DATA_KEY)
  localStorage.removeItem(METRIC_KEY)
  setPrefs({ lastSnapshotAt: null })
  return getData()
}
