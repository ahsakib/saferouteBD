import Link from "next/link"
import { Button } from "@/components/ui/button"
import { translations } from "@/lib/i18n"
import { ArrowRight } from "lucide-react"

interface CTASectionProps {
  language: "en" | "bn"
}

export function CTASection({ language }: CTASectionProps) {
  const t = translations[language]

  return (
    <section className="py-12 md:py-20 lg:py-32 px-4 sm:px-6 bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 md:mb-6">
          {language === "en" ? "Start Commuting Safely Today" : "আজই নিরাপদভাবে যাতায়াত শুরু করুন"}
        </h2>
        <p className="text-base md:text-lg lg:text-xl text-muted-foreground mb-6 md:mb-8 max-w-2xl mx-auto px-2">
          {language === "en"
            ? "Join thousands of Dhaka commuters who are already using SafeRouteBD to find safer routes"
            : "ঢাকার হাজার হাজার যাত্রীদের সাথে যোগ দিন যারা ইতিমধ্যে SafeRouteBD ব্যবহার করছেন"}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center mb-6 md:mb-8">
          <Link href="/map" className="w-full sm:w-auto">
            <Button className="cursor-pointer bg-primary hover:bg-primary/90 text-primary-foreground px-6 md:px-8 py-5 md:py-6 text-base md:text-lg rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 w-full">
              {t.hero.cta}
              <ArrowRight className="w-4 md:w-5 h-4 md:h-5" />
            </Button>
          </Link>
          <Button
            variant="outline"
            className="px-6 md:px-8 py-5 md:py-6 text-base md:text-lg rounded-xl border-2 bg-transparent"
          >
            {language === "en" ? "Learn More" : "আরও জানুন"}
          </Button>
        </div>

        <p className="text-xs md:text-sm text-muted-foreground">
          {language === "en" ? "No credit card required • Free forever" : "ক্রেডিট কার্ডের প্রয়োজন নেই • চিরকাল বিনামূল্যে"}
        </p>
      </div>
    </section>
  )
}
