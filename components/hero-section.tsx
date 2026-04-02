"use client"

import { Button } from "@/components/ui/button"
import { Calendar, Clock, Globe, Languages, Timer } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative py-20 md:py-32">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />

      <div className="container relative mx-auto px-4 text-center">
        <h3 className="mx-auto max-w-4xl text-4xl font-bold leading-tight text-foreground md:text-5xl lg:text-6xl text-balance">
          Summer Mission School (online)
        </h3>

        <p className="mx-auto mt-6 max-w-3xl text-base text-muted-foreground md:text-lg leading-relaxed italic">
          &quot;And this gospel of the kingdom will be preached in the whole world as a testimony to all nations, and then the end will come."&quot;
        </p>
        <p className="mx-auto mt-2 text-sm text-primary font-medium">
          - Matthew 24:14
        </p>

        {/* Info badges */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <InfoBadge icon={<Calendar className="h-4 w-4" />} text="Every Thursday" />
          <InfoBadge icon={<Clock className="h-4 w-4" />} text="10 AM TO 2 PM (IST)" />
          <InfoBadge icon={<Timer className="h-4 w-4" />} text="4 hours" />
          <InfoBadge icon={<Globe className="h-4 w-4" />} text="Online" />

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

        {/* Torch bearers image */}
        <div className="mt-16 mx-auto max-w-4xl overflow-hidden rounded-xl border border-border shadow-2xl shadow-primary/10">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_20260402_155758-Mla6OK5QHE6PL26vfcu5aS5gnEkMRy.png"
            alt="Missionaries holding torches, ready to spread the gospel"
            className="w-full h-auto object-cover"
          />
        </div>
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
