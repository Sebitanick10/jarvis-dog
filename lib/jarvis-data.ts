export type VoiceState = 'idle' | 'listening' | 'thinking' | 'speaking'

export type DogSkin = {
  id: string
  name: string
  codename: string
  image: string
}

export const DOG_SKINS: DogSkin[] = [
  { id: 'german-shepherd', name: 'Pastor Alemán', codename: 'K9-ALPHA', image: '/dogs/german-shepherd.png' },
  { id: 'doberman', name: 'Dóberman', codename: 'K9-SHADOW', image: '/dogs/doberman.png' },
  { id: 'husky', name: 'Husky', codename: 'K9-FROST', image: '/dogs/husky.png' },
  { id: 'labrador', name: 'Labrador', codename: 'K9-SOLAR', image: '/dogs/labrador.png' },
]

export const VOICE_LABELS: Record<VoiceState, string> = {
  idle: 'Toca para hablar',
  listening: 'Escuchando…',
  thinking: 'Procesando…',
  speaking: 'JARVIS está hablando',
}
