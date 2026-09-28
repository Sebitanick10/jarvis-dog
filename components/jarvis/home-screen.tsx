'use client'

import { useEffect, useRef, useState } from 'react'
import { LogOut, Moon, Settings, Sun, X } from 'lucide-react'
import {
  DOG_CHARACTERS,
  GRADIENTS,
  backgroundStyle,
  fillPhrase,
  getDog,
  randomIndex,
  type Background,
  type ChatMessage,
  type VoiceState,
} from '@/lib/jarvis-data'
import { useVoice } from '@/hooks/use-voice'
import { cn } from '@/lib/utils'
import { DogAvatar } from './dog-avatar'
import { CharacterSelector } from './skin-carousel'
import { FunctionDashboard } from './quick-actions'
import { VoiceBar } from './mic-button'
import { ChatPanel } from './chat-panel'
import { SettingsSheet } from './settings-sheet'

let messageSeq = 0
const newId = () => `m${++messageSeq}`

export function HomeScreen({
  userName,
  dark,
  onSetDark,
  onSignOut,
}: {
  userName: string
  dark: boolean
  onSetDark: (dark: boolean) => void
  onSignOut: () => void
}) {
  const [dogId, setDogId] = useState(DOG_CHARACTERS[0].id)
  const [petNames, setPetNames] = useState<Record<string, string>>({})
  const [userAlias, setUserAlias] = useState(userName)
  const [background, setBackground] = useState<Background>({ kind: 'gradient', id: dark ? 'dark' : 'minimal' })
  const [webhookUrl, setWebhookUrl] = useState('')

  const [voice, setVoice] = useState<VoiceState>('idle')
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [lastReply, setLastReply] = useState<string | null>(null)
  const [interim, setInterim] = useState('')
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [chatOpen, setChatOpen] = useState(false)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [notice, setNotice] = useState<string | null>(null)

  const stopSpeakingRef = useRef<(() => void) | null>(null)
  const requestRef = useRef<AbortController | null>(null)
  const { supported, listen, stopListening, cancelListening, speak } = useVoice()

  const dog = getDog(dogId)
  const dogName = petNames[dog.id]?.trim() || dog.defaultName
  const user = userAlias.trim() || userName
  const names = { dog: dogName, user }
  const pick = (list: string[]) => fillPhrase(list[phraseIndex % list.length], names)

  useEffect(() => {
    if (!notice) return
    const t = setTimeout(() => setNotice(null), 5000)
    return () => clearTimeout(t)
  }, [notice])

  function stopEverything() {
    cancelListening()
    requestRef.current?.abort()
    requestRef.current = null
    stopSpeakingRef.current?.()
    stopSpeakingRef.current = null
    setInterim('')
    setVoice('idle')
  }

  async function sendMessage(rawText: string) {
    const text = rawText.trim()
    if (!text) return
    const speaker = dog
    const speakerNames = names
    setNotice(null)
    setInterim('')
    setMessages((m) => [...m, { id: newId(), role: 'user', text }])
    setVoice('thinking')
    setPhraseIndex((i) => randomIndex(speaker.phrases.thinking.length, i))

    requestRef.current?.abort()
    const controller = new AbortController()
    requestRef.current = controller
    const localReply = fillPhrase(
      speaker.phrases.replies[randomIndex(speaker.phrases.replies.length)],
      speakerNames,
    )

    let reply = localReply
    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          text,
          breed: speaker.breed,
          breedId: speaker.id,
          dogName: speakerNames.dog,
          userName: speakerNames.user,
          webhookUrl: webhookUrl.trim(),
        }),
      })
      const data: { reply?: string | null; error?: string } = await res.json()
      if (!res.ok) setNotice(data.error ?? 'No se pudo contactar a n8n')
      else if (data.reply) reply = data.reply
    } catch {
      if (controller.signal.aborted) return
      setNotice('Sin conexión con el asistente. Respondo en modo local.')
    }
    if (controller.signal.aborted) return
    requestRef.current = null

    setMessages((m) => [...m, { id: newId(), role: 'dog', text: reply }])
    setLastReply(reply)
    setVoice('speaking')
    stopSpeakingRef.current = speak(reply, speaker.voice, () => {
      stopSpeakingRef.current = null
      setVoice('idle')
    })
  }

  function toggleMic() {
    if (voice === 'listening') return stopListening()
    if (voice !== 'idle') return stopEverything()
    if (!supported) {
      setChatOpen(true)
      setNotice('Tu navegador no admite voz. Escríbeme en el chat.')
      return
    }
    setNotice(null)
    setPhraseIndex((i) => randomIndex(dog.phrases.listening.length, i))
    setVoice('listening')
    listen({
      onInterim: setInterim,
      onFinal: (text) => void sendMessage(text),
      onError: (message) => {
        setInterim('')
        setVoice('idle')
        setNotice(message)
      },
    })
  }

  function selectDog(id: string) {
    stopEverything()
    setDogId(id)
    setLastReply(null)
    setPhraseIndex(randomIndex(getDog(id).phrases.greetings.length))
  }

  function changeBackground(bg: Background) {
    setBackground(bg)
    if (bg.kind === 'gradient') onSetDark(GRADIENTS[bg.id].tone === 'dark')
  }

  const bubble =
    voice === 'listening'
      ? interim || pick(dog.phrases.listening)
      : voice === 'thinking'
        ? pick(dog.phrases.thinking)
        : (lastReply ?? pick(dog.phrases.greetings))

  const imageBackground = background.kind === 'room' || background.kind === 'image'

  return (
    <div className="relative flex h-full flex-col">
      <div aria-hidden="true" className="absolute inset-0 transition-all duration-500" style={backgroundStyle(background)} />
      {imageBackground && (
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/20 to-background/60" />
      )}

      <div className="relative flex-1 overflow-y-auto pb-36">
        <header className="flex items-center justify-between px-5 pb-2 pt-10">
          <div className="rounded-2xl px-1">
            <p className="text-xs font-medium text-muted-foreground">Hola de nuevo,</p>
            <p className="font-display text-xl font-extrabold">{user}</p>
          </div>
          <div className="flex items-center gap-2">
            <HeaderButton label="Ajustes" onClick={() => setSettingsOpen(true)}>
              <Settings className="size-4" />
            </HeaderButton>
            <HeaderButton label={dark ? 'Activar modo claro' : 'Activar modo oscuro'} onClick={() => onSetDark(!dark)}>
              {dark ? <Sun className="size-4 text-butter" /> : <Moon className="size-4" />}
            </HeaderButton>
            <HeaderButton label="Cerrar sesión" onClick={onSignOut}>
              <LogOut className="size-4" />
            </HeaderButton>
          </div>
        </header>

        <DogAvatar dog={dog} dogName={dogName} voice={voice} bubble={bubble} />
        <CharacterSelector selectedId={dogId} onSelect={selectDog} />
        <FunctionDashboard dogName={dogName} />
      </div>

      {notice && (
        <div
          role="status"
          className="absolute inset-x-4 bottom-32 z-40 flex items-start gap-2 rounded-2xl border bg-card px-3.5 py-2.5 text-xs font-medium shadow-lg animate-in fade-in slide-in-from-bottom-2"
        >
          <p className="flex-1 leading-relaxed">{notice}</p>
          <button type="button" aria-label="Cerrar aviso" onClick={() => setNotice(null)} className="text-muted-foreground">
            <X className="size-4" />
          </button>
        </div>
      )}

      {chatOpen && (
        <ChatPanel
          dogName={dogName}
          dogImage={dog.image}
          messages={messages}
          interim={voice === 'listening' ? interim : ''}
          busy={voice === 'thinking'}
          onSend={(text) => {
            stopEverything()
            void sendMessage(text)
          }}
          onClose={() => setChatOpen(false)}
        />
      )}

      <VoiceBar
        state={voice}
        dogName={dogName}
        onToggle={toggleMic}
        chatOpen={chatOpen}
        onToggleChat={() => setChatOpen((o) => !o)}
      />

      {settingsOpen && (
        <SettingsSheet
          dogId={dogId}
          petName={petNames[dog.id] ?? ''}
          defaultPetName={dog.defaultName}
          userAlias={userAlias}
          background={background}
          webhookUrl={webhookUrl}
          onPetNameChange={(name) => setPetNames((p) => ({ ...p, [dog.id]: name }))}
          onUserAliasChange={setUserAlias}
          onSelectDog={selectDog}
          onBackgroundChange={changeBackground}
          onWebhookUrlChange={setWebhookUrl}
          onClose={() => setSettingsOpen(false)}
        />
      )}
    </div>
  )
}

function HeaderButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn('flex size-10 items-center justify-center rounded-full border bg-card/90 shadow-sm backdrop-blur transition-transform active:scale-95')}
    >
      {children}
    </button>
  )
}
