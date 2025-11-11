"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { FeaturesSection } from "@/components/features-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { HowItWorks } from "@/components/how-it-works"
import { CTASection } from "@/components/cta-section"

export default function Home() {
  const [language, setLanguage] = useState<"en" | "bn">("en")

  return (
    <div className="min-h-screen bg-background">
      <Navbar language={language} onLanguageChange={setLanguage} />
      <HeroSection language={language} />
      <FeaturesSection language={language} />
      <TestimonialsSection language={language} />
      <HowItWorks language={language} />
      <CTASection language={language} />

      <footer className="border-t border-border py-8 md:py-12 px-4 sm:px-6 bg-muted/20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-6 md:mb-8">
            <div>
              <h4 className="font-semibold text-foreground mb-3 md:mb-4 text-sm md:text-base">
                {language === "en" ? "Product" : "পণ্য"}
              </h4>
              <ul className="space-y-1 md:space-y-2 text-xs md:text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Safety
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3 md:mb-4 text-sm md:text-base">
                {language === "en" ? "Company" : "কোম্পানি"}
              </h4>
              <ul className="space-y-1 md:space-y-2 text-xs md:text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3 md:mb-4 text-sm md:text-base">
                {language === "en" ? "Legal" : "আইনি"}
              </h4>
              <ul className="space-y-1 md:space-y-2 text-xs md:text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Cookies
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3 md:mb-4 text-sm md:text-base">
                {language === "en" ? "Social" : "সোশ্যাল"}
              </h4>
              <ul className="space-y-1 md:space-y-2 text-xs md:text-sm text-muted-foreground">
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Facebook
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-primary transition">
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border pt-6 md:pt-8 text-center text-xs md:text-sm text-muted-foreground">
            <p>
              2025 SafeRouteBD.{" "}
              {language === "en" ? "Making Dhaka safer, one route at a time." : "ঢাকাকে আরও নিরাপদ করে তোলা।"}
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
