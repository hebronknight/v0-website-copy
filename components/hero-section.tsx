"use client"

import { Button } from "@/components/ui/button"
import { Calendar, Clock, Globe, Languages, Timer } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative py-20 md:py-32">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

      <div className="container relative mx-auto px-4 text-center">
        <h2 className="mx-auto max-w-4xl text-4xl font-bold leading-tight text-foreground md:text-5xl lg:text-6xl text-balance">
          The 7 days (once in a week)Missionary training camp.
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-base text-muted-foreground md:text-lg leading-relaxed">
          The missionary training camp prepares believers to share God&apos;s message with
          people from different cultures. Participants study the Bible, strengthen their prayer
          life, and learn to serve with love and wisdom. The goal is to equip them to spread
          faith, hope, and God&apos;s love wherever they go.
        </p>

        {/* Info badges */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <InfoBadge icon={<Calendar className="h-4 w-4" />} text="Every Saturday" />
          <InfoBadge icon={<Clock className="h-4 w-4" />} text="9 AM TO 12 PM (IST)" />
          <InfoBadge icon={<Timer className="h-4 w-4" />} text="3.5 hours" />
          <InfoBadge icon={<Globe className="h-4 w-4" />} text="Online" />
          <InfoBadge icon={<Languages className="h-4 w-4" />} text="Telugu" />
        </div>

        {/* CTA Button */}
        <Button
          size="lg"
          className="mt-10 bg-primary px-8 py-6 text-lg font-semibold text-primary-foreground hover:bg-primary/90"
          asChild
        >
          <a href="https://docs.google.com/forms/d/e/1FAIpQLSc21BOIGr8J112sV-j6PNrTTkBYja6oITFfkR9f-po85tNtnA/viewform?usp=publish-editor" target="_blank" rel="noopener noreferrer">
            Register now!
          </a>
        </Button>
      </div>
    </section>
  )
}

function InfoBadge({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-2 text-sm text-foreground">
      <span className="text-primary">{icon}</span>
      <span>{text}</span>
    </div>
  )
}
