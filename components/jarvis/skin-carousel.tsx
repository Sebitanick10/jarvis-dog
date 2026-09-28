import Image from 'next/image'
import { DOG_CHARACTERS, SWATCH_BG } from '@/lib/jarvis-data'
import { cn } from '@/lib/utils'

export function CharacterSelector({ selectedId, onSelect }: { selectedId: string; onSelect: (id: string) => void }) {
  return (
    <section aria-labelledby="selector-title" className="mt-5 px-5">
      <h2 id="selector-title" className="sr-only">
        Elige tu perrito
      </h2>
      <div role="radiogroup" aria-labelledby="selector-title" className="flex gap-2 overflow-x-auto rounded-3xl border bg-card p-2 shadow-sm">
        {DOG_CHARACTERS.map((dog) => {
          const selected = dog.id === selectedId
          return (
            <button
              key={dog.id}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onSelect(dog.id)}
              className={cn(
                'flex min-w-0 flex-1 flex-col items-center gap-1 rounded-2xl px-1 py-2 transition-all',
                selected ? 'bg-muted' : 'opacity-90 hover:opacity-100',
              )}
            >
              <span
                className={cn(
                  'relative size-12 overflow-hidden rounded-full ring-offset-2 ring-offset-card transition-all',
                  SWATCH_BG[dog.swatch],
                  selected && 'scale-110 ring-2 ring-primary',
                )}
              >
                <Image
                  src={dog.image}
                  alt=""
                  fill
                  sizes="48px"
                  loading="eager"
                  className="origin-[50%_28%] scale-[3.2] object-cover mix-blend-multiply"
                />
              </span>
              <span className={cn('truncate text-[11px] leading-tight', selected ? 'font-bold' : 'font-medium')}>
                {dog.breed}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
