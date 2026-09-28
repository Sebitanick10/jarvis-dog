import { MessageCircle, Mic, Square } from 'lucide-react'
import { VOICE_LABELS, type VoiceState } from '@/lib/jarvis-data'
import { cn } from '@/lib/utils'

const BARS = [0.5, 0.8, 1, 0.65, 0.9, 0.55, 0.75]

function Waveform({ active, side }: { active: boolean; side: 'left' | 'right' }) {
  const bars = side === 'left' ? [...BARS].reverse() : BARS
  return (
    <div aria-hidden="true" className="flex h-10 flex-1 items-center justify-center gap-1">
      {bars.map((h, i) => (
        <span
          key={i}
          style={{ height: `${h * 100}%`, animationDelay: `${i * 0.11}s` }}
          className={cn(
            'w-1 origin-center rounded-full transition-colors',
            active ? 'animate-wave-bar bg-primary' : 'scale-y-[0.25] bg-muted-foreground/30',
          )}
        />
      ))}
    </div>
  )
}

export function VoiceBar({
  state,
  dogName,
  onToggle,
  chatOpen,
  onToggleChat,
}: {
  state: VoiceState
  dogName: string
  onToggle: () => void
  chatOpen: boolean
  onToggleChat: () => void
}) {
  const active = state !== 'idle'
  const animating = state === 'listening' || state === 'speaking'

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-40 px-4 pb-5">
      <div className="pointer-events-auto flex items-center gap-2 rounded-[2rem] border bg-glass px-3 py-3 shadow-[0_16px_40px_-12px_rgba(31,42,68,0.35)] backdrop-blur-xl">
        <button
          type="button"
          onClick={onToggleChat}
          aria-pressed={chatOpen}
          aria-label={chatOpen ? 'Ocultar chat' : 'Abrir chat'}
          className={cn(
            'flex size-10 shrink-0 items-center justify-center rounded-full border transition-colors',
            chatOpen ? 'bg-primary text-primary-foreground' : 'bg-card',
          )}
        >
          <MessageCircle className="size-4" />
        </button>
        <Waveform active={animating} side="left" />

        <div className="relative flex flex-col items-center">
          {animating && (
            <>
              <span aria-hidden="true" className="absolute top-0 size-16 animate-ring rounded-full bg-primary/40" />
              <span
                aria-hidden="true"
                style={{ animationDelay: '0.6s' }}
                className="absolute top-0 size-16 animate-ring rounded-full bg-accent/50"
              />
            </>
          )}
          <button
            type="button"
            onClick={onToggle}
            aria-pressed={active}
            aria-label={active ? `Detener a ${dogName}` : `Hablar con ${dogName}`}
            className={cn(
              'relative flex size-16 items-center justify-center rounded-full text-primary-foreground transition-all active:scale-95',
              active
                ? 'bg-accent text-accent-foreground shadow-[0_0_32px_4px_var(--accent)]'
                : 'bg-primary shadow-[0_0_28px_2px_var(--primary)]',
            )}
          >
            {active ? <Square className="size-5 fill-current" /> : <Mic className="size-7" />}
          </button>
          <p aria-live="polite" className="mt-1.5 text-[11px] font-bold text-muted-foreground">
            {state === 'speaking' ? `${dogName} está hablando` : VOICE_LABELS[state]}
          </p>
        </div>

        <Waveform active={animating} side="right" />
      </div>
    </div>
  )
}
