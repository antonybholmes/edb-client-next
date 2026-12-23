'use client'

import { TEXT_EMAIL_ERROR } from '@/layouts/signin-layout'

import {
  API_LOGIN_HISTORY_URL,
  DEFAULT_EDB_USER,
  IClientInfo,
  SESSION_USER_URL,
  TEXT_MY_ACCOUNT,
  type IEdbUser,
} from '@/components/edb/edb'

import {
  ComponentProps,
  ReactNode,
  useEffect,
  useRef,
  useState,
  type BaseSyntheticEvent,
} from 'react'

import { FormField, FormItem } from '@/components/shadcn/ui/themed/baseui/form'
import { VCenterRow } from '@/layout/v-center-row'
import { Button } from '@/themed/baseui/button'

import { Input } from '@/themed/baseui/input'

import { useEdbAuth } from '@/components/edb/auth/edb-auth'
import { httpFetch } from '@/lib/http/http-fetch'
import { bearerHeaders, csfrHeaders } from '@/lib/http/urls'

import { useForm, UseFormReturn } from 'react-hook-form'

import { IS_DEV_MODE } from '@/consts'

import { ClientLayout } from '@/app/client-layout'
import { textJoin } from '@/lib/text/text'

import { CenterLayout } from '@/layouts/center-layout'

import { useDialogs } from '@/components/dialogs/dialogs'
import { getCSRFToken } from '@/components/edb/auth/csrf'
import { ReloadIcon } from '@/components/icons/reload-icon'
import { BaseCol } from '@/components/layout/base-col'
import { CenterRow } from '@/components/layout/center-row'
import { Card } from '@/components/shadcn/ui/themed/card'
import { IconButton } from '@/components/shadcn/ui/themed/icon-button'
import { parseUserAgent } from '@/lib/http/agent'
import { QueryBuilder } from '@/lib/http/query'
import { zodResolver } from '@hookform/resolvers/zod'
import { useQuery } from '@tanstack/react-query'
import { format } from 'date-fns'
import {
  Boxes,
  Calendar,
  Camera,
  Edit3,
  Key,
  Monitor,
  Smartphone,
  User,
} from 'lucide-react'
import z from 'zod'
import { CodeBlock } from './code-block'
import { getCountryName } from './location'

export const UserFormSchema = z.object({
  id: z.string(),
  name: z.string(),
  // username: z.union([
  //   z
  //     .string()
  //     .min(1, {
  //       message: TEXT_USERNAME_REQUIRED,
  //     })
  //     .regex(
  //       /^[a-zA-Z0-9]+$/,
  //       'Username must consist of letters and numbers only or else be an email address.'
  //     ),
  //   z.email({
  //     message: TEXT_EMAIL_ERROR,
  //   }),
  // ]),
  email: z.email({
    message: TEXT_EMAIL_ERROR,
  }),
  pictureUrl: z.string(),
  // groups: z.array(
  //   z.object({
  //     id: z.string(),
  //     name: z.string(),
  //     roles: z.array(
  //       z.object({
  //         id: z.string(),
  //         name: z.string(),
  //         permissions: z.array(
  //           z.object({
  //             id: z.string(),
  //             name: z.string(),
  //           })
  //         ),
  //       })
  //     ),
  //   })
  // ),
  access: z
    .object({
      groups: z
        .array(
          z.object({
            id: z.string().optional(),
            name: z.string(),
            roles: z
              .array(
                z.object({
                  id: z.string().optional(),
                  name: z.string(),
                  permissions: z.array(
                    z.object({
                      id: z.string().optional(),
                      name: z.string(),
                    })
                  ),
                })
              )
              .optional(),
          })
        )
        .optional(),
      roles: z
        .array(
          z.object({
            id: z.string().optional(),
            name: z.string(),
            permissions: z.array(
              z.object({
                id: z.string().optional(),
                name: z.string(),
              })
            ),
          })
        )
        .optional(),
      permissions: z
        .array(
          z.object({
            id: z.string().optional(),
            name: z.string(),
          })
        )
        .optional(),
    })
    .optional(),
  authProviders: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      updatedAt: z.string(),
    })
  ),

  isLocked: z.boolean(),
  apiKeys: z.array(z.string()),
  createdAt: z.string().optional(),
  updatedAt: z.string().optional(),
  // logins: z
  //   .array(
  //     z.object({
  //       city: z.string().optional(),
  //       country: z.string().optional(),
  //       latitude: z.number().optional(),
  //       longitude: z.number().optional(),
  //       timezone: z.string().optional(),
  //       region: z.string().optional(),
  //     })
  //   )
  //   .optional(),
})

type UserFormValue = z.infer<typeof UserFormSchema>

export function MyAccountPage() {
  const btnRef = useRef<HTMLButtonElement>(null)

  const { open: openDialog } = useDialogs()

  const [isEditing, setIsEditing] = useState(false)

  const [history, setHistory] = useState<number>(5)

  const { session, user, forceSessionRefresh, fetchAccessToken } = useEdbAuth()

  const { data: logins } = useQuery({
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

  //const [roles, setRoles] = useState<string[]>([])
  //const roles = useMemo(() => rolesFromAccessToken(accessToken), [accessToken])

  // const form = useForm<IEdbUser>({
  //   defaultValues: {
  //     ...DEFAULT_EDB_USER,
  //   },
  // })

  const [tabs, setTabs] = useState<string[]>([
    'my-account',
    'password',
    'session',
  ])

  const [csrf, setCsrf] = useState('')

  const [accessToken, setAccessToken] = useState('')

  const form = useForm<UserFormValue>({
    resolver: zodResolver(UserFormSchema),
    defaultValues: {
      ...DEFAULT_EDB_USER,
    },
  })

  //logger.debug('form', csrfToken)

  // useEffect(() => {
  //   async function fetch() {
  //     const accessToken = await fetchAccessToken()

  //     //setUser(await getUser(accessToken))

  //     //setRoles(rolesFromAccessToken(accessToken))
  //   }

  //   fetch()
  // }, [])

  // useEffect(()=> {
  //   if (accessToken && reload) {
  //     refreshAccount()
  //   }
  // },[accessToken])

  useEffect(() => {
    async function fetchToken() {
      const token = await getCSRFToken()

      setCsrf(token)
    }

    async function getAccessToken() {
      const token = await fetchAccessToken()
      setAccessToken(token)
    }

    fetchToken()
    getAccessToken()
  }, [])

  useEffect(() => {
    if (user) {
      form.reset({
        ...user,
      })
    }
  }, [user])

  function handleCancel() {
    //setFormData(profile)
    setIsEditing(false)
  }

  async function updateRemoteUser(name: string) {
    // force load of token in case it expired and needs
    // refresh

    try {
      //const updateToken = await fetchUpdateToken()

      const csrfToken = await getCSRFToken()

      await httpFetch.post(SESSION_USER_URL, {
        body: {
          name,
        },

        //headers: bearerHeaders(updateToken),
        headers: csfrHeaders(csrfToken),
        withCredentials: true,
      })

      // what is returned is the updated user
      //const user: IUser = res.data

      // force update
      // refreshSession()

      openDialog({
        variant: 'alert',
        payload: {
          title: 'Account',
          content:
            'Your account information was updated.You will receive a confirmation email shortly.',
        },
      })
    } catch (err) {
      openDialog({
        variant: 'alert',
        payload: {
          title: 'Your account information could not be updated',
          type: 'warning',
          content: 'Please try again later.',
        },
      })
    }
  }

  async function onSubmit(data: IEdbUser, e: BaseSyntheticEvent | undefined) {
    e?.preventDefault()

    // if (password.length < 8) {
    //   toast({
    //     type: "add",
    //     alert: makeAlert({
    //       title:"Password",
    //       message: "Please enter your current password.",
    //       type: "error",
    //     }),
    //   })
    //   return
    // }

    updateRemoteUser(data.name)
  }

  // async function reloadAccount() {
  //   const account = await loadAccountFromCookie(true)

  //   setAccount(account)
  // }

  //const now = new Date()

  //sort authproviders by updated data
  // const providers: IAuthProvider[] =
  //   session && session.user.providers
  //     ? session.user.providers.sort(
  //         (a, b) =>
  //           new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
  //       )
  //     : []

  return (
    <CenterLayout title={TEXT_MY_ACCOUNT}>
      <BaseCol className="grow w-9/10 lg:w-8/10 xl:w-7/10 gap-6 mt-8">
        <Card className="w-full p-6">
          <div className="gap-4 grid grid-cols-1 lg:grid-cols-2">
            <VCenterRow className="gap-4">
              <BaseCol className="relative group shrink-0">
                <img
                  src={form.getValues('pictureUrl')}
                  //alt={session.user.name}
                  className="w-20 h-20 rounded-full object-cover ring-4 ring-slate-50"
                />
                <button
                  type="button"
                  aria-label="Change avatar"
                  className="absolute inset-0 flex items-center justify-center rounded-full bg-slate-900/50 text-white opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <Camera className="w-5 h-5" />
                </button>
              </BaseCol>
              <BaseCol>
                <h2 className="text-xl font-semibold">
                  {form.getValues('name')}
                </h2>

                <div className="flex items-center gap-2 pt-0.5 text-xs text-foreground/70">
                  <span>{form.getValues('email')}</span>
                </div>
              </BaseCol>
            </VCenterRow>

            <VCenterRow className="gap-2 lg:justify-end">
              {!isEditing ? (
                <Button
                  variant="secondary"
                  size="lg"
                  //type="button"
                  onClick={() => setIsEditing(true)}
                  className="text-sm font-medium"
                >
                  <Edit3 className="w-4 h-4 text-slate-500" />
                  Edit Profile
                </Button>
              ) : (
                <div className="flex items-center gap-2">
                  <Button
                    size="lg"
                    variant="secondary"
                    onClick={handleCancel}
                    className="text-sm font-medium"
                  >
                    Cancel
                  </Button>
                  <Button
                    size="lg"
                    variant="primary"
                    form="profile-form"
                    className="text-sm font-medium"
                  >
                    Save Changes
                  </Button>
                </div>
              )}
            </VCenterRow>
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">
          <BaseCol className="gap-6 lg:col-span-2">
            <Card className="p-6">
              <VCenterRow className="border-b border-border pb-4 justify-between">
                <BaseCol>
                  <h3 className="text-base font-semibold">
                    Personal Information
                  </h3>
                  <p className="text-xs text-foreground/50 mt-0.5">
                    Your public display details and primary contact methods.
                  </p>
                </BaseCol>

                <IconButton
                  size="md"
                  rounded="full"
                  onClick={() => {
                    forceSessionRefresh()
                  }}
                  title="Reload account information"
                >
                  <ReloadIcon />
                </IconButton>
              </VCenterRow>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-y-4 gap-x-6">
                <DetailField
                  form={form}
                  isEditing={isEditing}
                  icon={<User className="w-4 h-4 text-foreground/50" />}
                  label="Name"
                  name="name"
                />

                {/* <DetailField
                  form={form}
                  isEditing={isEditing}
                  icon={
                    <span className="text-foreground/50 text-sm font-medium">
                      @
                    </span>
                  }
                  label="Username"
                  name="username"
                /> */}

                <DetailField
                  form={form}
                  isEditing={isEditing}
                  icon={
                    <span className="text-foreground/50 text-sm font-medium">
                      @
                    </span>
                  }
                  label="Email"
                  name="email"
                />

                <DetailField
                  form={form}
                  isEditing={isEditing}
                  icon={<Boxes className="w-4 h-4 text-foreground/50" />}
                  label="Groups"
                  formatField={(v) =>
                    textJoin(
                      ((v as { groups: { name: string }[] })?.groups ?? [])
                        .map((group) => group.name)
                        .sort()
                    )
                  }

                  name="access"
                />

                <DetailField
                  form={form}
                  isEditing={isEditing}
                  icon={<Boxes className="w-4 h-4 text-foreground/50" />}
                  label="Roles"
                  formatField={(v) =>
                    textJoin(
                      ((v as { roles: { name: string }[] })?.roles ?? []).map(
                        (role) => role.name
                      )
                    )
                  } //flattenRoles(v as IRBACGroup[]))}
                  name="access"
                />

                <DetailField
                  form={form}
                  isEditing={isEditing}
                  icon={<Boxes className="w-4 h-4 text-foreground/50" />}
                  label="Permissions"
                  formatField={(v) =>
                    textJoin(
                      (
                        (v as { permissions: { name: string }[] })
                          ?.permissions ?? []
                      ).map((perm) => perm.name)
                    )
                  } //flattenRoles(v as IRBACGroup[]))}
                  name="access"
                />

                {/* <DetailField
                  form={form}
                  isEditing={isEditing}
                  icon={<MapPin className="w-4 h-4 text-foreground/50" />}
                  label="Location"

                  formatField={(v) => {
                    const loc = v as IClientInfo[]

                    if (!loc || loc.length === 0) {
                      return 'Unknown Location'
                    }

                    const latestLogin = loc[0]

                    return `${latestLogin?.city}, ${latestLogin?.region}, ${getCountryName(latestLogin?.country)}`
                  }}
                  name="logins"
                /> */}

                {/* <DetailField
                  form={form}
                  isEditing={isEditing}
                  icon={<Globe className="w-4 h-4 text-foreground/50" />}
                  label="Timezone"

                  formatField={(v) => {
                    const loc = v as IClientInfo[]

                    if (!loc || loc.length === 0) {
                      return 'Unknown Location'
                    }

                    const latestLogin = loc[0]

                    const tz = latestLogin?.timezone ?? 'UTC'
                    return `${getCurrentTimeZoneShortName(tz)} (${getCurrentShortOffset(tz)})`
                  }}
                  name="logins"
                /> */}

                <DetailField
                  form={form}
                  isEditing={isEditing}
                  icon={<Key className="w-4 h-4 text-foreground/50" />}
                  formatField={(v) => (v ? 'Locked' : 'Unlocked')}
                  label="Account Status"
                  name="isLocked"
                />
              </div>
            </Card>

            <Card className="p-6">
              <VCenterRow className="border-b border-border pb-4 justify-between">
                <BaseCol>
                  <h3 className="text-base font-semibold">Recent Logins</h3>
                  <p className="text-xs text-foreground/50 mt-0.5">
                    Your recent login activity and locations.
                  </p>
                </BaseCol>
              </VCenterRow>
              <ul>
                {(logins ?? []).map((login, index) => {
                  const agentInfo = parseUserAgent(login.agent)
                  return (
                    <li
                      key={index}
                      className="flex items-center gap-3 p-2 rounded-lg justify-between hover:bg-faint trans-color"
                    >
                      <VCenterRow className="gap-2">
                        <CenterRow className="w-10 h-10 rounded-lg bg-muted aspect-square shrink-0">
                          {agentInfo.device === 'Desktop' ? (
                            <Monitor size={16} />
                          ) : (
                            <Smartphone size={16} />
                          )}
                        </CenterRow>
                        <BaseCol className="gap-1">
                          <VCenterRow className="gap-2">
                            <span className="text-sm font-medium mt-0.5 block">
                              {agentInfo.summary}
                            </span>
                            {index == 0 && (
                              <span className="text-xs inline-flex items-center bg-emerald-100 text-emerald-500 rounded-full px-2 py-0.5 gap-x-1">
                                <span className="w-1 h-1 bg-emerald-500 rounded-full shrink-0 aspect-square" />
                                Current Session
                              </span>
                            )}
                          </VCenterRow>
                          <VCenterRow className="gap-2 text-xs">
                            <span className="text-foreground/50">
                              {login.city}, {login.region},{' '}
                              {getCountryName(login.country)}
                            </span>
                            <span className="w-1 h-1 bg-foreground/50 rounded-full shrink-0 aspect-square" />
                            <span className="text-foreground/50">
                              {login.ip}
                            </span>
                          </VCenterRow>
                        </BaseCol>
                      </VCenterRow>

                      <div>
                        <span className=" text-xs text-foreground/50">
                          {format(
                            new Date(login.created),
                            'MMM dd, yyyy HH:mm'
                          )}
                        </span>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </Card>
          </BaseCol>

          <BaseCol className="gap-4">
            <Card className="p-6">
              <h3 className="text-base font-semibold">Account Metadata</h3>

              <div>
                <Label>User ID</Label>
                <CodeBlock text={form.getValues('id')} title="Copy User ID" />
              </div>

              {IS_DEV_MODE && (
                <BaseCol>
                  <Label htmlFor="accessToken">Access Token</Label>

                  <CodeBlock text={accessToken} title="Copy Access Token" />
                </BaseCol>
              )}

              {IS_DEV_MODE && (
                <BaseCol>
                  <Label htmlFor="csrfToken">CSRF Token</Label>

                  <CodeBlock text={csrf} title="Copy CSRF Token" />
                </BaseCol>
              )}

              <div className="flex items-start gap-3">
                <Calendar className="w-4 h-4 text-foreground/50 mt-0.5" />
                <div>
                  <span className="block text-xs font-medium uppercase tracking-wider text-foreground/50">
                    Member Since
                  </span>
                  <span className="text-sm font-medium mt-0.5 block">
                    {format(
                      form.getValues('createdAt')
                        ? new Date(form.getValues('createdAt'))
                        : new Date(),
                      'MMM dd, yyyy'
                    )}
                  </span>
                </div>
              </div>
            </Card>

            <BaseCol className="p-4 bg-muted/70 rounded-xl">
              <VCenterRow className=" justify-between">
                <BaseCol>
                  <h3 className="text-base font-semibold">Session</h3>
                </BaseCol>
              </VCenterRow>
              <BaseCol className="text-sm">
                <VCenterRow className="justify-between">
                  <span className="text-foreground/50">Created</span>
                  <span className="text-sm ">
                    {format(
                      session ? new Date(session.created) : new Date(),
                      'MMM dd, yyyy HH:mm a'
                    )}
                  </span>
                </VCenterRow>
                <VCenterRow className="justify-between">
                  <span className="text-foreground/50">Expires</span>
                  <span className="text-sm ">
                    {format(
                      session ? new Date(session.expires) : new Date(),
                      'MMM dd, yyyy HH:mm a'
                    )}
                  </span>
                </VCenterRow>
              </BaseCol>
            </BaseCol>
          </BaseCol>
        </div>

        {/* <ScrollAccordion
          value={tabs}

          onValueChange={(v) => setTabs(v as string[])}
          className="w-9/10 xl:w-2/3"
          variant="settings"
        >
          <SettingsAccordionItem title={TEXT_MY_ACCOUNT} showBorder={false}>
            <Form {...form}>
              <form
                className="flex flex-col gap-y-4 text-xs"
                //onSubmit={form.handleSubmit(onSubmit)}
              >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-2 items-center">
                  <Label className="font-medium" htmlFor="name">
                    Name
                  </Label>
                  <div className="col-span-1 md:col-span-3">
                    <FormField
                      control={form.control}
                      name="name"
                      rules={{
                        pattern: {
                          value: NAME_PATTERN,
                          message: 'This does not seem like a valid name',
                        },
                      }}
                      render={({ field }) => (
                        <FormItem>
                          <Input
                            id="name"
                            placeholder="Name..."
                            readOnly={session?.user.isLocked}
                            //variant="underline"
                            {...field}
                          />

                          <FormInputError error={form.formState.errors.name} />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Label className="font-medium" htmlFor="username">
                    Username
                  </Label>
                  <div className="col-span-1 md:col-span-3">
                    <FormField
                      control={form.control}
                      name="username"
                      rules={{
                        required: {
                          value: true,
                          message: 'A username is required',
                        },
                        pattern: {
                          value: USERNAME_PATTERN,
                          message: 'This does not seem like a valid username',
                        },
                      }}
                      render={({ field }) => (
                        <FormItem className="grow">
                          <Input
                            id="username"
                            placeholder="Username..."
                            autoComplete="username"
                            readOnly
                            //variant="underline"
                            {...field}
                          />
                          <FormInputError
                            error={form.formState.errors.username}
                          />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Label className="font-medium" htmlFor="email">
                    Email
                  </Label>
                  <div className="col-span-1 md:col-span-3">
                    <FormField
                      control={form.control}
                      name="email"
                      rules={{
                        required: {
                          value: true,
                          message: 'An email address is required',
                        },
                        pattern: {
                          value: EMAIL_PATTERN,
                          message: TEXT_EMAIL_ERROR,
                        },
                      }}
                      render={({ field }) => (
                        <FormItem className="grow">
                          <Input
                            id="email"
                            placeholder="Email..."
                            autoComplete="email"
                            readOnly
                            //variant="underline"
                            {...field}
                          />
                          <FormInputError error={form.formState.errors.email} />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Label className="font-medium" htmlFor="pictureUrl">
                    Picture
                  </Label>

                  <div className="col-span-1 md:col-span-3">
                    <FormField
                      control={form.control}
                      name="pictureUrl"
                      render={({ field }) => (
                        <FormItem className="grow">
                          <Input
                            id="pictureUrl"
                            placeholder="Picture URL..."
                            readOnly
                            //variant="underline"
                            {...field}
                          />
                          <FormInputError error={form.formState.errors.email} />
                        </FormItem>
                      )}
                    />
                  </div>

                  <Label className="font-medium" htmlFor="groups">
                    Groups
                  </Label>
                  <FormField
                    control={form.control}
                    name="groups"
                    render={({ field }) => (
                      <FormItem className="col-span-1 md:col-span-3">
                        <Textarea
                          id="groups"
                          value={textJoin(
                            field.value.map((group) => group.name).sort()
                          )}
                          placeholder="Groups..."
                          readOnly
                          //variant="underline"
                          className="h-16"
                          //{...field}
                        />
                      </FormItem>
                    )}
                  />

                  <Label className="font-medium" htmlFor="roles">
                    Roles
                  </Label>
                  <FormField
                    control={form.control}
                    name="groups"
                    render={({ field }) => (
                      <FormItem className="col-span-1 md:col-span-3">
                        <Textarea
                          id="roles"
                          value={textJoin(flattenRoles(field.value))}
                          placeholder="Roles..."
                          readOnly
                          //variant="underline"
                          className="h-16"
                          //{...field}
                        />
                      </FormItem>
                    )}
                  />

                  {IS_DEV_MODE && (
                    <>
                      <Label className="font-medium" htmlFor="apiKeys">
                        Access Token
                      </Label>

                      <FormItem className="col-span-1 md:col-span-3">
                        <Textarea
                          id="accessToken"
                          value={accessToken}
                          readOnly
                          //variant="underline"
                          className="h-16"
                          //{...field}
                        />
                      </FormItem>
                    </>
                  )}

                  <Label className="font-medium" htmlFor="apiKeys">
                    API Keys
                  </Label>
                  <FormField
                    control={form.control}
                    name="apiKeys"
                    render={({ field }) => (
                      <FormItem className="col-span-1 md:col-span-3">
                        <Textarea
                          id="apiKeys"
                          value={field.value.join(', ')}
                          readOnly
                          //variant="underline"
                          className="h-16"
                          //{...field}
                        />
                      </FormItem>
                    )}
                  />

                  <Label className="font-medium" htmlFor="accountStatus">
                    Account Status
                  </Label>

                  <FormField
                    control={form.control}
                    name="isLocked"
                    render={({ field }) => (
                      <FormItem className="col-span-1 md:col-span-3">
                        <Input
                          id="accountStatus"
                          //variant="underline"
                          value={field.value ? 'Locked' : 'Unlocked'}
                          placeholder="Account Status"
                          readOnly
                        />
                      </FormItem>
                    )}
                  />

                  <Label className="font-medium" htmlFor="id">
                    Account ID
                  </Label>

                  <FormField
                    control={form.control}
                    name="id"
                    render={({ field }) => (
                      <FormItem className="col-span-1 md:col-span-3">
                        <Input
                          id="id"
                          //variant="underline"
                          value={field.value}
                          placeholder="Account ID"
                          readOnly
                        />
                      </FormItem>
                    )}
                  />
                </div>

                <button ref={btnRef} type="submit" className="hidden" />
              </form>
            </Form>

            <VCenterRow className="gap-x-2 justify-between">
              <IconButton
                size="md"
                rounded="full"
                onClick={() => {
                  refreshSession()
                }}
                title="Reload account information"
              >
                <ReloadIcon />
              </IconButton>
              <Button
                variant="theme"
                size="md"
                //rounded="full"
                className="w-18 text-sm"
                ripple={true}
                //className="w-full"
                onClick={() => btnRef.current?.click()}
              >
                {TEXT_SAVE}
              </Button>
            </VCenterRow>
          </SettingsAccordionItem>

          <SettingsAccordionItem title="Password">
            <PasswordCard />
          </SettingsAccordionItem>

          <SettingsAccordionItem title="Session">
            {authProviders.length > 0 && (
              <>
                <p className="text-sm">
                  {TEXT_SIGNED_IN} using{' '}
                  <strong>
                    {SIGNIN_METHOD_MAP[
                      authProviders[0]!.name as keyof typeof SIGNIN_METHOD_MAP
                    ] ?? 'Default'}
                  </strong>{' '}
                  at{' '}
                  <strong>
                    {format(
                      new Date(authProviders[0]!.updatedAt) ?? now,
                      'MMM, dd yyyy HH:mm:ss'
                    )}
                  </strong>
                </p>
                <p className="text-sm">
                  Session expires{' '}
                  <strong>
                    {format(session?.expiresAt ?? now, 'MMM, dd yyyy')}{' '}
                    {format(session?.expiresAt ?? now, 'HH:mm:ss')} (
                    {formatInTimeZone(
                      session?.expiresAt ?? now,
                      'UTC',
                      'HH:mm:ss'
                    )}{' '}
                    UTC)
                  </strong>
                </p>
              </>
            )}

            {IS_DEV_MODE && (
              <VCenterRow className="gap-x-2 justify-between text-sm">
                <span>
                  CSRF Token: <strong>{csrf}</strong>
                </span>

                <IconButton
                  rounded="full"
                  onClick={async () => {
                    setCsrf(await fetchCSRFTokenFromServer())
                  }}
                  title="Generate a new CSRF token"
                >
                  <ReloadIcon />
                </IconButton>
              </VCenterRow>
            )}
          </SettingsAccordionItem>
        </ScrollAccordion> */}
      </BaseCol>
    </CenterLayout>
  )
}

function DetailField({
  icon,
  label,

  isEditing,
  form,

  type = 'text',
  formatField,
  name,
}: {
  icon: ReactNode
  label: string

  isEditing: boolean
  form: UseFormReturn<UserFormValue>
  formatField?: (value: UserFormValue[keyof UserFormValue]) => string

  type?: string
  name: keyof UserFormValue
}) {
  return (
    <BaseCol className="gap-y-1 text-xs">
      <Label htmlFor={name}>
        {icon}
        {label}
      </Label>
      <FormField
        control={form.control}
        name={name}
        render={({ field }) => {
          const value = formatField?.(field.value) ?? field.value.toString()
          return (
            <FormItem>
              {isEditing ? (
                <Input
                  id={name}
                  //variant="underline"
                  value={value}
                  placeholder="Account ID"
                  readOnly
                />
              ) : (
                <p className="text-sm font-medium">{value}</p>
              )}
            </FormItem>
          )
        }}
      />
    </BaseCol>

    // <div>
    //   <label className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-foreground/50 mb-1.5">
    //     {icon}
    //     {label}
    //   </label>
    //   {isEditing ? (
    //     <input
    //       type={type}
    //       value={inputValue}
    //       onChange={(e) => onChange(e.target.value)}
    //       className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-slate-900 focus:outline-none transition-colors"
    //     />
    //   ) : (
    //     <p className="text-sm font-medium text-slate-900">{value}</p>
    //   )}
    // </div>
  )
}

export function Label({ children, ...props }: ComponentProps<'label'>) {
  return (
    <label
      className="flex items-center h-5 gap-1 text-xs font-medium uppercase tracking-wider text-foreground/50"
      {...props}
    >
      {children}
    </label>
  )
}

export function MyAccountQueryPage() {
  return (
    <ClientLayout>
      <MyAccountPage />
    </ClientLayout>
  )
}
