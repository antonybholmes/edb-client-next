import { TEXT_CANCEL, TEXT_OK } from '@/consts'
import type { ISaveAsFileType, ISaveAsResponse } from '@/dialogs/save-as-dialog'
import { SaveImageDialog } from '@/dialogs/save-image-dialog'
import { newUuid } from '@/lib/id'
import { downloadSvgAutoFormat } from '@/lib/image-utils'
import type { ComponentType, ReactNode } from 'react'
import { create } from 'zustand'
import { ColorPickerDialog } from '../plot/color-picker-dialog'
import { IColorChangeProps } from '../plot/color-picker-popover'
import { renderTab } from '../tabs/tab-provider'
import { BasicAlertDialog } from './basic-alert-dialog'
import { OKCancelDialog, type ModalType } from './ok-cancel-dialog'
import { SaveTableDialog } from './save-table-dialog'
import { SaveTxtDialog } from './save-txt-dialog'
import { SettingsDialog } from './settings/settings-dialog'

export const MAX_DIALOGS = 10

export interface IBasicDialog {
  id: string
  time: number
}

type DialogTypeMap = {
  // open: {
  //   message?: string
  //   fileTypes?: string[]
  //   callback?: (message: string, files: FileList | []) => void
  // }
  'save-image': {
    title?: string
    name: string
    svg: SVGSVGElement | null
  }
  save: {
    title?: string
    name?: string
    fileTypes?: ISaveAsFileType[]
    callback?: (data: ISaveAsResponse) => void
  }
  'save-table': {
    title?: string
    name?: string
    fileTypes?: ISaveAsFileType[]
    callback?: (data: ISaveAsResponse) => void
  }
  color: {
    title?: string
    cp: IColorChangeProps
    callback?: (data: IColorChangeProps) => void
  }
  alert: {
    title?: string
    content?: ReactNode
    component?: ComponentType<{}>
    type?: ModalType
    callback?: (response: string) => void
  }
  success: {
    title?: string
    content?: ReactNode
    type?: ModalType
    callback?: (response: string) => void
  }

  'ok-cancel': {
    title?: string
    content?: ReactNode
    type?: ModalType
    buttons?: string[]
    showClose?: boolean
    callback?: (response: string) => void
  }

  error: {
    title?: string
    content?: ReactNode
    callback?: (response: string) => void
  }
  warning: {
    title?: string
    content?: ReactNode
    callback?: (response: string) => void
  }
  settings: { callback?: (response: string) => void }
}

type DialogType = keyof DialogTypeMap

interface IDialog<T extends DialogType> {
  id: string
  time: number
  variant: T
  payload: DialogTypeMap[T]
}

type BuiltInDialog = {
  [T in DialogType]: IDialog<T>
}[DialogType]

type InputDialog = {
  [T in DialogType]: Omit<IDialog<T>, 'id' | 'time'>
}[DialogType]

export interface ICustomDialogProps<T> {
  payload: T
  close: () => void
}

export interface ICustomDialog {
  id: string
  time: number
  render: (close: () => void) => ReactNode
}

type Dialog = BuiltInDialog | ICustomDialog

export type ApplyToDialog = (id: string) => void

export interface IDialogCloser {
  id: string
  close: () => void
}

interface IDialogStore {
  stack: Dialog[]
  open: (d: InputDialog) => IDialogCloser
  openCustom: <T>(
    Component: ComponentType<ICustomDialogProps<T>>,
    payload: T
  ) => IDialogCloser
  bringToFront: (id: string) => void
  close: ApplyToDialog
  clear: () => void
}

export const useDialogStore = create<IDialogStore>((set) => {
  function openCustom<T>(
    Component: ComponentType<ICustomDialogProps<T>>,
    payload: T
  ) {
    const id = newUuid()

    const dialog: ICustomDialog = {
      id,
      time: Date.now(),
      render: (close) => <Component payload={payload} close={close} />,
    }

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
  }

  return {
    stack: [], //{ type: 'none', id: makeUuid(), time: Date.now() },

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

    openCustom,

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
        stack: id
          ? state.stack.filter((d) => d.id !== id)
          : state.stack.slice(0, -1),
      })),
    clear: () => set({ stack: [] }),
  }
})

export function useDialogs() {
  const open = useDialogStore((s) => s.open)
  const close = useDialogStore((s) => s.close)
  const openCustom = useDialogStore((s) => s.openCustom)

  //const { open, close } = useDialogStore(
  //  useShallow(s => ({ open: s.open, close: s.close }))
  // )

  return { open, close, openCustom }
}

function dialogRenderer(dialog: BuiltInDialog, close: ApplyToDialog) {
  switch (dialog.variant) {
    // case 'open': {
    //   const { fileTypes, callback } = dialog.payload

    //   openFilesDialog({
    //     fileTypes,
    //     onFileChange: (message, files) => {
    //       callback?.(message, files)

    //       close(dialog.id)
    //     },
    //   })
    //   return null
    // }
    case 'save': {
      const { title, name, fileTypes, callback } = dialog.payload
      return (
        <SaveTxtDialog
          title={title}
          name={name}
          fileTypes={fileTypes}
          onResponse={(response, data) => {
            if (response !== TEXT_CANCEL) {
              callback?.(data!)
            }
            close(dialog.id)
          }}
        />
      )
    }
    case 'save-table': {
      const { title, name, fileTypes, callback } = dialog.payload
      return (
        <SaveTableDialog
          title={title}
          name={name}
          fileTypes={fileTypes}
          onResponse={(response, data) => {
            if (response !== TEXT_CANCEL) {
              callback?.(data!)
            }
            close(dialog.id)
          }}
        />
      )
    }
    case 'save-image': {
      const { title, name, svg } = dialog.payload
      return (
        <SaveImageDialog
          title={title}
          name={name}
          onResponse={(response, data) => {
            console.log('here', svg)
            if (response !== TEXT_CANCEL && svg) {
              downloadSvgAutoFormat(svg, (data as ISaveAsResponse).name)
            }
            close(dialog.id)
          }}
        />
      )
    }
    case 'color': {
      const {
        title,
        cp,

        callback,
      } = dialog.payload

      return (
        <ColorPickerDialog
          title={title}
          cp={cp}

          onResponse={(response, data) => {
            if (response !== TEXT_CANCEL) {
              callback?.(data!)
            }
            close(dialog.id)
          }}
        />
      )
    }
    case 'alert': {
      const {
        title,
        content,
        component,
        type = 'warning',
        callback,
      } = dialog.payload

      return (
        <BasicAlertDialog
          title={title}
          modalType={type}
          onResponse={(r) => {
            close(dialog.id)
            callback?.(r)
          }}
        >
          {content && content}
          {renderTab(component)}
        </BasicAlertDialog>
      )
    }
    case 'success': {
      const {
        title,
        content,

        type = 'success',
        callback,
      } = dialog.payload

      return (
        <BasicAlertDialog
          title={title}
          modalType={type}
          onResponse={(r) => {
            close(dialog.id)
            callback?.(r)
          }}
        >
          {content && content}
        </BasicAlertDialog>
      )
    }
    case 'ok-cancel': {
      const { title, content, type, buttons, showClose, callback } =
        dialog.payload
      return (
        <OKCancelDialog
          title={title}
          buttons={buttons}
          showClose={showClose}
          modalType={type}
          onResponse={(response) => {
            close(dialog.id)
            callback?.(response)
          }}
        >
          {content}
        </OKCancelDialog>
      )
    }

    case 'warning': {
      const { title, content, callback } = dialog.payload
      return (
        <OKCancelDialog
          title={title}
          buttons={[TEXT_OK]}
          modalType="warning"
          onResponse={(response) => {
            close(dialog.id)
            callback?.(response)
          }}
        >
          {content}
        </OKCancelDialog>
      )
    }
    case 'error': {
      const { title, content, callback } = dialog.payload
      return (
        <OKCancelDialog
          title={title}
          buttons={[TEXT_OK]}
          modalType="error"
          onResponse={(response) => {
            close(dialog.id)
            callback?.(response)
          }}
        >
          {content}
        </OKCancelDialog>
      )
    }
    case 'settings': {
      const { callback } = dialog.payload
      return (
        <SettingsDialog
          onResponse={(response) => {
            close(dialog.id)
            callback?.(response)
          }}
        />
      )
    }
    default:
      return null
  }
}

interface IProps {
  // Optional filter to only render certain dialog types.
  // If empty, renders all dialogs. This is useful if you want to have
  // multiple DialogsRoot with different styles or in
  // different parts of the app, otherwise each dialogroot will render all dialogs
  // causing duplicate dialogs to appear.
  filter?: (keyof DialogTypeMap)[]
}

export function DialogsRoot({ filter = [] }: IProps) {
  const stack = useDialogStore((s) => s.stack)
  const close = useDialogStore((s) => s.close)
  const dialog = stack.at(-1) as Dialog | undefined // top dialog is still a discriminated union for rendering

  if (!dialog) {
    return null
  }

  if ('render' in dialog) {
    return dialog.render(() => close(dialog.id))
  }

  if (filter.length > 0 && !filter.includes(dialog.variant)) {
    return null
  }

  //const Renderer = dialogRenderers[dialog.type]!
  //return Renderer ? Renderer(dialog, close) : null
  return dialogRenderer(dialog, close)
}
