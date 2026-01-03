"use client"

import { Copy, Check } from "lucide-react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { VISUAL_SYSTEM } from "@/lib/brand-data"

export function BrandTonalPalette() {
  const [copied, setCopied] = useState<number | null>(null)

  // Convert the tonal object from brand-data.ts into an array for rendering
  const tonalData = VISUAL_SYSTEM.colors.tonal;
  const tonalPalette = Object.entries(tonalData).map(([step, data]) => ({
    step: parseInt(step),
    ...data
  }));

  const copyToClipboard = (text: string, step: number) => {
    navigator.clipboard.writeText(text)
    setCopied(step)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <section id="tonal-palette" className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold mb-2">Tonal Palette</h2>
        <p className="text-muted-foreground">
          A curated scale of our primary color, ranging from the lightest tint to the darkest primary shade. Use this
          scale to maintain color harmony across UI elements.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-4">
        {tonalPalette.map((shade) => (
          <div key={shade.step} className="flex flex-col gap-2">
            <div
              className="group relative h-24 w-full rounded-lg border border-border/50 shadow-sm transition-all hover:scale-105 hover:shadow-md cursor-pointer"
              style={{ backgroundColor: shade.hex }}
              onClick={() => copyToClipboard(shade.hex, shade.step)}
            >
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Button variant="secondary" size="icon" className="h-8 w-8 rounded-full shadow-sm">
                  {copied === shade.step ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
            </div>
            <div className="text-center space-y-1">
              <span className="text-sm font-bold block font-mono">{shade.step}</span>
              <span className="text-xs font-mono text-muted-foreground uppercase">{shade.hex}</span>
              {/* Optional: Show label tooltip or small text if space permits */}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

