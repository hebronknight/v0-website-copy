"use client"

import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="relative py-20">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/10 via-primary/5 to-transparent" />

      <div className="container relative mx-auto px-4 text-center">
        {/* Narrow Way Mission Logo */}
        <div className="mx-auto mb-8 max-w-xs overflow-hidden rounded-lg">
          <img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IMG_20260402_155842-KxICwrDU5LzuNTdLMzRZpuRxeaZr3o.png"
            alt="Narrow Way Mission Logo"
            className="w-full h-auto object-cover"
          />
        </div>
        <h3 className="text-3xl font-bold text-foreground md:text-4xl">
          Join The Camp Now!
        </h3>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Pray, Prepare and Proclaim
        </p>
        <Button
          size="lg"
          className="mt-8 bg-primary px-8 py-6 text-lg font-semibold text-primary-foreground hover:bg-primary/90"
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
