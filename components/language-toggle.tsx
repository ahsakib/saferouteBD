"use client"
import { Button } from "@/components/ui/button"

interface LanguageToggleProps {
  onLanguageChange: (language: "en" | "bn") => void
  currentLanguage: "en" | "bn"
}

export function LanguageToggle({ onLanguageChange, currentLanguage }: LanguageToggleProps) {
  return (
    <div className="flex gap-2">
      <Button
        variant={currentLanguage === "en" ? "default" : "outline"}
        onClick={() => onLanguageChange("en")}
        className="text-sm"
      >
        English
      </Button>
      <Button
        variant={currentLanguage === "bn" ? "default" : "outline"}
        onClick={() => onLanguageChange("bn")}
        className="text-sm"
      >
        বাংলা
      </Button>
    </div>
  )
}
