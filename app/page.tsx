import { JarvisApp } from '@/components/jarvis/jarvis-app'
import { PhoneFrame } from '@/components/jarvis/phone-frame'

export default function Page() {
  return (
    <main className="min-h-dvh bg-background md:flex md:items-center md:justify-center md:bg-grid md:p-8">
      <h1 className="sr-only">JARVIS Dog AI — Asistente de voz</h1>
      <PhoneFrame>
        <JarvisApp />
      </PhoneFrame>
    </main>
  )
}
