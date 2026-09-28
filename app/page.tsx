import { JarvisApp } from '@/components/jarvis/jarvis-app'

export default function Page() {
  return (
    <main className="min-h-dvh bg-background md:flex md:items-center md:justify-center md:bg-[radial-gradient(circle_at_20%_20%,#dfe6ff_0,transparent_40%),radial-gradient(circle_at_80%_80%,#ffe3d8_0,transparent_40%)] md:p-8">
      <h1 className="sr-only">JARVIS Dog AI — Asistente de voz</h1>
      <JarvisApp />
    </main>
  )
}
