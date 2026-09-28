export type VoiceState = 'idle' | 'listening' | 'thinking' | 'speaking'

export type Swatch = 'sky' | 'peach' | 'lavender' | 'mint'

export type DogCharacter = {
  id: string
  breed: string
  defaultName: string
  image: string
  personality: string
  swatch: Swatch
  idleAnimation: string
  activeAnimation: string
  voice: { pitch: number; rate: number }
  phrases: {
    greetings: string[]
    listening: string[]
    thinking: string[]
    replies: string[]
  }
}

export const DOG_CHARACTERS: DogCharacter[] = [
  {
    id: 'black-shepherd',
    breed: 'Pastor Negro',
    defaultName: 'Negra',
    image: '/dogs/pixar-black-shepherd.png',
    personality: 'Leal y protectora',
    swatch: 'sky',
    idleAnimation: 'animate-float',
    activeAnimation: 'animate-hop',
    voice: { pitch: 1.15, rate: 1.05 },
    phrases: {
      greetings: [
        '¡{user}! Aquí está {dog}, lista y vigilando todo. ¿En qué te ayudo hoy?',
        'Hola, {user}. Ya revisé tu día: todo bajo control. Tú solo dime y yo me encargo.',
        '¡Qué alegría verte, {user}! {dog} reportándose, con las orejas bien atentas.',
      ],
      listening: ['Te escucho, {user}. Soy toda orejas.', 'Dime, {user}, estoy atenta.'],
      thinking: ['Déjame olfatear eso un momento…', 'Revisando todo con cuidado, {user}…'],
      replies: [
        '¡Hecho, {user}! Lo dejé listo y bien protegido.',
        'Listo. Nada se me escapa cuando se trata de ti, {user}.',
        'Cumplido. Si necesitas algo más, {dog} sigue aquí a tu lado.',
      ],
    },
  },
  {
    id: 'pug',
    breed: 'Pug',
    defaultName: 'Pancho',
    image: '/dogs/pixar-pug.png',
    personality: 'Juguetón y bromista',
    swatch: 'peach',
    idleAnimation: 'animate-wiggle',
    activeAnimation: 'animate-bounce-pug',
    voice: { pitch: 1.5, rate: 1.15 },
    phrases: {
      greetings: [
        '¡Guau guau, {user}! {dog} al rescate. ¿Qué travesura hacemos hoy?',
        '¡{user}! Te estaba esperando… bueno, y también a una galleta. ¿Qué necesitas?',
        '¡Hola, hola, {user}! Hoy me siento súper productivo. Casi.',
      ],
      listening: ['¡Soy todo oídos… y arrugas! Dime, {user}.', 'Shh, shh, te escucho, {user}.'],
      thinking: ['Mmm… pensando con mi cerebrito de pug…', 'Dame un segundo, {user}, que se me cruzó una ardilla…'],
      replies: [
        '¡Listo, {user}! Más rápido que yo persiguiendo una galleta.',
        '¡Hecho! ¿Me gané un premio, {user}? Solo digo…',
        '¡Tarea cumplida! {dog} es el mejor asistente con cola enroscada.',
      ],
    },
  },
  {
    id: 'french-bulldog',
    breed: 'Bulldog Francés',
    defaultName: 'Coco',
    image: '/dogs/pixar-french-bulldog.png',
    personality: 'Elegante y relajado',
    swatch: 'lavender',
    idleAnimation: 'animate-sway',
    activeAnimation: 'animate-float',
    voice: { pitch: 1.0, rate: 0.92 },
    phrases: {
      greetings: [
        'Bonjour, {user}. Soy {dog}. Con calma y estilo, lo resolvemos todo.',
        'Ah, {user}, qué placer. Tómate un café, yo me ocupo de lo demás.',
        'Buen día, {user}. Hoy tenemos una agenda muy chic.',
      ],
      listening: ['Te escucho con toda la calma del mundo, {user}.', 'Adelante, {user}, sin prisas.'],
      thinking: ['Un instante… lo bueno se hace con elegancia.', 'Reflexionando, {user}…'],
      replies: [
        'Listo, {user}. Con mucho estilo, como siempre.',
        'C’est fait. ¿Algo más para ti, {user}?',
        'Resuelto con serenidad. {dog} vuelve a su cojín.',
      ],
    },
  },
  {
    id: 'dogo-argentino',
    breed: 'Dogo Argentino',
    defaultName: 'Thor',
    image: '/dogs/pixar-dogo-argentino.png',
    personality: 'Imponente y bonachón',
    swatch: 'mint',
    idleAnimation: 'animate-float',
    activeAnimation: 'animate-stomp',
    voice: { pitch: 0.75, rate: 0.98 },
    phrases: {
      greetings: [
        '¡Qué tal, {user}! Soy {dog}. Grandote por fuera, blandito por dentro. ¿Qué hacemos?',
        '¡{user}! Aquí está tu guardián. Nadie se mete con tu agenda mientras yo esté.',
        '¡Buenas, {user}! {dog} llegó con toda la energía, che.',
      ],
      listening: ['Dale, {user}, te escucho fuerte y claro.', 'Contame, {user}, estoy acá.'],
      thinking: ['Pensando con toda la fuerza…', 'Un toque, {user}, ya lo tengo casi…'],
      replies: [
        '¡Ya está, {user}! Tarea cumplida, vamos por la siguiente.',
        'Listo. Protegido y resuelto, como corresponde, {user}.',
        '¡Hecho! Ahora, ¿un abrazo de oso para {dog}?',
      ],
    },
  },
]

export const SWATCH_BG: Record<Swatch, string> = {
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

export function getDog(id: string) {
  return DOG_CHARACTERS.find((d) => d.id === id) ?? DOG_CHARACTERS[0]
}

export function fillPhrase(template: string, names: { dog: string; user: string }) {
  return template.replaceAll('{dog}', names.dog).replaceAll('{user}', names.user)
}

export function randomIndex(length: number, avoid?: number) {
  if (length <= 1) return 0
  let i = Math.floor(Math.random() * length)
  if (i === avoid) i = (i + 1) % length
  return i
}

export type Background =
  | { kind: 'gradient'; id: 'dark' | 'neon' | 'minimal' }
  | { kind: 'room' }
  | { kind: 'solid'; color: string }
  | { kind: 'image'; url: string }

export const GRADIENTS: Record<'dark' | 'neon' | 'minimal', { label: string; css: string; tone: 'dark' | 'light' }> = {
  minimal: {
    label: 'Minimalista',
    css: 'linear-gradient(165deg, #f8f9fa 0%, #eef1f8 55%, #fdf1ec 100%)',
    tone: 'light',
  },
  dark: {
    label: 'Oscuro',
    css: 'linear-gradient(165deg, #141a2e 0%, #1f2a44 55%, #2a2450 100%)',
    tone: 'dark',
  },
  neon: {
    label: 'Neón',
    css: 'radial-gradient(circle at 15% 10%, rgba(255,110,199,0.45), transparent 45%), radial-gradient(circle at 90% 60%, rgba(64,224,208,0.4), transparent 45%), linear-gradient(165deg, #150f33 0%, #2b1a5e 55%, #0d3b52 100%)',
    tone: 'dark',
  },
}

export function backgroundStyle(bg: Background): React.CSSProperties {
  switch (bg.kind) {
    case 'gradient':
      return { backgroundImage: GRADIENTS[bg.id].css }
    case 'room':
      return { backgroundImage: 'url(/backgrounds/cozy-room.png)', backgroundSize: 'cover', backgroundPosition: 'center' }
    case 'solid':
      return { backgroundColor: bg.color }
    case 'image':
      return { backgroundImage: `url(${bg.url})`, backgroundSize: 'cover', backgroundPosition: 'center' }
  }
}

export type ChatMessage = { id: string; role: 'user' | 'dog'; text: string }
