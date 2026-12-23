import {
  API_ACCOUNT_URL,
  API_LOGIN_HISTORY_URL,
  IClientInfo,
  IEdbUser,
  SESSION_API_KEY_SIGNIN_URL,
  SESSION_AUTH0_SIGNIN_URL,
  SESSION_AUTH_OTP_SEND_URL,
  SESSION_AUTH_OTP_SIGNIN_URL,
  SESSION_AUTH_SIGNIN_URL,
  SESSION_CLERK_SIGNIN_URL,
  SESSION_COGNITO_SIGNIN_URL,
  SESSION_REFRESH_URL,
  SESSION_SIGNOUT_URL,
  SESSION_SUPABASE_SIGNIN_URL,
  SESSION_URL,
  validateToken,
  type IEdbSession,
} from '@/components/edb/edb'
import { httpFetch } from '@/lib/http/http-fetch'
import {
  bearerHeaders,
  csfrHeaders,
  JSON_CONTENT_HEADERS,
} from '@/lib/http/urls'

//import { useQueryClient } from '@tanstack/react-query'

import { produce } from 'immer'
import { create } from 'zustand'
import { logger } from '../../../lib/logger'

import { persist } from 'zustand/middleware'

import { QueryBuilder } from '@/lib/http/query'
import { QueryObserverResult, useQuery } from '@tanstack/react-query'
import { getCSRFToken } from './csrf'
import {
  DEFAULT_AUDIENCE,
  getAccessToken,
  getUpdateToken,
  type TokenOpts,
} from './session'

type SigninMethod =
  | 'google'
  | 'github'
  | 'cognito'
  | 'clerk'
  | 'auth0'
  | 'supabase'
  | 'api-key'
  | 'username-password'
  | 'email-otp'
  | ''

export const SIGNIN_METHOD_MAP: Record<SigninMethod, string> = {
  google: 'Google',
  github: 'GitHub',
  cognito: 'Cognito',
  clerk: 'Clerk',
  auth0: 'Auth0',
  supabase: 'Supabase',
  'api-key': 'API Key',
  'username-password': 'Username/Password',
  'email-otp': 'Email OTP',
  '': 'Default',
}

interface IEdbSignInStore {
  signinMethod: SigninMethod
  setSignInMethod: (method: SigninMethod) => void
  clearSignInMethod: () => void
}

export const useEdbSignInStore = create<IEdbSignInStore>()(
  persist(
    (set) => ({
      signinMethod: 'auth0',
      setSignInMethod: (method) => set({ signinMethod: method }),
      clearSignInMethod: () => set({ signinMethod: '' }),
    }),
    {
      name: 'edb-signin', // localStorage key
    }
  )
)

interface ISigninHook extends IEdbSignInStore {
  isOAuth: boolean
  isGoogle: boolean
  isGithub: boolean
  isCognito: boolean
  isClerk: boolean
  isApiKey: boolean
  isUsernamePassword: boolean
  isEmailOtp: boolean
}

export function useEdbSignIn(): ISigninHook {
  const signinMethod = useEdbSignInStore((s) => s.signinMethod)
  const setSignInMethod = useEdbSignInStore((s) => s.setSignInMethod)
  const clearSignInMethod = useEdbSignInStore((s) => s.clearSignInMethod)

  return {
    signinMethod,
    setSignInMethod,
    clearSignInMethod,
    isOAuth: signinMethod === 'auth0',
    isGoogle: signinMethod === 'google',
    isGithub: signinMethod === 'github',
    isCognito: signinMethod === 'cognito',
    isClerk: signinMethod === 'clerk',
    isApiKey: signinMethod === 'api-key',
    isUsernamePassword: signinMethod === 'username-password',
    isEmailOtp: signinMethod === 'email-otp',
  }
}

/**
 * Fetches the CSRF token from the server or returns the existing one from cookies.
 * This method may throw an error if the token cannot be fetched.
 *
 * @returns a promise to a string of the token
 */
// export async function fetchCSRFToken(): Promise<string> {
//   const cookie = Cookies.get(CSRF_COOKIE_NAME)
//   const token = cookie?.split('|')[0]

//   if (token) {
//     return token
//   }

//   // this will also refresh the cookie
//   logger.log('Fetching CSRF token from server...')

//   const res = await httpFetch.getJson<{
//     data: { csrfToken: string }
//   }>(SESSION_REFRESH_CSRF_TOKENS_URL, { withCredentials: true })

//   token = res.data.csrfToken

//   logger.log('CSRF token fetched:', token)

//   return token
// }

export interface IEdbAuthStore {
  //session: IEdbSession | null
  loaded: boolean
  accessTokens: Record<string, string>
  error: string

  //csrfToken: string
  //setAccessToken: (token: string, audience?: string) => void
  //forceSessionRefresh: () => Promise<IEdbSession | null>
  invalidateSession: () => void
  //fetchSession: () => Promise<IEdbSession | null>
  fetchAccessToken: (opts?: { audience?: string }) => Promise<string>
}

export const useEdbAuthStore = create<IEdbAuthStore>((set, get) => ({
  //session: null,
  loaded: false,
  accessTokens: {},
  error: '',

  //csrfToken: '',

  // setAccessToken: (token: string, audience: string = 'edb') => {
  //   set(
  //     produce((state: IEdbAuthStore) => {
  //       state.accessTokens[audience] = token
  //     })
  //   )
  // },

  /**
   * Fetches the current session from the server.
   *
   * @returns Returns the current session if it exists, otherwise
   * attempts to refresh the session by making a request to the server.
   * If the session is refreshed, it will also update the settings
   * with the current user information.
   */
  // fetchSession: async () => {
  //   let s: IEdbSession | null = null

  //   //const csrfToken = getCsrfToken()

  //   // After refreshing the session, we can fetch the session info
  //   // to ensure we have the latest user information.
  //   // This is useful if the user has updated their profile or roles.

  //   try {
  //     const res = await httpFetch.getJson<{ data: IEdbSession }>(
  //       SESSION_INFO_URL,
  //       {
  //         //headers: csfrHeaders(csrfToken),
  //         withCredentials: true,
  //       }
  //     )

  //     s = res.data

  //     //set({ session: s, loaded: true, error: '' })

  //     if (useEdbSettingsStore.getState().users.length === 0) {
  //       useEdbSettingsStore.setState({
  //         users: [
  //           {
  //             //username: s!.user.username,
  //             id: s!.user.id,
  //             email: s!.user.email,
  //             name: s!.user.name,
  //             pictureUrl: s!.user.pictureUrl,
  //             groups: s!.user.groups,
  //           } as IBasicEdbUser,
  //         ],
  //       })
  //     }
  //   } catch {
  //     set({ error: 'Failed to fetch session' })
  //     s = null
  //   }

  //   return s
  // },

  /**
   * Forces a refresh of the current session.
   * This is useful if the session has expired or if you want to ensure
   * that the session is up to date with the server.
   * @returns
   */

  invalidateSession: () => {
    set({
      loaded: false,
      accessTokens: {},
      error: '',
    })
  },

  /**
   * Attempts to return cached access token, but if it determines
   * it is expired, attempts to refresh it.
   * @returns
   */
  fetchAccessToken: async (opts: TokenOpts = {}) => {
    const { audience = DEFAULT_AUDIENCE } = opts
    let accessToken = get().accessTokens[audience] ?? ''

    if (validateToken(accessToken)) {
      return accessToken
    }

    accessToken = await getAccessToken(opts)

    set(
      produce((state) => {
        state.accessTokens[audience] = accessToken
      })
    )

    return accessToken
  },
}))

export interface IEdbAuthHook extends Omit<
  IEdbAuthStore,
  'setSigninMethod' | 'accessTokens' | 'invalidateSession'
> {
  session: IEdbSession | null
  user: IEdbUser | null
  refreshUser: () => Promise<QueryObserverResult<IEdbUser, Error>>
  sendOTP: (email: string) => Promise<void>
  signInWithEmailOTP: (email: string, otp: string) => Promise<void>
  signInWithApiKey: (key: string) => Promise<void>
  signInWithEmailAndPassword: (email: string, password: string) => Promise<void>
  signInWithAuth0: (token: string) => Promise<void>
  signInWithCognito: (token: string) => Promise<void>
  signInWithClerk: (token: string) => Promise<void>
  signInWithSupabase: (token: string) => Promise<void>
  fetchUpdateToken: () => Promise<string>
  forceSessionRefresh: () => Promise<void>
  signout: () => Promise<void>
}

export function useEdbAuth(): IEdbAuthHook {
  //const session = useEdbAuthStore((state) => state.session)
  const invalidateSession = useEdbAuthStore((state) => state.invalidateSession)
  const loaded = useEdbAuthStore((state) => state.loaded)
  //const fetchSession = useEdbAuthStore((state) => state.fetchSession)
  //const refreshSession = useEdbAuthStore((state) => state.forceSessionRefresh)

  const error = useEdbAuthStore((state) => state.error)

  const { setSignInMethod } = useEdbSignInStore()

  const fetchAccessToken = useEdbAuthStore((state) => state.fetchAccessToken)

  // useEffect(() => {
  //   async function setup() {
  //     if (autoRefresh) {
  //       await fetchSession()
  //     }
  //   }

  //   setup()
  // }, [autoRefresh])

  const { data: session, refetch: refreshSession } = useQuery({
    queryKey: ['session'],
    queryFn: async () => {
      const res = await httpFetch.getJson<{ data: IEdbSession }>(SESSION_URL, {
        //headers: csfrHeaders(csrfToken),
        withCredentials: true,
      })

      return res.data
    },
  })

  const { data: user, refetch: refreshUser } = useQuery({
    queryKey: ['user'],
    queryFn: async () => {
      const accessToken = await fetchAccessToken()

      const res = await httpFetch.getJson<{ data: IEdbUser }>(API_ACCOUNT_URL, {
        headers: bearerHeaders(accessToken),
        //withCredentials: true,
      })

      return res.data
    },
  })

  // const { data: logins, refetch: refreshLogins } = useQuery({
  //   queryKey: ['logins'],
  //   queryFn: async () => {
  //     const accessToken = await fetchAccessToken()

  //     const res = await httpFetch.getJson<{ data: IClientInfo[] }>(
  //       API_LOGIN_HISTORY_URL,
  //       {
  //         headers: bearerHeaders(accessToken),
  //       }
  //     )

  //     return res.data
  //   },
  // })

  // useEffect(() => {
  //   if (!session) {
  //     return
  //   }

  //   updateSettings({
  //     users: [
  //       {
  //         //username: session!.user.username,
  //         id: session!.user.id,
  //         email: session!.user.email,
  //         name: session!.user.name,
  //         pictureUrl: session!.user.pictureUrl,
  //       } as IBasicEdbUser,
  //     ],
  //   })
  // }, [session])

  async function forceSessionRefresh() {
    let csrfToken = await getCSRFToken() //token

    // If the CSRF token is not available, attempt to fetch it.
    //if (!csrfToken) {
    //  csrfToken = await await fetchCSRFToken()
    //}

    if (!csrfToken) {
      //console.warn('No CSRF token available to fetch access token')
      return null
    }

    try {
      logger.debug('refreshSession', csrfToken)

      await httpFetch.post(SESSION_REFRESH_URL, {
        headers: csfrHeaders(csrfToken),
        withCredentials: true,
      })

      refreshSession()
    } catch (err: any) {
      logger.warn('Failed to refresh session', err)

      return null
    }
  }

  async function fetchUpdateToken(opts: TokenOpts = {}): Promise<string> {
    return await getUpdateToken(opts)
  }

  async function signInWithApiKey(apiKey: string) {
    await httpFetch.post(SESSION_API_KEY_SIGNIN_URL, {
      body: { apiKey },
      headers: JSON_CONTENT_HEADERS,
      withCredentials: true,
    })

    await refreshUser()

    setSignInMethod('api-key')
  }

  async function signInWithEmailAndPassword(email: string, password: string) {
    await httpFetch.post(SESSION_AUTH_SIGNIN_URL, {
      body: { email, password },
      headers: JSON_CONTENT_HEADERS,
      withCredentials: true,
    })

    await refreshUser()

    setSignInMethod('username-password')
  }

  async function sendOTP(email: string) {
    await httpFetch.post(SESSION_AUTH_OTP_SEND_URL, {
      body: { email },
      headers: JSON_CONTENT_HEADERS,
    })

    await refreshSession()
  }

  async function signInWithEmailOTP(email: string, otp: string) {
    await httpFetch.post(SESSION_AUTH_OTP_SIGNIN_URL, {
      body: { email, otp },
      headers: JSON_CONTENT_HEADERS,
      withCredentials: true,
    })

    await refreshUser()
    setSignInMethod('email-otp')
  }

  async function signInWithAuth0(token: string) {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone // 'Europe/London' //

    console.log('Auth0 token:', token)

    console.log('Signing in with Auth0 token', SESSION_AUTH0_SIGNIN_URL)

    await httpFetch.post(SESSION_AUTH0_SIGNIN_URL, {
      headers: { ...bearerHeaders(token), Timezone: timeZone },
      withCredentials: true,
    })

    await refreshUser()

    setSignInMethod('auth0')
  }

  async function signInWithCognito(token: string) {
    await httpFetch.post(SESSION_COGNITO_SIGNIN_URL, {
      headers: bearerHeaders(token),
      withCredentials: true,
    })

    await refreshUser()

    setSignInMethod('cognito')
  }

  async function signInWithClerk(token: string) {
    await httpFetch.post(SESSION_CLERK_SIGNIN_URL, {
      headers: bearerHeaders(token),
      withCredentials: true,
    })

    await refreshUser()
    setSignInMethod('clerk')
  }

  async function signInWithSupabase(token: string) {
    await httpFetch.postJson(SESSION_SUPABASE_SIGNIN_URL, {
      headers: bearerHeaders(token),
      withCredentials: true,
    })

    // get a new token for this session
    //await fetchCsrfToken()

    await refreshUser()
    setSignInMethod('supabase')
  }

  async function signout() {
    invalidateSession()

    const csrfToken = await getCSRFToken()

    await httpFetch.post(SESSION_SIGNOUT_URL, {
      headers: csfrHeaders(csrfToken),
      withCredentials: true,
    })

    // remove user from cache
    // updateSettings(
    //   produce(settings, (draft) => {
    //     draft.users = []
    //   })
    // )
  }

  return {
    session,
    user,
    loaded,
    error,
    sendOTP,
    signInWithEmailOTP,
    signInWithApiKey,
    signInWithEmailAndPassword,
    signInWithAuth0,
    signInWithCognito,
    signInWithClerk,
    signInWithSupabase,
    refreshUser,
    forceSessionRefresh,
    fetchAccessToken,
    fetchUpdateToken,
    signout,
  }
}

export function useLogins(history: number) {
  const { fetchAccessToken } = useEdbAuth()

  const { data: logins, refetch: refreshLogins } = useQuery({
    queryKey: ['logins', history],
    queryFn: async () => {
      const accessToken = await fetchAccessToken()

      const params = new QueryBuilder()
      params.append('history', history)

      console.log('Fetching login history with params:', params.toString())

      const res = await httpFetch.getJson<{ data: IClientInfo[] }>(
        API_LOGIN_HISTORY_URL + '?' + params.toString(),
        {
          headers: bearerHeaders(accessToken),
        }
      )

      return res.data
    },
  })

  return { logins, refreshLogins }
}
