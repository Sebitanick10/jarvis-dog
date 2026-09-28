'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Mail, Lock, User } from 'lucide-react'
import { cn } from '@/lib/utils'

type Mode = 'login' | 'register'

export function LoginScreen({ onAuthenticated }: { onAuthenticated: (name: string) => void }) {
  const [mode, setMode] = useState<Mode>('login')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const displayName = name.trim() || email.split('@')[0] || 'Amigo'
    onAuthenticated(displayName)
  }

  return (
    <div className="flex h-full flex-col overflow-y-auto px-6 pb-8 pt-12">
      <div className="relative mx-auto flex size-44 items-center justify-center">
        <div aria-hidden="true" className="absolute inset-0 rounded-full bg-sky/60" />
        <Image
          src="/dogs/pixar-german-shepherd.png"
          alt="Max, el Pastor Alemán de JARVIS Dog AI, saludando"
          width={260}
          height={260}
          priority
          className="relative size-52 animate-float object-cover mix-blend-multiply"
        />
      </div>

      <div className="mt-2 text-center">
        <p className="font-display text-3xl font-black tracking-tight">
          JARVIS <span className="text-primary">Dog</span> AI
        </p>
        <p className="mt-1 text-pretty text-sm text-muted-foreground">
          Tu asistente de voz más peludo. Crea tu cuenta privada y empieza a hablar.
        </p>
      </div>

      <div role="tablist" aria-label="Tipo de acceso" className="mx-auto mt-6 flex w-full rounded-full bg-muted p-1">
        {(['login', 'register'] as const).map((m) => (
          <button
            key={m}
            role="tab"
            type="button"
            aria-selected={mode === m}
            onClick={() => setMode(m)}
            className={cn(
              'flex-1 rounded-full py-2 font-display text-sm font-bold transition-all',
              mode === m ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground',
            )}
          >
            {m === 'login' ? 'Iniciar sesión' : 'Registrarse'}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => onAuthenticated('Amigo')}
        className="mt-5 flex h-12 w-full items-center justify-center gap-3 rounded-2xl border bg-card font-semibold shadow-sm transition-transform active:scale-[0.98]"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5">
          <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.7Z" />
          <path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24Z" />
          <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8l4-3.1Z" />
          <path fill="#EA4335" d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9Z" />
        </svg>
        Continuar con Google
      </button>

      <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-border" />o con tu correo<span className="h-px flex-1 bg-border" />
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        {mode === 'register' && (
          <Field icon={User} label="Nombre" type="text" value={name} onChange={setName} autoComplete="name" />
        )}
        <Field icon={Mail} label="Correo electrónico" type="email" value={email} onChange={setEmail} autoComplete="email" required />
        <Field
          icon={Lock}
          label="Contraseña"
          type="password"
          value={password}
          onChange={setPassword}
          autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
          required
        />
        <button
          type="submit"
          className="mt-2 h-12 rounded-2xl bg-primary font-display text-base font-extrabold text-primary-foreground shadow-[0_10px_24px_-8px_var(--primary)] transition-transform active:scale-[0.98]"
        >
          {mode === 'login' ? 'Entrar' : 'Crear mi cuenta'}
        </button>
      </form>

      <p className="mt-5 text-center text-xs text-muted-foreground">
        Cada cuenta es privada: tus datos y conversaciones solo son tuyos.
      </p>
    </div>
  )
}

function Field({
  icon: Icon,
  label,
  value,
  onChange,
  ...props
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
  onChange: (v: string) => void
} & Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'value'>) {
  return (
    <label className="flex h-12 items-center gap-3 rounded-2xl border bg-card px-4 focus-within:ring-2 focus-within:ring-ring">
      <Icon className="size-4 text-muted-foreground" />
      <span className="sr-only">{label}</span>
      <input
        {...props}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={label}
        className="h-full flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
      />
    </label>
  )
}
