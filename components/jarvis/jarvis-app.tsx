'use client'

import { useState } from 'react'
import { LoginScreen } from './login-screen'
import { HomeScreen } from './home-screen'

export function JarvisApp() {
  const [userName, setUserName] = useState<string | null>(null)

  if (!userName) {
    return <LoginScreen onAuthenticated={setUserName} />
  }

  return <HomeScreen userName={userName} onSignOut={() => setUserName(null)} />
}
