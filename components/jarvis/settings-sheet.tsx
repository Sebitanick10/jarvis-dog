'use client'

import { useRef } from 'react'
import Image from 'next/image'
import { Check, ImageUp, Palette, Webhook, X } from 'lucide-react'
import { DOG_CHARACTERS, GRADIENTS, SWATCH_BG, backgroundStyle, type Background } from '@/lib/jarvis-data'
import { cn } from '@/lib/utils'

const PET_SUGGESTIONS = ['Negra', 'Thor', 'Jarvis', 'Luna']
const USER_SUGGESTIONS = ['Tío Uriel', 'Jefe', 'Papá', 'Dueño']

export function SettingsSheet({
  dogId,
  petName,
  defaultPetName,
  userAlias,
  background,
  webhookUrl,
  onPetNameChange,
  onUserAliasChange,
  onSelectDog,
  onBackgroundChange,
  onWebhookUrlChange,
  onClose,
}: {
  dogId: string
  petName: string
  defaultPetName: string
  userAlias: string
  background: Background
  webhookUrl: string
  onPetNameChange: (v: string) => void
  onUserAliasChange: (v: string) => void
  onSelectDog: (id: string) => void
  onBackgroundChange: (bg: Background) => void
  onWebhookUrlChange: (v: string) => void
  onClose: () => void
}) {
  const uploadedUrlRef = useRef<string | null>(background.kind === 'image' ? background.url : null)
  const solidColor = background.kind === 'solid' ? background.color : '#ffe8dc'

  function handleUpload(file: File | undefined) {
    if (!file || !file.type.startsWith('image/')) return
    if (uploadedUrlRef.current) URL.revokeObjectURL(uploadedUrlRef.current)
    const url = URL.createObjectURL(file)
    uploadedUrlRef.current = url
    onBackgroundChange({ kind: 'image', url })
  }

  const webhookInvalid = webhookUrl.trim() !== '' && !/^https:\/\/\S+$/i.test(webhookUrl.trim())

  return (
    <div className="absolute inset-0 z-50 flex flex-col justify-end">
      <button
        type="button"
        aria-label="Cerrar ajustes"
        onClick={onClose}
        className="absolute inset-0 bg-[#1f2a44]/45 backdrop-blur-[2px] animate-in fade-in"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
        onKeyDown={(e) => e.key === 'Escape' && onClose()}
        className="relative flex max-h-[90%] flex-col rounded-t-[2rem] border-t bg-card shadow-2xl animate-in slide-in-from-bottom duration-300"
      >
        <div className="flex items-center justify-between px-5 pb-2 pt-4">
          <h2 id="settings-title" className="font-display text-lg font-black">
            Ajustes
          </h2>
          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label="Cerrar"
            className="flex size-9 items-center justify-center rounded-full bg-muted"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="flex flex-col gap-6 overflow-y-auto px-5 pb-8 pt-2">
          <Field id="pet-name" label="Nombre de tu mascota" hint={`Por defecto: ${defaultPetName}`}>
            <input
              id="pet-name"
              value={petName}
              onChange={(e) => onPetNameChange(e.target.value)}
              placeholder={defaultPetName}
              maxLength={40}
              className={inputClass}
            />
            <Chips options={PET_SUGGESTIONS} onPick={onPetNameChange} />
          </Field>

          <Field id="user-alias" label="¿Cómo quieres que te llame?">
            <input
              id="user-alias"
              value={userAlias}
              onChange={(e) => onUserAliasChange(e.target.value)}
              placeholder="Tu nombre"
              maxLength={40}
              className={inputClass}
            />
            <Chips options={USER_SUGGESTIONS} onPick={onUserAliasChange} />
          </Field>

          <fieldset>
            <legend className={legendClass}>Raza</legend>
            <div className="grid grid-cols-4 gap-2">
              {DOG_CHARACTERS.map((dog) => {
                const selected = dog.id === dogId
                return (
                  <button
                    key={dog.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onSelectDog(dog.id)}
                    className={cn(
                      'flex flex-col items-center gap-1 rounded-2xl border p-2 transition-all',
                      selected ? 'border-primary bg-primary/10' : 'bg-background',
                    )}
                  >
                    <span className={cn('relative size-11 overflow-hidden rounded-full', SWATCH_BG[dog.swatch])}>
                      <Image
                        src={dog.image}
                        alt=""
                        fill
                        sizes="44px"
                        className="origin-[50%_28%] scale-[3.2] object-cover mix-blend-multiply"
                      />
                    </span>
                    <span className="text-center text-[10px] font-semibold leading-tight">{dog.breed}</span>
                  </button>
                )
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend className={legendClass}>Fondo de pantalla</legend>
            <div className="grid grid-cols-3 gap-2">
              {(Object.keys(GRADIENTS) as (keyof typeof GRADIENTS)[]).map((id) => (
                <BackgroundTile
                  key={id}
                  label={GRADIENTS[id].label}
                  selected={background.kind === 'gradient' && background.id === id}
                  style={backgroundStyle({ kind: 'gradient', id })}
                  onClick={() => onBackgroundChange({ kind: 'gradient', id })}
                />
              ))}
              <BackgroundTile
                label="Habitación 3D"
                selected={background.kind === 'room'}
                style={backgroundStyle({ kind: 'room' })}
                onClick={() => onBackgroundChange({ kind: 'room' })}
              />

              <label
                className={cn(
                  'relative flex h-20 cursor-pointer flex-col items-center justify-end overflow-hidden rounded-2xl border-2 p-1.5 focus-within:ring-2 focus-within:ring-ring',
                  background.kind === 'solid' ? 'border-primary' : 'border-transparent',
                )}
                style={{ backgroundColor: solidColor }}
              >
                <input
                  type="color"
                  value={solidColor}
                  onChange={(e) => onBackgroundChange({ kind: 'solid', color: e.target.value })}
                  className="absolute inset-0 size-full cursor-pointer opacity-0"
                />
                <Palette aria-hidden="true" className="absolute left-1/2 top-3 size-5 -translate-x-1/2 text-[#1f2a44]/70" />
                <TileLabel>Color sólido</TileLabel>
              </label>

              <label
                className={cn(
                  'relative flex h-20 cursor-pointer flex-col items-center justify-end overflow-hidden rounded-2xl border-2 bg-muted bg-cover bg-center p-1.5 focus-within:ring-2 focus-within:ring-ring',
                  background.kind === 'image' ? 'border-primary' : 'border-dashed border-border',
                )}
                style={background.kind === 'image' ? { backgroundImage: `url(${background.url})` } : undefined}
              >
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleUpload(e.target.files?.[0])}
                  className="sr-only"
                />
                <ImageUp aria-hidden="true" className="absolute left-1/2 top-3 size-5 -translate-x-1/2 text-muted-foreground" />
                <TileLabel>Subir imagen</TileLabel>
              </label>
            </div>
          </fieldset>

          <Field
            id="webhook-url"
            label="Webhook de n8n"
            icon={<Webhook className="size-4 text-primary" />}
            hint="Envía por POST: texto, raza, nombre del perro y tu nombre. Si lo dejas vacío se usa N8N_WEBHOOK_URL del servidor, y si no existe respondo en modo local."
          >
            <input
              id="webhook-url"
              type="url"
              inputMode="url"
              value={webhookUrl}
              onChange={(e) => onWebhookUrlChange(e.target.value)}
              placeholder="https://tu-n8n.app/webhook/jarvis"
              aria-invalid={webhookInvalid}
              className={cn(inputClass, webhookInvalid && 'border-destructive')}
            />
            {webhookInvalid && <p className="text-xs font-medium text-destructive">La URL debe empezar con https://</p>}
          </Field>
        </div>
      </div>
    </div>
  )
}

const inputClass =
  'h-11 w-full rounded-2xl border bg-background px-4 text-sm outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-ring'
const legendClass = 'mb-2 text-sm font-bold'

function Field({
  id,
  label,
  hint,
  icon,
  children,
}: {
  id: string
  label: string
  hint?: string
  icon?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="flex items-center gap-1.5 text-sm font-bold">
        {icon}
        {label}
      </label>
      {children}
      {hint && <p className="text-xs leading-relaxed text-muted-foreground">{hint}</p>}
    </div>
  )
}

function Chips({ options, onPick }: { options: string[]; onPick: (v: string) => void }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          onClick={() => onPick(o)}
          className="rounded-full bg-muted px-3 py-1 text-xs font-semibold transition-colors hover:bg-primary/15"
        >
          {o}
        </button>
      ))}
    </div>
  )
}

function BackgroundTile({
  label,
  selected,
  style,
  onClick,
}: {
  label: string
  selected: boolean
  style: React.CSSProperties
  onClick: () => void
}) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      style={style}
      className={cn(
        'relative flex h-20 flex-col items-center justify-end overflow-hidden rounded-2xl border-2 p-1.5',
        selected ? 'border-primary' : 'border-border',
      )}
    >
      {selected && (
        <span className="absolute right-1.5 top-1.5 flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <Check className="size-3" />
        </span>
      )}
      <TileLabel>{label}</TileLabel>
    </button>
  )
}

function TileLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative rounded-full bg-card/90 px-2 py-0.5 text-[10px] font-bold text-card-foreground backdrop-blur">
      {children}
    </span>
  )
}
