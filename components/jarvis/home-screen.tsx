'use client'

import { useRef, useState } from 'react'
import { LogOut } from 'lucide-react'
import { DOG_SKINS, VOICE_LABELS, type VoiceState } from '@/lib/jarvis-data'
import { DogAvatar } from './dog-avatar'
import { SkinCarousel } from './skin-carousel'
import { QuickActions } from './quick-actions'
import { MicButton } from './mic-button'

const RESPONSES = [
  'Tienes 3 eventos hoy. El próximo es a las 16:00: reunión de equipo.',
  'Mensaje de WhatsApp enviado a Mamá: "Llego en 20 minutos".',
  'Llamando a Carlos Méndez…',
  'Borrador de email listo para revisar.',
]

export function HomeScreen({ userName, onSignOut }: { userName: string; onSignOut: () => void }) {
  const [skinId, setSkinId] = useState(DOG_SKINS[0].id)
  const [voiceState, setVoiceState] = useState<VoiceState>('idle')
  const [transcript, setTranscript] = useState('¿En qué puedo ayudarte hoy?')
  const timers = useRef<ReturnType<typeof setTimeout>[]>([])

  const skin = DOG_SKINS.find((s) => s.id === skinId) ?? DOG_SKINS[0]

  function clearTimers() {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  function runSequence(prompt: string, response: string) {
    clearTimers()
    setVoiceState('listening')
    setTranscript(prompt)
    timers.current.push(
      setTimeout(() => setVoiceState('thinking'), 2200),
      setTimeout(() => {
        setVoiceState('speaking')
        setTranscript(response)
      }, 3200),
      setTimeout(() => setVoiceState('idle'), 6400),
    )
  }

  function handleMic() {
    if (voiceState !== 'idle') {
      clearTimers()
      setVoiceState('idle')
      setTranscript('¿En qué puedo ayudarte hoy?')
      return
    }
    runSequence('“¿Qué tengo en la agenda hoy?”', RESPONSES[0])
  }

  function handleAction(index: number, label: string) {
    runSequence(`“${label}”`, RESPONSES[index])
  }

  const initials = userName
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  return (
    <div className="relative flex h-full flex-col bg-grid">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 size-80 -translate-x-1/2 rounded-full bg-primary/20 blur-3xl"
      />

      <header className="relative flex items-center justify-between px-5 pb-2 pt-12">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-full border border-accent/60 bg-card font-display text-xs font-bold text-accent">
            {initials}
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Bienvenido,</p>
            <p className="max-w-40 truncate text-sm font-semibold">{userName}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1 font-display text-[9px] tracking-widest text-primary">
            <span className="size-1.5 animate-pulse rounded-full bg-primary" aria-hidden="true" />
            ONLINE
          </span>
          <button
            type="button"
            onClick={onSignOut}
            aria-label="Cerrar sesión"
            className="flex size-9 items-center justify-center rounded-full border bg-card text-muted-foreground transition-colors hover:text-foreground"
          >
            <LogOut className="size-4" aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="relative flex-1 overflow-y-auto no-scrollbar pb-36">
        <section aria-label="Avatar de JARVIS" className="flex flex-col items-center px-5 pt-2">
          <p className="font-display text-[10px] tracking-[0.4em] text-accent">{skin.codename}</p>
          <DogAvatar skin={skin} voiceState={voiceState} />
          <div className="mt-3 min-h-12 max-w-72 text-center" aria-live="polite">
            <p className="font-display text-[10px] tracking-[0.3em] text-primary">
              {VOICE_LABELS[voiceState].toUpperCase()}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-foreground/90 text-pretty">{transcript}</p>
          </div>
        </section>

        <SkinCarousel selectedId={skinId} onSelect={setSkinId} />
        <QuickActions onAction={handleAction} />
      </div>

      <MicButton voiceState={voiceState} onPress={handleMic} />
    </div>
  )
}
