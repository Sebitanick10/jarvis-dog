'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronDown, SendHorizontal } from 'lucide-react'
import type { ChatMessage } from '@/lib/jarvis-data'
import { cn } from '@/lib/utils'

export function ChatPanel({
  dogName,
  dogImage,
  messages,
  interim,
  busy,
  onSend,
  onClose,
}: {
  dogName: string
  dogImage: string
  messages: ChatMessage[]
  interim: string
  busy: boolean
  onSend: (text: string) => void
  onClose: () => void
}) {
  const [draft, setDraft] = useState('')

  function submit() {
    const text = draft.trim()
    if (!text || busy) return
    onSend(text)
    setDraft('')
  }

  return (
    <section
      aria-label={`Chat con ${dogName}`}
      className="absolute inset-x-3 bottom-[7.5rem] z-40 flex max-h-[58%] flex-col overflow-hidden rounded-[1.75rem] border bg-glass shadow-[0_20px_50px_-15px_rgba(31,42,68,0.45)] backdrop-blur-xl animate-in fade-in slide-in-from-bottom-4 duration-300"
    >
      <header className="flex items-center gap-2.5 border-b px-4 py-2.5">
        <span className="relative size-8 overflow-hidden rounded-full bg-[#f7f7f7]">
          <Image src={dogImage} alt="" fill sizes="32px" className="origin-[50%_28%] scale-[3.2] object-cover mix-blend-multiply" />
        </span>
        <div className="flex-1">
          <p className="font-display text-sm font-extrabold leading-tight">{dogName}</p>
          <p className="text-[11px] text-muted-foreground">{busy ? 'Escribiendo…' : 'Transcripción y chat'}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Ocultar chat"
          className="flex size-8 items-center justify-center rounded-full bg-muted"
        >
          <ChevronDown className="size-4" />
        </button>
      </header>

      <ol className="flex min-h-24 flex-1 flex-col gap-2 overflow-y-auto px-3 py-3" aria-live="polite">
        {messages.length === 0 && !interim && (
          <li className="m-auto max-w-[80%] text-center text-xs text-muted-foreground">
            {`Escríbele a ${dogName} o usa el micrófono. Aquí verás la transcripción.`}
          </li>
        )}
        {messages.map((m, i) => (
          <li
            key={m.id}
            ref={i === messages.length - 1 ? (el) => el?.scrollIntoView({ block: 'end' }) : undefined}
            className={cn(
              'max-w-[82%] rounded-2xl px-3 py-2 text-sm leading-relaxed',
              m.role === 'user'
                ? 'self-end rounded-br-md bg-primary text-primary-foreground'
                : 'self-start rounded-bl-md border bg-card',
            )}
          >
            {m.text}
          </li>
        ))}
        {interim && (
          <li className="max-w-[82%] self-end rounded-2xl rounded-br-md border border-dashed border-primary/60 px-3 py-2 text-sm italic text-muted-foreground">
            {interim}
          </li>
        )}
      </ol>

      <form
        onSubmit={(e) => {
          e.preventDefault()
          submit()
        }}
        className="flex items-center gap-2 border-t p-2.5"
      >
        <label htmlFor="chat-input" className="sr-only">
          Mensaje para {dogName}
        </label>
        <input
          id="chat-input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && (e.nativeEvent.isComposing || e.keyCode === 229)) e.preventDefault()
          }}
          placeholder={`Escribe a ${dogName}…`}
          autoComplete="off"
          maxLength={2000}
          className="h-10 min-w-0 flex-1 rounded-full border bg-card px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
        <button
          type="submit"
          disabled={!draft.trim() || busy}
          aria-label="Enviar mensaje"
          className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-opacity disabled:opacity-40"
        >
          <SendHorizontal className="size-4" />
        </button>
      </form>
    </section>
  )
}
