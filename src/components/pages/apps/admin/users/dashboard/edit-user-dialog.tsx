import type { IEdbUser, INewUser } from '@/components/edb/edb'
import { InputError } from '@/components/input-error'
import { TEXT_OK } from '@/consts'
import { OKCancelDialog, type IModalProps } from '@/dialogs/ok-cancel-dialog'

import {
  NAME_PATTERN,
  PUBLIC_ID_REGEX,
  TEXT_EMAIL_ERROR,
} from '@/layouts/signin-layout'
import { Input } from '@/themed/baseui/input'
import { GroupToggle, ToggleGroup } from '@/themed/baseui/toggle-group'
import { useActionState, useRef, useState } from 'react'
import z from 'zod'

import { IRBACGroup } from '@/components/edb/rbac'
import { BaseCol } from '@/components/layout/base-col'
import {
  PASSWORD_PATTERN,
  TEXT_PASSWORD_PATTERN_DESCRIPTION,
} from '@/components/pages/account/password-email-dialog'

const UserFormSchema = z.object({
  id: z.string().regex(PUBLIC_ID_REGEX, {
    message: 'This does not seem like a valid id',
  }),
  name: z
    .union([
      z.literal(''),
      z.string().regex(NAME_PATTERN, {
        message: 'This does not seem like a valid name',
      }),
    ])
    .optional(),

  email: z.email({ message: TEXT_EMAIL_ERROR }),
  password: z
    .union([
      z.literal(''),
      z.string().regex(PASSWORD_PATTERN, {
        message: TEXT_PASSWORD_PATTERN_DESCRIPTION,
      }),
    ])
    .optional(),

  access: z
    .object({
      groups: z
        .array(
          z.object({
            id: z.string(),
            name: z.string(),
          })
        )
        .optional(),
      roles: z
        .array(
          z.object({
            id: z.string(),
            name: z.string(),
          })
        )
        .optional(),
      permissions: z
        .array(
          z.object({
            id: z.string(),
            name: z.string(),
          })
        )
        .optional(),
    })
    .optional(),

  apiKeys: z.array(z.string()),
  authProviders: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      updatedAt: z.string(),
    })
  ),
  isLocked: z.boolean(),
  selectedGroups: z.array(z.string()),
  logins: z
    .array(
      z.object({
        id: z.string(),
        ip: z.string().optional(),
        agent: z.string().optional(),
        city: z.string().optional(),
        country: z.string().optional(),
        latitude: z.number().optional(),
        longitude: z.number().optional(),
        timezone: z.string().optional(),
        region: z.string().optional(),
      })
    )
    .optional(),
})

type FormState = {
  errors?: Record<string, string[]>
  values?: Record<string, string>
  success?: boolean
}

const EMPTY_AUTH_PROVIDERS: z.infer<typeof UserFormSchema>['authProviders'] = []

interface IEditUserDialogProps extends IModalProps<INewUser> {
  open?: boolean
  title?: string | undefined
  user: IEdbUser | undefined
  groups: IRBACGroup[]
}

export function EditUserDialog({
  open = true,
  title,
  user,
  groups,
  onResponse,
}: IEditUserDialogProps) {
  const btnRef = useRef<HTMLButtonElement>(null)
  const initialUser = { authProviders: EMPTY_AUTH_PROVIDERS, ...user }
  const [name, setName] = useState(user?.name ?? '')
  const [email, setEmail] = useState(user?.email ?? '')
  const [password, setPassword] = useState('')
  const [selectedGroups, setSelectedGroups] = useState(
    () => user?.access?.groups?.map((g) => g.id) ?? []
  )

  async function update(
    prevState: FormState,
    formData: FormData
  ): Promise<FormState> {
    // Convert FormData to a plain object
    const rawValues = Object.fromEntries(formData) as Record<string, string>

    const parsed = UserFormSchema.safeParse(rawValues)

    if (!parsed.success) {
      // Return BOTH the errors and the values so the user doesn't lose their typing
      return {
        errors: z.flattenError(parsed.error).fieldErrors,
        values: rawValues,
      }
    }

    // Send validated, strongly-typed data to your API
    onResponse?.(TEXT_OK, parsed.data)

    // Returning without `values` lets React naturally clear the form on success
    return { success: true }
  }

  const [state, formAction, isPending] = useActionState(update, {})

  return (
    <OKCancelDialog
      open={open}
      title={title || 'Edit User'}
      onResponse={(r) => {
        if (r === TEXT_OK) {
          btnRef.current?.click()
        } else {
          onResponse?.(r)
        }
      }}
    >
      <form
        className="grid grid-cols-4 items-center gap-4 text-sm"
        action={formAction}
      >
        <label htmlFor="name" className="block font-medium text-sm mb-1">
          First Name
        </label>
        <BaseCol className="col-span-3">
          <Input
            h="lg"
            id="name"
            name="name"
            placeholder="First name"
            value={name}
            onTextChange={setName}
            error={!!state.errors?.name}
            aria-invalid={!!state.errors?.name}
          />
          {state.errors?.name && (
            <InputError>{state.errors.name[0]}</InputError>
          )}
        </BaseCol>

        <label htmlFor="email" className="block font-medium text-sm mb-1">
          Email
        </label>
        <BaseCol className="col-span-3">
          <Input
            h="lg"
            id="email"
            name="email"
            placeholder="Email"
            value={email}
            onTextChange={setEmail}
            error={!!state.errors?.email}
            aria-invalid={!!state.errors?.email}
          />
          {state.errors?.email && (
            <InputError>{state.errors.email[0]}</InputError>
          )}
        </BaseCol>

        <label htmlFor="password" className="block font-medium text-sm mb-1">
          Password
        </label>
        <BaseCol className="col-span-3">
          <Input
            h="lg"
            id="password"
            name="password"
            type="password"
            placeholder="Password"
            value={password}
            onTextChange={setPassword}
            error={!!state.errors?.password}
            aria-invalid={!!state.errors?.password}
          />
          {state.errors?.password && (
            <InputError>{state.errors.password[0]}</InputError>
          )}
        </BaseCol>

        {user?.id && (
          <>
            <label htmlFor="id" className="block font-medium text-sm mb-1">
              User ID
            </label>
            <BaseCol className="col-span-3">
              <Input
                h="lg"
                id="id"
                className="w-full"
                value={user.id}
                readOnly
                disabled
              />
            </BaseCol>
          </>
        )}
        {state.errors?.id && (
          <InputError className="col-span-4">{state.errors.id[0]}</InputError>
        )}

        <span
          id="selected-groups-label"
          className="block font-medium text-sm mb-1"
        >
          Groups
        </span>
        <BaseCol className="col-span-3">
          <ToggleGroup
            multiple
            justify="start"
            value={selectedGroups}
            onValueChange={setSelectedGroups}
            className="gap-x-1"
            aria-labelledby="selected-groups-label"
          >
            {groups.map((group) => (
              <GroupToggle
                value={group.id}
                // key={group.id}
                className="text-xs px-2"
              >
                {group.name}
              </GroupToggle>
            ))}
          </ToggleGroup>
        </BaseCol>

        <span className="block font-medium text-sm mb-1">Auth Providers</span>
        <BaseCol className="col-span-3">
          <span>
            {initialUser.authProviders?.map((p) => p.name).join(', ')}
          </span>
        </BaseCol>

        {(state.errors?.access ||
          state.errors?.apiKeys ||
          state.errors?.authProviders ||
          state.errors?.isLocked ||
          state.errors?.selectedGroups ||
          state.errors?.logins) && (
          <InputError className="col-span-4">
            User data is invalid and could not be submitted.
          </InputError>
        )}
        <button ref={btnRef} type="submit" className="hidden" />
      </form>
    </OKCancelDialog>
  )
}
