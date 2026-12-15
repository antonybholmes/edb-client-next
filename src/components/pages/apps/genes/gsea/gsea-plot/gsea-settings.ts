import { config } from '@/config'

import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'

const SETTINGS_KEY = `${config.appId}:gsea-settings-v58`

import {
  DEFAULT_BOLD_TEXT_PROPS,
  DEFAULT_COLOR_PROPS,
  DEFAULT_FILL_PROPS,
  DEFAULT_MARGIN_SMALL,
  DEFAULT_STROKE_PROPS,
  DEFAULT_TEXT_PROPS,
  type IMarginProps,
  type IPaintProps,
  type IStrokeProps,
  type ITextProps,
} from '@/components/plot/svg-props'
import {
  COLOR_BLUE,
  COLOR_GRAY,
  COLOR_MEDIUM_SEA_GREEN,
  COLOR_RED,
} from '@/lib/color/color'
import { reconcile } from '@/lib/deep-merge'

interface IFilters {
  q: {
    on: boolean
    value: number
  }
  nes: {
    on: boolean
    value: number
  }
}

export interface IGseaDisplayProps {
  title: ITextProps & {
    offset: number
  }

  phenotypes: {
    mode: 'normal' | 'inverted'
  }
  es: {
    labels: ITextProps
    phenotypes: ITextProps
    show: boolean
    line: IStrokeProps
    leadingEdge: {
      show: boolean
      fill: IPaintProps
      line: IStrokeProps
    }
    axes: {
      x: {
        showTicks: boolean
        length: number
      }
      y: {
        length: number
      }
    }
    step: number
  }
  genes: {
    show: boolean
    color: {
      on: boolean
      mode: 'rank' | 'score'

      gradient: {
        mode: 'user' | 'cmap'
        //cmap: ICMAP
        weight: number
        opacity: number
      }
    }
    labels: ITextProps & { color: { on: boolean } }
    stroke: IStrokeProps
    pos: IPaintProps
    neg: IPaintProps
    //gradient: { opacity: number; on: boolean }
    height: number
    //line: IStrokeProps
  }

  //title: ITextProps & { offset: number }
  page: {
    //scale: number
    columns: number
  }
  plot: {
    margin: IMarginProps

    gap: {
      x: number
      y: number
    }
  }
  graph: {
    margin: IMarginProps
  }

  ranking: {
    zeroCross: IStrokeProps
    show: boolean
    axes: {
      y: {
        length: number
      }
    }
    fill: IPaintProps
  }
  genesets: {
    filters: IFilters
  }
  view: {
    tab: 'graph' | 'bubble'
  }
}

export const DEFAULT_GSEA_DISPLAY_PROPS: IGseaDisplayProps = {
  title: {
    ...DEFAULT_BOLD_TEXT_PROPS,
    offset: 10,
  },
  page: {
    columns: 3,
    //scale: 1,
  },
  phenotypes: {
    mode: 'normal',
  },

  // title: {
  //   offset: 10,
  //   ...DEFAULT_BOLD_TEXT_PROPS,
  //   font: {
  //     ...DEFAULT_BOLD_FONT_PROPS,

  //     textAnchor: 'middle',
  //   },
  // },
  plot: {
    margin: { ...DEFAULT_MARGIN_SMALL, left: 80 },

    gap: {
      y: 15,
      x: 20,
    },
  },
  graph: {
    margin: {
      ...DEFAULT_MARGIN_SMALL,
      top: 20,
      bottom: 20,
      left: 20,
      right: 20,
    },
  },
  es: {
    axes: {
      y: {
        length: 100,
      },
      x: {
        length: 220,
        showTicks: false,
      },
    },
    line: { ...DEFAULT_STROKE_PROPS, value: COLOR_MEDIUM_SEA_GREEN, width: 2 },
    leadingEdge: {
      fill: { ...DEFAULT_FILL_PROPS, value: COLOR_MEDIUM_SEA_GREEN },
      line: {
        ...DEFAULT_STROKE_PROPS,
        value: COLOR_MEDIUM_SEA_GREEN,
        width: 2,
        show: false,
      },
      show: true,
    },
    show: true,
    labels: { ...DEFAULT_TEXT_PROPS },
    phenotypes: { ...DEFAULT_TEXT_PROPS },
    step: 10,
  },
  genes: {
    height: 15,
    labels: { ...DEFAULT_BOLD_TEXT_PROPS, color: { on: true } },
    color: {
      on: true,
      mode: 'rank',

      gradient: {
        mode: 'user',
        //cmap: { name: 'bwr', reversed: false },
        weight: 1,
        opacity: 1,
      },
    },
    stroke: { ...DEFAULT_STROKE_PROPS, width: 1 },
    pos: { ...DEFAULT_COLOR_PROPS, value: COLOR_RED },
    neg: { ...DEFAULT_COLOR_PROPS, value: COLOR_BLUE },

    show: true,
    //gradient: { opacity: 0.2, on: true },

    //line: { ...DEFAULT_STROKE_PROPS, width: 2 },
  },
  ranking: {
    show: true,
    axes: {
      y: {
        length: 100,
      },
    },
    fill: { ...DEFAULT_COLOR_PROPS, value: COLOR_GRAY, opacity: 0.3 },
    zeroCross: { ...DEFAULT_STROKE_PROPS, width: 1, dasharray: '8' },
  },
  genesets: {
    filters: {
      q: {
        on: false,
        value: 0.25,
      },
      nes: {
        on: false,
        value: 1,
      },
    },
  },
  view: {
    tab: 'graph',
  },
}

export interface IGseaSettingsStore extends IGseaDisplayProps {
  hasHydrated: boolean

  //setFilters: (filters: Partial<IFilters>) => void
  setHasHydrated: (hasHydrated: boolean) => void
  updateSettings: (settings: Partial<IGseaDisplayProps>) => void
}

export const useGseaSettingsStore = create<IGseaSettingsStore>()(
  persist(
    (set) => ({
      ...DEFAULT_GSEA_DISPLAY_PROPS,
      hasHydrated: false,

      // setFilters: (filters: Partial<IFilters>) => {
      //   set((state) => {
      //     Object.assign(state.genesets.filters, filters)
      //   })
      // },

      setHasHydrated: (hasHydrated: boolean) => {
        set({ hasHydrated })
      },

      updateSettings: (settings: Partial<IGseaDisplayProps>) => {
        set(settings)
      },
    }),
    {
      name: SETTINGS_KEY, // name in localStorage
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true)
      },
      merge: (persisted, current) =>
        // conform saved settings to the current shape: saved values win where
        // key and type still match, defaults fill missing or invalid values
        reconcile(current, persisted),
    }
  )
)

export function useGseaSettings(): {
  settings: IGseaDisplayProps
  updateSettings: (settings: Partial<IGseaDisplayProps>) => void
  reset: () => void
  hasHydrated: boolean
} {
  const settings = useGseaSettingsStore((state) => state)
  const updateSettings = useGseaSettingsStore((state) => state.updateSettings)
  const hasHydrated = useGseaSettingsStore((state) => state.hasHydrated)

  function reset() {
    console.log('resetting useGseaSettings to default')
    updateSettings({ ...DEFAULT_GSEA_DISPLAY_PROPS })
  }

  return { settings, updateSettings, reset, hasHydrated }
}
