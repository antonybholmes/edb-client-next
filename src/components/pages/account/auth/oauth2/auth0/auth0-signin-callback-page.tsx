'use client'

import { useEdbAuth } from '@/components/edb/auth/edb-auth'

import { ClientLayout } from '@/app/client-layout'
import { useEdbSession } from '@/components/edb/auth/session'
import { AuthProvider } from '@/providers/auth-provider'
import { useAuth0 } from '@auth0/auth0-react'
import { useEffect, useState } from 'react'
import { BaseSignInCallbackPage } from '../../signin-callback-page'

export function CallbackPage() {
  const { signInWithAuth0 } = useEdbAuth()
  const { redirectTarget } = useEdbSession()

  //const [state, setState] = useState<IRedirectState | null>(null)
  const [allowRedirect, setAllowRedirect] = useState(false)

  const {
    getIdTokenClaims,

    isLoading,
    isAuthenticated,
  } = useAuth0()

  useEffect(() => {
    async function processCallback() {
      if (isLoading || !isAuthenticated) {
        return
      }

      try {
        const idTokenClaims = await getIdTokenClaims()
        const idToken = idTokenClaims?.__raw ?? ''

        console.log('Auth0 ID Token:', idToken)

        await signInWithAuth0(idToken)

        //setAllowRedirect(true)
      } catch (error) {
        console.error('Error handling redirect callback:', error)
      }
    }
    processCallback()
  }, [isAuthenticated, isLoading])

  return (
    <BaseSignInCallbackPage
      target={redirectTarget}
      allowRedirect={allowRedirect}
    />
  )
}

export function SignInCallbackQueryPage() {
  return (
    <ClientLayout>
      <AuthProvider>
        <CallbackPage />
      </AuthProvider>
    </ClientLayout>
  )
}
