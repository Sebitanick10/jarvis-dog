'use client'

import Image from 'next/image'
import { useState } from 'react'
import type { DogSkin, VoiceState } from '@/lib/jarvis-data'
import { cn } from '@/lib/utils'

export function DogAvatar({ skin, voiceState }: { skin: DogSkin; voiceState: VoiceState }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const active = voiceState !== 'idle'

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - rect.left) / rect.width - 0.5
    const y = (event.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: y * -14, y: x * 14 })
  }

  return (
    <div
      className="relative mt-5 size-52 animate-float [perspective:800px]"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
    >
      <div aria-hidden="true" className="absolute -inset-3 animate-spin-slow rounded-full border border-dashed border-accent/50" />
      <div
        aria-hidden="true"
        className="absolute -inset-6 animate-spin-reverse rounded-full border-2 border-transparent border-t-primary/70 border-b-primary/30"
      />
      <div
        aria-hidden="true"
        className={cn(
          'absolute inset-0 rounded-full bg-primary/40 blur-2xl transition-opacity duration-500',
          active ? 'opacity-100' : 'opacity-50',
        )}
      />

      <div
        className="relative size-full overflow-hidden rounded-full border border-primary/60 bg-black shadow-[0_0_50px_rgba(47,91,255,0.55)] transition-transform duration-200 ease-out"
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      >
        <Image
          key={skin.id}
          src={skin.image}
          alt={`Avatar de JARVIS como ${skin.name} con ojos brillantes`}
          fill
          sizes="240px"
          priority
          className="object-cover animate-in fade-in zoom-in-95 duration-500"
        />

        {(['left-[31%] top-[38%]', 'left-[56%] top-[37%]'] as const).map((pos) => (
          <span
            key={pos}
            aria-hidden="true"
            className={cn(
              'absolute size-[13%] rounded-full bg-[radial-gradient(circle,rgba(120,160,255,0.95)_0%,rgba(47,91,255,0.5)_40%,transparent_70%)] mix-blend-screen',
              active ? 'animate-eye-pulse [animation-duration:0.9s]' : 'animate-eye-pulse',
              pos,
            )}
          />
        ))}

        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[10%] animate-scan bg-gradient-to-b from-transparent via-primary/40 to-transparent"
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[radial-gradient(circle,transparent_55%,rgba(4,6,12,0.85)_100%)]"
        />
      </div>

      <HudTick className="-left-8 top-1/2 -translate-y-1/2" label="HR 72" />
      <HudTick className="-right-8 top-1/2 -translate-y-1/2" label="AI 99%" />
    </div>
  )
}

function HudTick({ className, label }: { className: string; label: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn('absolute font-display text-[8px] tracking-widest text-accent/80 [writing-mode:vertical-rl]', className)}
    >
      {label}
    </span>
  )
}
