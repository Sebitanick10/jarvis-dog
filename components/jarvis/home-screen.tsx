'use client'

import { useEffect, useState } from 'react'
import { LogOut, Moon, Sun } from 'lucide-react'
import { DOG_CHARACTERS, type VoiceState } from '@/lib/jarvis-data'
import { DogAvatar } from './dog-avatar'
import { CharacterSelector } from './skin-carousel'
import { FunctionDashboard } from './quick-actions'
import { VoiceBar } from './mic-button'

const NEXT_STATE: Partial<Record<VoiceState, { next: VoiceState; delay: number }>> = {
  listening: { next: 'thinking', delay: 2600 },
  thinking: { next: 'speaking', delay: 1200 },
  speaking: { next: 'idle', delay: 3200 },
}

export function HomeScreen({
  userName,
  dark,
  onToggleTheme,
  onSignOut,
}: {
  userName: string
  dark: boolean
  onToggleTheme: () => void
  onSignOut: () => void
}) {
  const [dogId, setDogId] = useState(DOG_CHARACTERS[0].id)
  const [voice, setVoice] = useState<VoiceState>('idle')
  const [hasSpoken, setHasSpoken] = useState(false)
  const dog = DOG_CHARACTERS.find((d) => d.id === dogId) ?? DOG_CHARACTERS[0]

  useEffect(() => {
    const step = NEXT_STATE[voice]
    if (!step) return
    const t = setTimeout(() => {
      if (step.next === 'speaking') setHasSpoken(true)
      setVoice(step.next)
    }, step.delay)
    return () => clearTimeout(t)
  }, [voice])

  function selectDog(id: string) {
    setDogId(id)
    setHasSpoken(false)
    setVoice('idle')
  }

  function toggleMic() {
    setVoice((v) => (v === 'idle' ? 'listening' : 'idle'))
  }

  const bubble = hasSpoken ? dog.reply : dog.greeting

  return (
    <div className="relative flex h-full flex-col">
      <div className="flex-1 overflow-y-auto pb-32">
        <header className="flex items-center justify-between px-5 pb-2 pt-10">
          <div>
            <p className="text-xs font-medium text-muted-foreground">Buenos días,</p>
            <p className="font-display text-xl font-extrabold capitalize">{userName}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={dark ? 'Activar modo claro' : 'Activar modo oscuro'}
              className="flex size-10 items-center justify-center rounded-full border bg-card shadow-sm"
            >
              {dark ? <Sun className="size-4 text-butter" /> : <Moon className="size-4" />}
            </button>
            <button
              type="button"
              onClick={onSignOut}
              aria-label="Cerrar sesión"
              className="flex size-10 items-center justify-center rounded-full border bg-card shadow-sm"
            >
              <LogOut className="size-4" />
            </button>
          </div>
        </header>

        <DogAvatar dog={dog} voice={voice} bubble={bubble} />
        <CharacterSelector selectedId={dogId} onSelect={selectDog} />
        <FunctionDashboard dogName={dog.nickname} />
      </div>

      <VoiceBar state={voice} dogName={dog.nickname} onToggle={toggleMic} />
    </div>
  )
}
