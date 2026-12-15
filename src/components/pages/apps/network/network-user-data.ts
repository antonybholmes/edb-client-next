import { config } from '@/config'
import { reconcile } from '@/lib/deep-merge'
import { useMemo } from 'react'

import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

const SETTINGS_KEY = `${config.appId}:app:network:user-data:v8`

interface IUserDataGroups {
  colors: Record<string, string>
}

interface IUserDataLabels {
  ids: string[]
  mode: 'partial' | 'exact'
}

export interface IUserDataSettings {
  groups: IUserDataGroups
  labels: IUserDataLabels
}

const DEFAULT_SETTINGS: IUserDataSettings = {
  groups: {
    colors: {},
  },
  labels: { ids: [], mode: 'partial' },
}

export interface IUserDataStore extends IUserDataSettings {
  updateSettings: (settings: IUserDataSettings) => void
  updateGroups: (settings: IUserDataGroups) => void
  updateLabels: (settings: IUserDataLabels) => void
}

export const useUserDataStore = create<IUserDataStore>()(
  persist(
    (set) => ({
      ...DEFAULT_SETTINGS,
      updateSettings: (settings: IUserDataSettings) => {
        set({
          ...settings,
        })
      },

      updateGroups: (settings: IUserDataGroups) => {
        set({
          groups: settings,
        })
      },
      updateLabels: (settings: IUserDataLabels) => {
        set({
          labels: settings,
        })
      },
    }),
    {
      name: SETTINGS_KEY, // name in localStorage
      storage: createJSONStorage(() => localStorage),
      merge: (persisted, current) =>
        // conform saved settings to the current shape: saved values win where
        // key and type still match, defaults fill missing or invalid values
        reconcile(current, persisted),
    }
  )
)

export function useUserData(): {
  settings: IUserDataStore
  updateSettings: (settings: IUserDataSettings) => void
  userLabelSet: Set<string>
} {
  const settings = useUserDataStore((state) => state)

  const updateSettings = useUserDataStore((state) => state.updateSettings)

  const userLabelSet = useMemo(
    () =>
      new Set(
        settings.labels.ids
          .filter((x) => x.length > 0)
          .map((x) => x.toLowerCase())
      ),
    [settings.labels.ids]
  )

  return {
    settings,
    updateSettings,
    userLabelSet,
  }
}
