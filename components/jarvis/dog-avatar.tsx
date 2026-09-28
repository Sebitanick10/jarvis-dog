import Image from 'next/image'
import { Sparkles } from 'lucide-react'
import { SWATCH_BG, type DogCharacter, type Swatch, type VoiceState } from '@/lib/jarvis-data'
import { cn } from '@/lib/utils'

const RING: Record<Swatch, string> = {
  sky: 'ring-sky',
  peach: 'ring-peach',
  lavender: 'ring-lavender',
  mint: 'ring-mint',
}

export function DogAvatar({
  dog,
  dogName,
  voice,
  bubble,
}: {
  dog: DogCharacter
  dogName: string
  voice: VoiceState
  bubble: string
}) {
  const active = voice === 'listening' || voice === 'speaking'

  return (
    <section aria-label="Personaje activo" className="px-5">
      <div
        aria-live="polite"
        className={cn(
          'relative mx-auto w-fit max-w-[92%] rounded-3xl rounded-bl-md border bg-card px-4 py-2.5 text-sm font-medium leading-relaxed shadow-sm transition-colors',
          voice === 'listening' && 'border-primary/60',
        )}
      >
        {bubble}
      </div>

      <div
        className={cn(
          'relative mx-auto mt-3 h-72 overflow-hidden rounded-[2.5rem] bg-[#f7f7f7] ring-[6px] transition-all duration-500',
          RING[dog.swatch],
          active && 'shadow-[0_0_40px_-4px_var(--primary)]',
        )}
      >
        <span aria-hidden="true" className={cn('absolute -left-6 -top-6 size-20 rounded-full opacity-50', SWATCH_BG[dog.swatch])} />
        <span aria-hidden="true" className={cn('absolute -right-4 top-10 size-8 rounded-full opacity-50', SWATCH_BG[dog.swatch])} />
        <div
          key={dog.id}
          className={cn(
            'relative h-full w-full animate-in fade-in zoom-in-95 duration-500',
            active ? dog.activeAnimation : dog.idleAnimation,
          )}
        >
          <Image
            src={dog.image || '/placeholder.svg'}
            alt={`${dogName}, un ${dog.breed} en 3D de pie saludando con la pata`}
            fill
            sizes="360px"
            priority
            className="object-cover mix-blend-multiply"
          />
        </div>
      </div>

      <div className="mt-2 flex items-center justify-center gap-2">
        <p className="font-display text-2xl font-black">{dogName}</p>
        <span className="inline-flex items-center gap-1 rounded-full bg-card/90 px-2.5 py-1 text-[11px] font-semibold text-muted-foreground backdrop-blur">
          <Sparkles className="size-3 text-primary" />
          {dog.personality}
        </span>
      </div>
    </section>
  )
}
