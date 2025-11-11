import { translations } from "@/lib/i18n"
import { MapPin, AlertCircle, Users, BarChart3, Zap, Lock } from "lucide-react"

interface FeaturesSectionProps {
  language: "en" | "bn"
}

export function FeaturesSection({ language }: FeaturesSectionProps) {
  const t = translations[language]

  const features = [
    {
      icon: AlertCircle,
      title: language === "en" ? "Real-time Hazard Alerts" : "রিয়েল-টাইম বিপদ সতর্কতা",
      desc:
        language === "en"
          ? "Get instant notifications about road hazards and obstacles on your route"
          : "আপনার রুটে রাস্তার বিপদ এবং বাধা সম্পর্কে তাৎক্ষণিক বিজ্ঞপ্তি পান",
      color: "text-destructive",
    },
    {
      icon: MapPin,
      title: language === "en" ? "Smart Route Finding" : "স্মার্ট রুট খুঁজে বের করা",
      desc:
        language === "en"
          ? "AI-powered routing finds the safest path based on real community data"
          : "এআই-চালিত রুটিং সত্যিকারের সম্প্রদায় ডেটার উপর ভিত্তি করে সবচেয়ে নিরাপদ পথ খুঁজে পায়",
      color: "text-primary",
    },
    {
      icon: Users,
      title: language === "en" ? "Community Reports" : "সম্প্রদায় প্রতিবেদন",
      desc:
        language === "en"
          ? "Join thousands of commuters sharing real-time safety updates"
          : "হাজার হাজার যাত্রীর সাথে যোগ দিন যারা রিয়েল-টাইম নিরাপত্তা আপডেট শেয়ার করছেন",
      color: "text-accent",
    },
    {
      icon: BarChart3,
      title: language === "en" ? "Analytics Dashboard" : "বিশ্লেষণ ড্যাশবোর্ড",
      desc:
        language === "en"
          ? "Track your commute patterns and safety statistics over time"
          : "সময়ের সাথে সাথে আপনার যাতায়াত প্যাটার্ন এবং নিরাপত্তা পরিসংখ্যান ট্র্যাক করুন",
      color: "text-secondary",
    },
    {
      icon: Zap,
      title: language === "en" ? "Lightning Fast" : "বিদ্যুৎ দ্রুত",
      desc:
        language === "en"
          ? "Optimized for mobile with instant loading and smooth performance"
          : "তাত্ক্ষণিক লোডিং এবং মসৃণ কর্মক্ষমতা সহ মোবাইলের জন্য অপ্টিমাইজ করা",
      color: "text-accent",
    },
    {
      icon: Lock,
      title: language === "en" ? "Your Privacy Protected" : "আপনার গোপনীয়তা সুরক্ষিত",
      desc:
        language === "en"
          ? "Anonymous reporting keeps your location data safe and secure"
          : "গোপন রিপোর্টিং আপনার অবস্থান ডেটা নিরাপদ রাখে",
      color: "text-primary",
    },
  ]

  return (
    <section className="py-12 md:py-20 lg:py-32 px-4 sm:px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 md:mb-4">
            {language === "en" ? "Powerful Features" : "শক্তিশালী বৈশিষ্ট্য"}
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-muted-foreground max-w-2xl mx-auto px-2">
            {language === "en"
              ? "Everything you need to commute safely through Dhaka"
              : "ঢাকার মধ্যে নিরাপদে যাতায়াত করার জন্য আপনার যা কিছু প্রয়োজন"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="group bg-card rounded-2xl p-6 md:p-8 border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300"
              >
                <div
                  className={`w-10 md:w-12 h-10 md:h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 md:mb-6 group-hover:bg-primary/20 transition`}
                >
                  <Icon className={`w-5 md:w-6 h-5 md:h-6 ${feature.color}`} />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-foreground mb-2 md:mb-3">{feature.title}</h3>
                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
