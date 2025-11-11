import { Star } from "lucide-react"

interface TestimonialsSectionProps {
  language: "en" | "bn"
}

export function TestimonialsSection({ language }: TestimonialsSectionProps) {
  const testimonials = [
    {
      name: language === "en" ? "Rashid Ahmed" : "রাশিদ আহমেদ",
      role: language === "en" ? "Daily Commuter" : "দৈনিক যাত্রী",
      content:
        language === "en"
          ? "SafeRouteBD helped me avoid a traffic accident last week. The real-time alerts are incredibly accurate!"
          : "SafeRouteBD আমাকে গত সপ্তাহে একটি ট্রাফিক দুর্ঘটনা এড়াতে সাহায্য করেছে।",
      rating: 5,
    },
    {
      name: language === "en" ? "Fatima Khan" : "ফাতিমা খান",
      role: language === "en" ? "Student" : "ছাত্র",
      content:
        language === "en"
          ? "I feel much safer using SafeRouteBD for my daily commute. Highly recommended for everyone in Dhaka!"
          : "আমি SafeRouteBD ব্যবহার করে আমার দৈনন্দিন যাতায়াতে অনেক বেশি নিরাপদ অনুভব করি।",
      rating: 5,
    },
    {
      name: language === "en" ? "Mohammad Rahman" : "মোহাম্মদ রহমান",
      role: language === "en" ? "Office Worker" : "অফিস কর্মচারী",
      content:
        language === "en"
          ? "The app is user-friendly and saved me 15 minutes on my commute by suggesting safer routes"
          : "অ্যাপটি ব্যবহার করা সহজ এবং নিরাপদ রুট পরামর্শ করে আমার যাতায়াত সময় ৩০% কমিয়েছে।",
      rating: 5,
    },
  ]

  return (
    <section className="py-12 md:py-20 lg:py-32 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10 md:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 md:mb-4">
            {language === "en" ? "Trusted by Thousands" : "হাজার হাজার মানুষ আমাদের বিশ্বাস করেন"}
          </h2>
          <p className="text-sm md:text-base lg:text-lg text-muted-foreground px-2">
            {language === "en"
              ? "See what commuters are saying about SafeRouteBD"
              : "যাত্রীরা SafeRouteBD সম্পর্কে কী বলছেন তা দেখুন"}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-card rounded-2xl p-6 md:p-8 border border-border hover:shadow-lg transition">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 md:w-5 h-4 md:h-5 fill-primary text-primary" />
                ))}
              </div>
              <p className="text-foreground mb-4 md:mb-6 leading-relaxed italic text-sm md:text-base">
                "{testimonial.content}"
              </p>
              <div>
                <p className="font-semibold text-foreground text-sm md:text-base">{testimonial.name}</p>
                <p className="text-xs md:text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
