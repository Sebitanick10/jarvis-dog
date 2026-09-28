'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Lock, Mail, ShieldCheck, User } from 'lucide-react'
import { cn } from '@/lib/utils'

type Mode = 'login' | 'register'

export function LoginScreen({ onAuthenticated }: { onAuthenticated: (name: string) => void }) {
  const [mode, setMode] = useState<Mode>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fallback = email.split('@')[0] || 'Usuario'
    onAuthenticated(mode === 'register' && name.trim() ? name.trim() : fallback)
  }

  return (
    <div className="relative flex h-full flex-col overflow-y-auto no-scrollbar bg-grid px-6 pb-8 pt-14">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 size-96 -translate-x-1/2 rounded-full bg-primary/25 blur-3xl"
      />

      <div className="relative flex flex-col items-center text-center">
        <div className="relative size-28">
          <div className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-accent/60" />
          <div className="absolute inset-2 overflow-hidden rounded-full border border-primary/60 shadow-[0_0_40px_rgba(47,91,255,0.6)]">
            <Image src="/dogs/german-shepherd.png" alt="" fill sizes="112px" className="object-cover" priority />
          </div>
        </div>
        <p className="mt-6 font-display text-[10px] tracking-[0.4em] text-accent">SISTEMA K9 · V2.4</p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-wider text-balance">
          JARVIS <span className="text-primary">Dog</span> AI
        </h2>
        <p className="mt-2 max-w-64 text-sm leading-relaxed text-muted-foreground text-pretty">
          Tu asistente de voz personal. Cada usuario, una sesión privada.
        </p>
      </div>

      <div role="tablist" aria-label="Modo de acceso" className="relative mt-8 grid grid-cols-2 rounded-xl border bg-card/70 p-1">
        {(['login', 'register'] as const).map((value) => (
          <button
            key={value}
            role="tab"
            type="button"
            aria-selected={mode === value}
            onClick={() => setMode(value)}
            className={cn(
              'rounded-lg py-2.5 text-sm font-medium transition-colors',
              mode === value
                ? 'bg-primary text-primary-foreground shadow-[0_0_20px_rgba(47,91,255,0.5)]'
                : 'text-muted-foreground hover:text-foreground',
            )}
          >
            {value === 'login' ? 'Iniciar sesión' : 'Registrarse'}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => onAuthenticated('Usuario Google')}
        className="relative mt-5 flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-accent/40 bg-card text-sm font-medium transition-colors hover:border-accent"
      >
        <GoogleIcon />
        Continuar con Google
      </button>

      <div className="relative my-5 flex items-center gap-3 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-border" />o con tu email<span className="h-px flex-1 bg-border" />
      </div>

      <form onSubmit={handleSubmit} className="relative flex flex-col gap-3">
        {mode === 'register' && (
          <Field icon={User} label="Nombre" type="text" value={name} onChange={setName} autoComplete="name" />
        )}
        <Field icon={Mail} label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" required />
        <Field
          icon={Lock}
          label="Contraseña"
          type="password"
          value={password}
          onChange={setPassword}
          autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
          required
          minLength={8}
        />
        {mode === 'login' && (
          <button type="button" className="self-end text-xs text-primary hover:underline">
            ¿Olvidaste tu contraseña?
          </button>
        )}
        <button
          type="submit"
          className="mt-2 h-12 rounded-xl bg-gradient-to-r from-primary to-[#5c7cff] font-display text-sm font-semibold tracking-widest text-primary-foreground shadow-[0_0_30px_rgba(47,91,255,0.55)] transition-transform active:scale-[0.98]"
        >
          {mode === 'login' ? 'ACCEDER' : 'CREAR CUENTA'}
        </button>
      </form>

      <p className="relative mt-auto flex items-center justify-center gap-2 pt-8 text-xs text-muted-foreground">
        <ShieldCheck className="size-4 text-accent" aria-hidden="true" />
        Sesión cifrada y privada por usuario
      </p>
    </div>
  )
}

type FieldProps = {
  icon: React.ComponentType<{ className?: string }>
  label: string
  type: string
  value: string
  onChange: (value: string) => void
  autoComplete?: string
  required?: boolean
  minLength?: number
}

function Field({ icon: Icon, label, onChange, ...props }: FieldProps) {
  return (
    <label className="flex h-12 items-center gap-3 rounded-xl border bg-card/80 px-4 transition-colors focus-within:border-primary focus-within:shadow-[0_0_20px_rgba(47,91,255,0.35)]">
      <Icon className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
      <span className="sr-only">{label}</span>
      <input
        {...props}
        placeholder={label}
        onChange={(event) => onChange(event.target.value)}
        className="h-full w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
      />
    </label>
  )
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09Z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.98.66-2.23 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23Z" />
      <path fill="#FBBC05" d="M5.84 14.11A6.6 6.6 0 0 1 5.5 12c0-.73.13-1.44.34-2.11V7.05H2.18A11 11 0 0 0 1 12c0 1.78.43 3.45 1.18 4.95l3.66-2.84Z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15A10.96 10.96 0 0 0 12 1 11 11 0 0 0 2.18 7.05l3.66 2.84C6.71 7.31 9.14 5.38 12 5.38Z" />
    </svg>
  )
}
