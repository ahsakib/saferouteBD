"use client"

import { useState, useEffect } from "react"
import { Navbar } from "@/components/navbar"
import { FeedItem } from "@/components/feed-item"
import { translations } from "@/lib/i18n"
import { getData } from "@/lib/storage"
import AddFeedClient from "./add-feed-client"

export default function FeedPage() {
  const [language, setLanguage] = useState<"en" | "bn">("en")
  const [feedData, setFeedData] = useState<any[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const t = translations[language]

  useEffect(() => {
    function updateFeed() {
      const data = getData()
      setFeedData(data.feed || [])
    }

    updateFeed()
    setIsLoading(false)

    window.addEventListener("storage", updateFeed)
    return () => window.removeEventListener("storage", updateFeed)
  }, [])

  return (
    <div className="min-h-screen bg-background">
      <Navbar language={language} onLanguageChange={setLanguage} />

      <main className="max-w-3xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2 text-balance">{t.feed.title}</h1>
          <p className="text-muted-foreground text-lg">{t.feed.recent}</p>
        </div>

        <AddFeedClient />

        {isLoading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-muted-foreground">Loading feed...</div>
          </div>
        ) : feedData.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No posts yet. Be the first to share!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {feedData.map((item) => (
              <FeedItem
                key={item.id}
                id={item.id}
                type={(item.type as "hazard-report" | "route-recommendation" | "safety-update") || "hazard-report"}
                userName={item.userName || "Anonymous"}
                avatar={item.avatar || "/placeholder.svg"}
                timestamp={item.timestamp || item.timeLabel || new Date().toISOString()}
                content={item.title || item.content || ""}
                description={item.description}
                likes={item.likes || 0}
                verified={item.verified || false}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
