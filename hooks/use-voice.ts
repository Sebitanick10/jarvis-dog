'use client'

import { useCallback, useRef, useSyncExternalStore } from 'react'

type RecognitionResultEvent = { results: ArrayLike<ArrayLike<{ transcript: string }> & { isFinal: boolean }> }

type Recognition = {
  lang: string
  interimResults: boolean
  continuous: boolean
  start: () => void
  stop: () => void
  abort: () => void
  onresult: ((e: RecognitionResultEvent) => void) | null
  onerror: ((e: { error: string }) => void) | null
  onend: (() => void) | null
}

function getRecognitionCtor(): (new () => Recognition) | null {
  if (typeof window === 'undefined') return null
  const w = window as unknown as { SpeechRecognition?: new () => Recognition; webkitSpeechRecognition?: new () => Recognition }
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null
}

const subscribe = () => () => {}

export function useVoice() {
  const recognitionRef = useRef<Recognition | null>(null)
  const supported = useSyncExternalStore(
    subscribe,
    () => getRecognitionCtor() !== null,
    () => false,
  )

  const listen = useCallback(
    (handlers: { onInterim: (text: string) => void; onFinal: (text: string) => void; onError: (message: string) => void }) => {
      const Ctor = getRecognitionCtor()
      if (!Ctor) {
        handlers.onError('Tu navegador no admite reconocimiento de voz. Escríbeme en el chat.')
        return
      }
      recognitionRef.current?.abort()
      const rec = new Ctor()
      rec.lang = 'es-ES'
      rec.interimResults = true
      rec.continuous = false
      let finalText = ''
      let failed = false

      rec.onresult = (e) => {
        let interim = ''
        for (let i = 0; i < e.results.length; i++) {
          const result = e.results[i]
          if (result.isFinal) finalText += result[0].transcript
          else interim += result[0].transcript
        }
        handlers.onInterim((finalText + interim).trim())
      }
      rec.onerror = (e) => {
        failed = true
        const message =
          e.error === 'not-allowed' || e.error === 'service-not-allowed'
            ? 'Necesito permiso para usar el micrófono. También puedes escribirme en el chat.'
            : e.error === 'no-speech'
              ? 'No escuché nada. ¿Lo intentamos otra vez?'
              : 'No pude escucharte bien. Prueba de nuevo o escríbeme.'
        handlers.onError(message)
      }
      rec.onend = () => {
        recognitionRef.current = null
        if (failed) return
        const text = finalText.trim()
        if (text) handlers.onFinal(text)
        else handlers.onError('No escuché nada. ¿Lo intentamos otra vez?')
      }

      recognitionRef.current = rec
      try {
        rec.start()
      } catch {
        handlers.onError('No pude activar el micrófono.')
      }
    },
    [],
  )

  const stopListening = useCallback(() => {
    recognitionRef.current?.stop()
  }, [])

  const cancelListening = useCallback(() => {
    const rec = recognitionRef.current
    if (!rec) return
    rec.onend = null
    rec.onerror = null
    rec.abort()
    recognitionRef.current = null
  }, [])

  const speak = useCallback((text: string, voice: { pitch: number; rate: number }, onEnd: () => void) => {
    const fallbackMs = Math.min(9000, 1200 + text.length * 55)
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      const t = setTimeout(onEnd, fallbackMs)
      return () => clearTimeout(t)
    }
    let done = false
    const finish = () => {
      if (done) return
      done = true
      clearTimeout(safety)
      onEnd()
    }
    const safety = setTimeout(finish, fallbackMs + 4000)
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = 'es-ES'
    utterance.pitch = voice.pitch
    utterance.rate = voice.rate
    utterance.onend = finish
    utterance.onerror = finish
    window.speechSynthesis.speak(utterance)
    return () => {
      done = true
      clearTimeout(safety)
      window.speechSynthesis.cancel()
    }
  }, [])

  return { supported, listen, stopListening, cancelListening, speak }
}
