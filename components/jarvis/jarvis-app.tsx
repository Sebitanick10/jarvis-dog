'use client'

import { useState } from 'react'
import { LoginScreen } from './login-screen'
import { HomeScreen } from './home-screen'
import { PhoneFrame } from './phone-frame'

export function JarvisApp() {
  const [userName, setUserName] = useState<string | null>(null)
  const [dark, setDark] = useState(false)

  return (
    <PhoneFrame dark={dark}>
      {userName ? (
        <HomeScreen
          userName={userName}
          dark={dark}
          onToggleTheme={() => setDark((d) => !d)}
          onSignOut={() => setUserName(null)}
        />
      ) : (
        <LoginScreen onAuthenticated={setUserName} />
      )}
    </PhoneFrame>
  )
}
