"use client"

import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <h1 className="text-lg font-semibold text-foreground">
          The Missionary Training Camp
        </h1>
        <Button
          variant="outline"
          className="border-border text-foreground hover:bg-secondary"
        >
          Register
        </Button>
      </div>
    </header>
  )
}
