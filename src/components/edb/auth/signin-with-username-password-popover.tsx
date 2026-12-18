import { EMAIL_PATTERN, TEXT_EMAIL_REQUIRED } from '@/layouts/signin-layout'

import { useRef, type BaseSyntheticEvent } from 'react'

import { FormInputError } from '@/components/input-error'
import {
  Form,
  FormField,
  FormItem,
} from '@/components/shadcn/ui/themed/baseui/form'
import { Button } from '@/themed/baseui/button'

import { Label } from '@/components/shadcn/ui/themed/baseui/label'
import { Input } from '@/themed/baseui/input'

import { useEdbAuth } from '@/components/edb/auth/edb-auth'

import { useForm } from 'react-hook-form'

import {
  PASSWORD_PATTERN,
  TEXT_PASSWORD_REQUIRED,
} from '@/components/pages/account/password-email-dialog'
import { TEXT_SIGN_IN } from '@/consts'

interface IForm {
  email: string
  password: string
}

export function SignInWithEmailPasswordPopover() {
  const { signInWithEmailAndPassword } = useEdbAuth()

  const btnRef = useRef<HTMLButtonElement>(null)

  const form = useForm<IForm>({
    defaultValues: {
      email: '',
      password: '',
    },
  })

  function onSubmit(data: IForm, e: BaseSyntheticEvent | undefined) {
    e?.preventDefault()

    signInWithEmailAndPassword(data.email, data.password)
  }

  // async function reloadAccount() {
  //   const account = await loadAccountFromCookie(true)

  //   setAccount(account)
  // }

  return (
    <>
      <Label className="font-semibold">{TEXT_SIGN_IN}</Label>
      <Form {...form}>
        <form
          className="flex flex-col gap-y-2 text-xs"
          onSubmit={form.handleSubmit(onSubmit)}
        >
          <FormField
            control={form.control}
            name="email"
            rules={{
              required: {
                value: true,
                message: TEXT_EMAIL_REQUIRED,
              },
              minLength: {
                value: 1,
                message: TEXT_EMAIL_REQUIRED,
              },
              pattern: {
                value: EMAIL_PATTERN,
                message: 'This does not seem like a valid email address',
              },
            }}
            render={({ field }) => (
              <FormItem className="col-span-1">
                <Input
                  id="email"
                  className="grow"
                  placeholder="Email..."
                  {...field}
                />

                <FormInputError error={form.formState.errors.email} />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="password"
            rules={{
              required: {
                value: true,
                message: TEXT_PASSWORD_REQUIRED,
              },
              minLength: {
                value: 1,
                message: TEXT_PASSWORD_REQUIRED,
              },
              pattern: {
                value: PASSWORD_PATTERN,
                message: 'This does not seem like a valid password',
              },
            }}
            render={({ field }) => (
              <FormItem className="col-span-1">
                <Input
                  id="password"
                  className="grow"
                  placeholder="Password..."
                  {...field}
                />

                <FormInputError error={form.formState.errors.password} />
              </FormItem>
            )}
          />

          <button ref={btnRef} type="submit" className="hidden" />

          <Button
            variant="theme"
            size="lg"
            //className="w-full"
            onClick={() => btnRef.current?.click()}
          >
            {TEXT_SIGN_IN}
          </Button>
        </form>
      </Form>
    </>
  )
}
