'use client'

import { useAuth0 } from '@auth0/auth0-react'

import { Button } from '@/themed/baseui/button'

import {} from '@/components/edb/auth/edb-signin'
import {
  HOME_REDIRECT_STATE,
  IRedirectState,
  useEdbSession,
} from '@/components/edb/auth/session'
import { SignInIcon } from '@/components/icons/sign-in-icon'
import { TEXT_SIGN_IN } from '@/consts'

export function Auth0SignInButton({
  state = HOME_REDIRECT_STATE,
}: {
  state: IRedirectState
}) {
  //const [, setSigninState] = useAtom(signinStateAtom)
  const { setRedirect } = useEdbSession()

  const { loginWithRedirect } = useAuth0()

  // Allow users to signin
  return (
    <Button
      variant="theme"
      size="lg"
      aria-label={TEXT_SIGN_IN}
      onClick={() => {
        setRedirect(state.target)

        loginWithRedirect({ appState: state })
      }}
    >
      <SignInIcon stroke="" />
      <span>{TEXT_SIGN_IN}</span>
    </Button>
  )
}
