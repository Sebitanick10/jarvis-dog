'use client'

import { CalendarDays, Mail, MessageCircle, Phone } from 'lucide-react'

const ACTIONS = [
  { label: 'Ver Agenda', hint: '3 eventos hoy', icon: CalendarDays },
  { label: 'Enviar WhatsApp', hint: 'Mensaje por voz', icon: MessageCircle },
  { label: 'Realizar Llamada', hint: 'Contactos favoritos', icon: Phone },
  { label: 'Redactar Email', hint: 'Dictado inteligente', icon: Mail },
]

export function QuickActions({ onAction }: { onAction: (index: number, label: string) => void }) {
  return (
    <section aria-labelledby="actions-title" className="mt-6 px-5">
      <h3 id="actions-title" className="font-display text-xs font-semibold tracking-[0.25em]">
        FUNCIONES RÁPIDAS
      </h3>
      <ul className="mt-3 grid grid-cols-2 gap-3">
        {ACTIONS.map(({ label, hint, icon: Icon }, index) => (
          <li key={label}>
            <button
              type="button"
              onClick={() => onAction(index, label)}
              className="group relative flex w-full flex-col items-start gap-3 overflow-hidden rounded-2xl border bg-card/80 p-3.5 text-left transition-all hover:border-primary/70 hover:shadow-[0_0_24px_rgba(47,91,255,0.3)] active:scale-[0.98]"
            >
              <span className="flex size-9 items-center justify-center rounded-xl border border-accent/40 bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                <Icon className="size-4" aria-hidden="true" />
              </span>
              <span>
                <span className="block text-sm font-semibold">{label}</span>
                <span className="block text-[11px] text-muted-foreground">{hint}</span>
              </span>
              <span
                aria-hidden="true"
                className="absolute -right-6 -top-6 size-16 rounded-full bg-primary/20 blur-xl transition-opacity group-hover:opacity-100 opacity-0"
              />
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
