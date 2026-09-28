import Image from 'next/image'
import { Sparkles } from 'lucide-react'
import { SWATCH_BG, type DogCharacter, type VoiceState } from '@/lib/jarvis-data'
import { cn } from '@/lib/utils'

const RING: Record<DogCharacter['swatch'], string> = {
  sky: 'ring-sky',
  peach: 'ring-peach',
  lavender: 'ring-lavender',
  mint: 'ring-mint',
}

export function DogAvatar({ dog, voice, bubble }: { dog: DogCharacter; voice: VoiceState; bubble: string }) {
  const active = voice === 'listening' || voice === 'speaking'

  return (
    <section aria-label="Personaje activo" className="px-5">
      <div
        aria-live="polite"
        className="relative mx-auto w-fit max-w-[90%] rounded-3xl rounded-bl-md border bg-card px-4 py-2.5 text-sm font-medium shadow-sm"
      >
        {voice === 'listening' ? 'Te escucho, dime…' : voice === 'thinking' ? 'Mmm, déjame pensar…' : bubble}
      </div>

      <div
        className={cn(
          'relative mx-auto mt-3 h-72 overflow-hidden rounded-[2.5rem] bg-[#f7f7f7] p-0 ring-[6px] transition-all duration-500',
          RING[dog.swatch],
          active && 'shadow-[0_0_40px_-4px_var(--primary)]',
        )}
      >
        <span aria-hidden="true" className={cn('absolute -left-6 -top-6 size-20 rounded-full opacity-60', SWATCH_BG[dog.swatch])} />
        <span aria-hidden="true" className={cn('absolute -right-4 top-10 size-8 rounded-full opacity-60', SWATCH_BG[dog.swatch])} />
        <div
          key={dog.id}
          className={cn(
            'relative h-full w-full animate-in fade-in zoom-in-95 duration-500',
            active ? 'animate-hop' : 'animate-float',
          )}
        >
          <Image
            src={dog.image}
            alt={`${dog.nickname}, un ${dog.name} en 3D de pie saludando con la pata`}
            fill
            sizes="360px"
            priority
            className="object-cover mix-blend-multiply"
          />
        </div>
      </div>

      <div className="mt-1 flex items-center justify-center gap-2">
        <p className="font-display text-2xl font-black">{dog.nickname}</p>
        <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2.5 py-1 text-[11px] font-semibold text-muted-foreground">
          <Sparkles className="size-3 text-primary" />
          {dog.personality}
        </span>
      </div>
    </section>
  )
}
