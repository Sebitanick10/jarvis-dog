export type VoiceState = 'idle' | 'listening' | 'thinking' | 'speaking'

export type DogCharacter = {
  id: string
  name: string
  nickname: string
  image: string
  personality: string
  greeting: string
  reply: string
  swatch: 'sky' | 'peach' | 'lavender' | 'mint'
}

export const DOG_CHARACTERS: DogCharacter[] = [
  {
    id: 'german-shepherd',
    name: 'Pastor Alemán',
    nickname: 'Max',
    image: '/dogs/pixar-german-shepherd.png',
    personality: 'Leal y organizado',
    greeting: '¡Hola! Soy Max. Todo en orden y listo para ayudarte.',
    reply: 'Entendido. Ya lo he anotado en tu agenda.',
    swatch: 'sky',
  },
  {
    id: 'pug',
    name: 'Pug',
    nickname: 'Pancho',
    image: '/dogs/pixar-pug.png',
    personality: 'Divertido y bromista',
    greeting: '¡Guau guau! Pancho al rescate. ¿Qué travesura hacemos hoy?',
    reply: '¡Hecho! Más rápido que yo persiguiendo una galleta.',
    swatch: 'peach',
  },
  {
    id: 'french-bulldog',
    name: 'Bulldog Francés',
    nickname: 'Coco',
    image: '/dogs/pixar-french-bulldog.png',
    personality: 'Elegante y tranquilo',
    greeting: 'Bonjour. Soy Coco, con calma lo resolvemos todo.',
    reply: 'Listo, con mucho estilo. ¿Algo más?',
    swatch: 'lavender',
  },
  {
    id: 'dogo-argentino',
    name: 'Dogo Argentino',
    nickname: 'Nieve',
    image: '/dogs/pixar-dogo-argentino.png',
    personality: 'Valiente y enérgico',
    greeting: '¡Qué tal, che! Soy Nieve. Con toda la energía para tu día.',
    reply: '¡Ya está! Tarea cumplida, vamos por la siguiente.',
    swatch: 'mint',
  },
]

export const SWATCH_BG: Record<DogCharacter['swatch'], string> = {
  sky: 'bg-sky',
  peach: 'bg-peach',
  lavender: 'bg-lavender',
  mint: 'bg-mint',
}

export const VOICE_LABELS: Record<VoiceState, string> = {
  idle: 'Toca para hablar',
  listening: 'Te escucho…',
  thinking: 'Pensando…',
  speaking: 'Hablando',
}
