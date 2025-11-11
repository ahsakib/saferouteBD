"use client"

import { useState } from "react"
import { getData, importFromFile, exportToFile, clearLocalData, getMetrics, getPrefs } from "@/lib/storage"

export default function DataPage() {
  const [data, setData] = useState(getData())
  const [metrics, setMetrics] = useState(getMetrics())
  const prefs = getPrefs() || {}

  async function onImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const merged = await importFromFile(file)
      setData(merged)
      alert("Imported successfully.")
    } catch (e: any) {
      alert("Import failed: " + e.message)
    }
  }

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Data Manager</h1>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="border rounded-xl p-4">
          <h2 className="font-semibold mb-2">Snapshot</h2>
          <p>Hazards: {data.hazards.length}</p>
          <p>Routes: {data.routes.length}</p>
          <p>Feed: {data.feed.length}</p>
          <p className="text-sm text-gray-500 mt-2">Last snapshot: {prefs.lastSnapshotAt || "—"}</p>
        </div>
        <div className="border rounded-xl p-4">
          <h2 className="font-semibold mb-2">Local Metrics</h2>
          <pre className="text-sm bg-gray-50 p-2 rounded">{JSON.stringify(metrics, null, 2)}</pre>
        </div>
      </div>

      <div className="border rounded-xl p-4 space-y-3">
        <h2 className="font-semibold">Import / Export</h2>
        <div className="flex gap-3 items-center">
          <input type="file" accept="application/json" onChange={onImport} />
          <button className="bg-black text-white px-3 py-2 rounded" onClick={() => exportToFile()}>
            Export JSON
          </button>
          <button
            className="px-3 py-2 rounded border"
            onClick={() => { setData(clearLocalData()); setMetrics({}); alert("Local data cleared.") }}
          >
            Clear Local Data
          </button>
        </div>
      </div>
    </div>
  )
}
