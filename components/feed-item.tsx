"use client"

import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Heart, MessageCircle, Shield, Trash2, Edit2 } from "lucide-react"
import { deleteFeedItem, likeFeedItem } from "@/lib/storage"

import Swal from "sweetalert2"
import "sweetalert2/dist/sweetalert2.min.css"

interface FeedItemProps {
  id: string
  type: "hazard-report" | "route-recommendation" | "safety-update" | string
  userName: string
  avatar: string
  timestamp: string
  content: string
  description?: string
  likes: number
  verified: boolean
  onEdit?: (id: string) => void
}

export function FeedItem({
  id,
  type,
  userName,
  avatar,
  timestamp,
  content,
  description,
  likes,
  verified,
  onEdit,
}: FeedItemProps) {
  const [liked, setLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(likes || 0)

  const typeColors: Record<string, { bg: string; text: string; label: string }> = {
    "hazard-report": { bg: "bg-destructive/10", text: "text-destructive", label: "Hazard Report" },
    "route-recommendation": { bg: "bg-accent/10", text: "text-accent", label: "Route Tip" },
    "safety-update": { bg: "bg-primary/10", text: "text-primary", label: "Safety Update" },
    flooding: { bg: "bg-blue-500/10", text: "text-blue-600", label: "🌊 Flooding" },
    road_closure: { bg: "bg-red-500/10", text: "text-red-600", label: "🚫 Road Closure" },
    power_outage: { bg: "bg-yellow-500/10", text: "text-yellow-600", label: "💡 Power Outage" },
    rally: { bg: "bg-orange-500/10", text: "text-orange-600", label: "👥 Rally" },
    accident: { bg: "bg-destructive/10", text: "text-destructive", label: "⚠️ Accident" },
    pothole: { bg: "bg-amber-500/10", text: "text-amber-600", label: "🕳️ Pothole" },
  }

  const typeStyle = typeColors[type] || typeColors["hazard-report"]

  const getTimeAgo = (dateString: string) => {
    const date = new Date(dateString)
    const now = new Date()
    const seconds = Math.floor((now.getTime() - date.getTime()) / 1000)
    if (seconds < 60) return "just now"
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`
    if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`
    return `${Math.floor(seconds / 86400)}d ago`
  }

  const handleLike = () => {
    if (!liked) {
      likeFeedItem(id)
      setLiked(true)
      setLikeCount((c) => c + 1)
      window.dispatchEvent(new Event("storage"))
    }
  }

  // 🔥 SweetAlert2-based delete
  const handleDelete = async () => {
    const res = await Swal.fire({
      title: "Delete this post?",
      text: "This action cannot be undone.",
      icon: "warning",
      showCancelButton: true,
      reverseButtons: true,
      focusCancel: true,
      confirmButtonText: "Delete",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#ef4444",
      cancelButtonColor: "#6b7280",
    })
    if (!res.isConfirmed) return

    deleteFeedItem(id)
    window.dispatchEvent(new Event("storage"))

    await Swal.fire({
      title: "Deleted!",
      text: "The post was removed successfully.",
      icon: "success",
      timer: 1200,
      showConfirmButton: false,
    })
  }

  return (
    <div className="bg-card rounded-lg border border-border p-5 hover:shadow-lg hover:border-primary/30 transition-all duration-200">
      <div className="flex gap-3 mb-3">
        <img src={avatar || "/placeholder.svg"} alt={userName} className="w-11 h-11 rounded-full object-cover" />
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-foreground text-sm">{userName}</span>
            {verified && (
              <div className="flex items-center gap-1">
                <Shield className="w-4 h-4 text-primary" />
                <span className="text-xs text-primary">Verified</span>
              </div>
            )}
          </div>
          <p className="text-xs text-muted-foreground">{getTimeAgo(timestamp)}</p>
        </div>
        <Badge className={`text-xs ${typeStyle.bg} ${typeStyle.text} border-0`}>{typeStyle.label}</Badge>
      </div>

      <p className="text-sm font-medium text-foreground mb-2">{content}</p>

      {description && (
        <p className="text-sm text-muted-foreground mb-4 leading-relaxed bg-muted/30 p-3 rounded-md border border-border/50">
          {description}
        </p>
      )}

      <div className="flex items-center gap-2 pt-3 border-t border-border flex-wrap">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleLike}
          className={`text-xs gap-1.5 ${liked ? "text-destructive" : "text-muted-foreground hover:text-destructive"}`}
        >
          <Heart className={`w-4 h-4 ${liked ? "fill-destructive" : ""}`} />
          {likeCount}
        </Button>

        <Button variant="ghost" size="sm" className="text-xs gap-1.5 text-muted-foreground hover:text-primary">
          <MessageCircle className="w-4 h-4" />
          Reply
        </Button>

        {onEdit && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onEdit(id)}
            className="text-xs gap-1.5 text-muted-foreground hover:text-accent ml-auto"
          >
            <Edit2 className="w-4 h-4" />
          </Button>
        )}

        <Button
          variant="ghost"
          size="sm"
          onClick={handleDelete}
          className="text-xs gap-1.5 text-muted-foreground hover:text-destructive"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
