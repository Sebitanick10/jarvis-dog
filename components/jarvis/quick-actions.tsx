'use client'

import { useState } from 'react'
import { BellPlus, CalendarDays, Check, Mail, MessageCircle, Phone, PhoneOff, PenLine, Send } from 'lucide-react'
import { cn } from '@/lib/utils'

export function FunctionDashboard({ dogName }: { dogName: string }) {
  return (
    <section aria-labelledby="dashboard-title" className="mt-6 px-5">
      <div className="mb-3 flex items-baseline justify-between">
        <h2 id="dashboard-title" className="font-display text-lg font-extrabold">
          Tu día con {dogName}
        </h2>
        <span className="text-xs text-muted-foreground">4 funciones</span>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <AgendaCard />
        <WhatsAppCard />
        <CallsCard />
        <EmailCard />
      </div>
    </section>
  )
}

function Card({
  title,
  icon: Icon,
  tint,
  badge,
  children,
}: {
  title: string
  icon: React.ComponentType<{ className?: string }>
  tint: string
  badge?: string
  children: React.ReactNode
}) {
  return (
    <article className="flex flex-col gap-3 rounded-3xl border bg-card p-3.5 shadow-sm">
      <div className="flex items-center justify-between">
        <span className={cn('flex size-9 items-center justify-center rounded-2xl text-[#1f2a44]', tint)}>
          <Icon className="size-4" />
        </span>
        {badge && (
          <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-bold text-muted-foreground">{badge}</span>
        )}
      </div>
      <h3 className="font-display text-base font-extrabold leading-none">{title}</h3>
      {children}
    </article>
  )
}

function ActionButton({
  onClick,
  done,
  icon: Icon,
  children,
  className,
}: {
  onClick: () => void
  done?: boolean
  icon: React.ComponentType<{ className?: string }>
  children: React.ReactNode
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'mt-auto flex h-9 items-center justify-center gap-1.5 rounded-xl text-xs font-bold transition-all active:scale-95',
        done ? 'bg-mint text-[#1f2a44]' : 'bg-primary text-primary-foreground',
        className,
      )}
    >
      {done ? <Check className="size-3.5" /> : <Icon className="size-3.5" />}
      {children}
    </button>
  )
}

function AgendaCard() {
  const [reminded, setReminded] = useState(false)
  return (
    <Card title="Agenda" icon={CalendarDays} tint="bg-sky" badge="Hoy">
      <ul className="flex flex-col gap-1.5 text-xs">
        <li className="flex gap-2">
          <span className="font-bold text-primary">10:30</span>
          <span className="truncate">Reunión de equipo</span>
        </li>
        <li className="flex gap-2">
          <span className="font-bold text-primary">18:00</span>
          <span className="truncate">Paseo en el parque</span>
        </li>
      </ul>
      <ActionButton onClick={() => setReminded((r) => !r)} done={reminded} icon={BellPlus}>
        {reminded ? 'Recordatorio listo' : 'Recordatorio'}
      </ActionButton>
    </Card>
  )
}

function WhatsAppCard() {
  const [sent, setSent] = useState(false)
  return (
    <Card title="WhatsApp" icon={MessageCircle} tint="bg-mint" badge="3 nuevos">
      <div className="text-xs">
        <p className="font-bold">Laura</p>
        <p className="line-clamp-2 text-muted-foreground">{'¿Nos vemos para comer mañana?'}</p>
      </div>
      <ActionButton onClick={() => setSent((s) => !s)} done={sent} icon={Send}>
        {sent ? 'Enviado' : 'Responder'}
      </ActionButton>
    </Card>
  )
}

function CallsCard() {
  const [calling, setCalling] = useState(false)
  return (
    <Card title="Llamadas" icon={Phone} tint="bg-peach" badge={calling ? 'En curso' : 'Libre'}>
      <div className="flex items-center gap-2 text-xs">
        <span
          aria-hidden="true"
          className={cn('size-2 rounded-full', calling ? 'animate-pulse bg-mint' : 'bg-muted-foreground/40')}
        />
        <p className="text-muted-foreground">{calling ? 'Llamando a Mamá…' : 'Sin llamadas activas'}</p>
      </div>
      <ActionButton
        onClick={() => setCalling((c) => !c)}
        icon={calling ? PhoneOff : Phone}
        className={calling ? 'bg-destructive text-destructive-foreground' : undefined}
      >
        {calling ? 'Colgar' : 'Llamar a Mamá'}
      </ActionButton>
    </Card>
  )
}

function EmailCard() {
  const [drafted, setDrafted] = useState(false)
  return (
    <Card title="Correo" icon={Mail} tint="bg-lavender" badge="5 sin leer">
      <div className="text-xs">
        <p className="font-bold">Factura de octubre</p>
        <p className="truncate text-muted-foreground">facturacion@empresa.com</p>
      </div>
      <ActionButton onClick={() => setDrafted((d) => !d)} done={drafted} icon={PenLine}>
        {drafted ? 'Borrador creado' : 'Redactar'}
      </ActionButton>
    </Card>
  )
}
