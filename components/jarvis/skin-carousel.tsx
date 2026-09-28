'use client'

import Image from 'next/image'
import { Check } from 'lucide-react'
import { DOG_SKINS } from '@/lib/jarvis-data'
import { cn } from '@/lib/utils'

export function SkinCarousel({ selectedId, onSelect }: { selectedId: string; onSelect: (id: string) => void }) {
  return (
    <section aria-labelledby="skins-title" className="mt-6">
      <div className="flex items-baseline justify-between px-5">
        <h3 id="skins-title" className="font-display text-xs font-semibold tracking-[0.25em]">
          MÓDULO DE SKIN
        </h3>
        <span className="text-xs text-muted-foreground">Desliza →</span>
      </div>

      <ul className="mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto no-scrollbar px-5 pb-1">
        {DOG_SKINS.map((skin) => {
          const selected = skin.id === selectedId
          return (
            <li key={skin.id} className="snap-start">
              <button
                type="button"
                onClick={() => onSelect(skin.id)}
                aria-pressed={selected}
                className={cn(
                  'relative flex w-28 flex-col items-center gap-2 rounded-2xl border bg-card/80 p-2.5 transition-all',
                  selected
                    ? 'border-accent shadow-[0_0_24px_rgba(228,180,71,0.35)]'
                    : 'hover:border-primary/60',
                )}
              >
                <div className="relative size-20 overflow-hidden rounded-xl bg-black">
                  <Image src={skin.image} alt="" fill sizes="80px" className="object-cover" />
                </div>
                <span className="text-xs font-medium">{skin.name}</span>
                <span className="font-display text-[8px] tracking-widest text-muted-foreground">{skin.codename}</span>
                {selected && (
                  <span className="absolute right-1.5 top-1.5 flex size-5 items-center justify-center rounded-full bg-accent text-accent-foreground">
                    <Check className="size-3" aria-hidden="true" />
                    <span className="sr-only">Seleccionado</span>
                  </span>
                )}
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
