'use client'

import { Mic, Square } from 'lucide-react'
import type { VoiceState } from '@/lib/jarvis-data'
import { cn } from '@/lib/utils'

const BARS = [0.4, 0.7, 1, 0.6, 0.9, 0.5, 0.8, 0.45, 0.75, 1, 0.55, 0.85]

export function MicButton({ voiceState, onPress }: { voiceState: VoiceState; onPress: () => void }) {
  const active = voiceState !== 'idle'
  const speaking = voiceState === 'speaking'
  const ringColor = speaking ? 'border-accent' : 'border-primary'

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex flex-col items-center bg-gradient-to-t from-background via-background/95 to-transparent pb-8 pt-10">
      <div aria-hidden="true" className={cn('mb-4 flex h-8 items-center gap-1 transition-opacity', active ? 'opacity-100' : 'opacity-0')}>
        {BARS.map((height, i) => (
          <span
            key={i}
            className={cn('w-1 rounded-full', speaking ? 'bg-accent' : 'bg-primary')}
            style={{
              height: `${height * 100}%`,
              animation: active ? `voice-bar ${0.6 + (i % 4) * 0.15}s ease-in-out ${i * 0.06}s infinite` : undefined,
            }}
          />
        ))}
      </div>

      <div className="pointer-events-auto relative flex size-20 items-center justify-center">
        {active &&
          [0, 0.8, 1.6].map((delay) => (
            <span
              key={delay}
              aria-hidden="true"
              className={cn('absolute inset-0 animate-voice-ring rounded-full border-2', ringColor)}
              style={{ animationDelay: `${delay}s` }}
            />
          ))}
        <button
          type="button"
          onClick={onPress}
          aria-label={active ? 'Detener asistente' : 'Activar micrófono'}
          aria-pressed={active}
          className={cn(
            'relative flex size-20 items-center justify-center rounded-full border-2 text-primary-foreground transition-all active:scale-95',
            speaking
              ? 'border-accent bg-gradient-to-br from-accent to-[#b8862a] text-accent-foreground shadow-[0_0_40px_rgba(228,180,71,0.7)]'
              : 'border-primary/80 bg-gradient-to-br from-primary to-[#1a2a99] shadow-[0_0_40px_rgba(47,91,255,0.7)]',
          )}
        >
          {active ? <Square className="size-6 fill-current" aria-hidden="true" /> : <Mic className="size-8" aria-hidden="true" />}
        </button>
      </div>
    </div>
  )
}
