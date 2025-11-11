import Link from "next/link"
import { Button } from "@/components/ui/button"
import { translations } from "@/lib/i18n"
import { MapPin, Shield, Users, TrendingUp } from "lucide-react"

interface HeroSectionProps {
  language: "en" | "bn"
}

export function HeroSection({ language }: HeroSectionProps) {
  const t = translations[language]

  return (
    <section className="relative overflow-hidden py-12 md:py-20 lg:py-32 px-4 sm:px-6">
      <div className="absolute inset-0 bg-gradient-to-b from-secondary/20 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center mb-12 md:mb-20">
          <div className="space-y-6 md:space-y-8">
            <div className="inline-block">
              <span className="px-3 md:px-4 py-2 bg-primary/10 text-primary rounded-full text-xs md:text-sm font-semibold">
                {language === "en" ? "🚀 Real-time Safety" : "🚀 রিয়েল-টাইম নিরাপত্তা"}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              {t.hero.title}
            </h1>
            <p className="text-base md:text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-lg">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-2 md:pt-4">
              <Link href="/map" className="w-full sm:w-auto">
                <Button className=" cursor-pointer bg-primary hover:bg-primary/90 text-primary-foreground px-6 md:px-8 py-5 md:py-6 text-base md:text-lg rounded-xl shadow-lg hover:shadow-xl transition-all w-full">
                  {t.hero.cta}
                </Button>
              </Link>
              <Button
                variant="outline"
                className="px-6 md:px-8 py-5 md:py-6 text-base md:text-lg rounded-xl border-2 bg-transparent"
              >
                {language === "en" ? "Learn More" : "আরও জানুন"}
              </Button>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 pt-2 md:pt-4">
              <div className="flex -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-8 h-8 rounded-full bg-secondary border-2 border-background" />
                ))}
              </div>
              <p className="text-xs md:text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">8,200+</span>{" "}
                {language === "en" ? "commuters trust us" : "যাত্রীরা আমাদের বিশ্বাস করেন"}
              </p>
            </div>
          </div>

          <div className="relative hidden md:block">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-3xl blur-3xl" />
            <div className="relative bg-gradient-to-br from-primary/10 to-secondary/10 backdrop-blur-sm border border-primary/20 rounded-3xl p-8 md:p-12 space-y-4 md:space-y-6">
              <div className="space-y-3 md:space-y-4">
                <div className="flex items-center justify-between p-3 md:p-4 bg-background/50 rounded-xl">
                  <span className="text-xs md:text-sm text-muted-foreground">
                    {language === "en" ? "Safety Score" : "নিরাপত্তা স্কোর"}
                  </span>
                  <span className="text-xl md:text-2xl font-bold text-primary">92%</span>
                </div>
                <div className="flex items-center justify-between p-3 md:p-4 bg-background/50 rounded-xl">
                  <span className="text-xs md:text-sm text-muted-foreground">
                    {language === "en" ? "Routes Monitored" : "পর্যবেক্ষিত রুট"}
                  </span>
                  <span className="text-xl md:text-2xl font-bold text-primary">150+</span>
                </div>
                <div className="flex items-center justify-between p-3 md:p-4 bg-background/50 rounded-xl">
                  <span className="text-xs md:text-sm text-muted-foreground">
                    {language === "en" ? "Active Users" : "সক্রিয় ব্যবহারকারী"}
                  </span>
                  <span className="text-xl md:text-2xl font-bold text-primary">8.2K</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <div className="p-4 md:p-6 bg-card rounded-2xl border border-border hover:shadow-md transition">
            <TrendingUp className="w-5 md:w-6 h-5 md:h-6 text-primary mb-2 md:mb-3" />
            <p className="text-xl md:text-2xl font-bold text-foreground">2,500+</p>
            <p className="text-xs md:text-sm text-muted-foreground">
              {language === "en" ? "Hazards Reported" : "বিপদ রিপোর্ট"}
            </p>
          </div>
          <div className="p-4 md:p-6 bg-card rounded-2xl border border-border hover:shadow-md transition">
            <Shield className="w-5 md:w-6 h-5 md:h-6 text-primary mb-2 md:mb-3" />
            <p className="text-xl md:text-2xl font-bold text-foreground">99.2%</p>
            <p className="text-xs md:text-sm text-muted-foreground">{language === "en" ? "Uptime" : "আপটাইম"}</p>
          </div>
          <div className="p-4 md:p-6 bg-card rounded-2xl border border-border hover:shadow-md transition">
            <MapPin className="w-5 md:w-6 h-5 md:h-6 text-primary mb-2 md:mb-3" />
            <p className="text-xl md:text-2xl font-bold text-foreground">50+</p>
            <p className="text-xs md:text-sm text-muted-foreground">{language === "en" ? "Coverage" : "কভারেজ"}</p>
          </div>
          <div className="p-4 md:p-6 bg-card rounded-2xl border border-border hover:shadow-md transition">
            <Users className="w-5 md:w-6 h-5 md:h-6 text-primary mb-2 md:mb-3" />
            <p className="text-xl md:text-2xl font-bold text-foreground">98%</p>
            <p className="text-xs md:text-sm text-muted-foreground">
              {language === "en" ? "User Score" : "ব্যবহারকারী রেটিং"}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
