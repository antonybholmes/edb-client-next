import {
  MAX_DIALOGS,
  type ApplyToDialog,
  type IDialogCloser,
} from '@/components/dialogs/dialogs'
import { newUuid } from '@/lib/id'
import { create } from 'zustand'

import { INewUser, type IEdbUser } from '@/components/edb/edb'
import { IRBACGroup } from '@/components/edb/rbac'
import { TEXT_OK } from '@/consts'
import { EditUserDialog } from './edit-user-dialog'

type DialogTypeMap = {
  'edit-user': {
    title?: string
    user: IEdbUser
    groups: IRBACGroup[]
    callback?: (user: INewUser) => void
  }
}

type DialogType = keyof DialogTypeMap

// creates a record of dialog types to their payloads,
// e.g. { 'edit-plot': { geneset: IGeneSet }, ... } and by
// using [DialogType] we can get a union of all dialog objects,
// e.g. { type: 'edit-plot', payload: { geneset: IGeneSet } }
// | { type: 'add-genes', payload: { datasetId: string } } | ...

type InputDialog = {
  [T in DialogType]: Omit<IDialog<T>, 'id' | 'time'>
}[DialogType]

type Dialog = {
  [T in DialogType]: IDialog<T>
}[DialogType]

interface IDialog<T extends DialogType> {
  id: string
  time: number
  type: T
  payload: DialogTypeMap[T]
}

interface ISingleCellDialogStore {
  stack: Dialog[]
  open: (d: InputDialog) => IDialogCloser
  bringToFront: ApplyToDialog
  close: ApplyToDialog
  clear: () => void
}

export const useUsersDialogStore = create<ISingleCellDialogStore>((set) => ({
  stack: [],

  open: (d) => {
    const id = newUuid()
    const dialog = { ...d, id, time: Date.now() }

    set((state) => ({
      stack: [...state.stack.slice(-MAX_DIALOGS + 1), dialog],
    }))

    return {
      id,
      close: () =>
        set((state) => ({
          stack: state.stack.filter((d) => d.id !== id),
        })),
    }
  },
  bringToFront: (id: string) =>
    set((state) => {
      const dialog = state.stack.find((d) => d.id === id)

      if (!dialog) {
        return state
      }

      return {
        stack: [
          ...state.stack.filter((d) => d.id !== id),
          { ...dialog, time: Date.now() },
        ],
      }
    }),
  close: (id: string) =>
    set((state) => ({
      // if id is provided, remove that dialog. If not, remove the top dialog.
      stack: state.stack.filter((d) => d.id !== id),
    })),
  clear: () => set({ stack: [] }),
}))

export function useUserDialogs() {
  const open = useUsersDialogStore((s) => s.open)
  const close = useUsersDialogStore((s) => s.close)

  return { open, close }
}

interface IDialogRenderer<T extends DialogType> {
  dialog: IDialog<T>
  close: ApplyToDialog
}

function EditUserDialogRenderer({
  dialog,
  close,
}: IDialogRenderer<'edit-user'>) {
  const { title, user, groups, callback } = dialog.payload

  return (
    <EditUserDialog
      title={title}
      user={user}
      groups={groups}
      onResponse={(response: string, user: INewUser | undefined) => {
        if (response === TEXT_OK && user) {
          callback?.(user)
        }

        close(dialog.id)
      }}
    />
  )
}

function DialogRenderer({
  dialog,
  close,
}: {
  dialog: Dialog
  close: ApplyToDialog
}) {
  switch (dialog.type) {
    case 'edit-user':
      return <EditUserDialogRenderer dialog={dialog} close={close} />

    default:
      return null
  }
}

export function UsersDialogsRoot() {
  const stack = useUsersDialogStore((s) => s.stack)
  const close = useUsersDialogStore((s) => s.close)
  const dialog = stack.at(-1) as Dialog | undefined // top dialog is still a discriminated union for rendering

  if (!dialog) {
    return null
  }

  return <DialogRenderer dialog={dialog} close={close} />
}
