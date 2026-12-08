import { PropsPanel } from '@/components/props-panel'
import type { IClusterFrame } from '@/lib/math/hcluster'
import { ScrollAccordion } from '@/themed/baseui/accordion'

import { useState } from 'react'

import {
  DEFAULT_HEATMAP_PROPS,
  type IHeatMapSettings,
} from '@/components/pages/apps/heatmap/heatmap-settings'
import { TEXT_OK, TEXT_RESET } from '@/consts'
import { LinkButton } from '@/themed/link-button'

import { useDialogs } from '@/components/dialogs/dialogs'
import { produce } from 'immer'

import { CollapseIcon } from '@/components/icons/collapse-icon'
import { IconButton } from '@/components/shadcn/ui/themed/icon-button'
import { SideBarHeader } from '@/components/sidebar/resizable-sidebar'
import { useHistory } from '../../matcalc/history/history-provider/history-provider'
import APP_INFO from '../../matcalc/manifest.json'
import { useHeatmapContext } from '../heatmap-provider'
import { CellSettingsPanel } from './cell-settings'
import { ColGroupsSettingsPanel } from './col-group-settings'
import { ColLabelsSettingsPanel } from './col-labels-settings'
import { ColormapSettingsPanel } from './colormap-settings'
import { DotLegendSettingsPanel } from './dot-legend-settings'
import { GapSettingsPanel } from './gap-settings'
import { LegendSettingsPanel } from './legend-settings'
import { PlotSettingsPanel } from './plot-settings'
import { RowLabelsSettingsPanel } from './row-labels-settings'
import { TreeSettingsPanel } from './tree-settings'

const TABS = [
  'plot',
  'cells',
  'gaps',
  'legend',
  'dot-legend',
  'colormap',
  'tree',
  'row-labels',
  'column-labels',
  'column-groups',
]

export function HeatmapPropsPanel() {
  const { updatePlot } = useHistory()
  const [openTabs, setOpenTabs] = useState<string[]>(['plot'])
  const { open: openDialog } = useDialogs()
  const [collapsed, setCollapsed] = useState(false)
  const { plot } = useHeatmapContext()

  if (!plot) {
    return null //<span>No plot available.</span>
  }

  const cf = plot?.dataframes['main'] as IClusterFrame

  const displayProps: IHeatMapSettings = plot.props

  function reset() {
    const props: IHeatMapSettings = {
      ...DEFAULT_HEATMAP_PROPS,
      mode: displayProps.mode,
      dot: displayProps.dot,
    }

    updatePlot(
      produce(plot, (draft) => {
        draft.props = props
      })
    )
  }

  return (
    <PropsPanel className="gap-y-2 text-xs">
      <SideBarHeader className="gap-x-2">
        <IconButton
          size="icon-xs"

          onClick={() => {
            setOpenTabs(collapsed ? TABS : [])
            setCollapsed(!collapsed)
          }}
          title={collapsed ? 'Expand' : 'Collapse'}
        >
          <CollapseIcon collapsed={collapsed} size={14} />
        </IconButton>
        <LinkButton
          onClick={() => {
            openDialog({
              variant: 'warning',
              payload: {
                title: APP_INFO.name,
                content: 'Are you sure you want to reset all heatmap settings?',
                callback: (response) => {
                  if (response === TEXT_OK) {
                    reset()
                  }
                },
              },
            })
          }}
          title="Reset Properties to Defaults"
          className="text-xs"
        >
          {TEXT_RESET}
        </LinkButton>
      </SideBarHeader>

      <ScrollAccordion
        value={openTabs}
        onValueChange={(v) => setOpenTabs(v as string[])}
      >
        <PlotSettingsPanel />
        <CellSettingsPanel />
        <GapSettingsPanel />
        <LegendSettingsPanel />
        {plot.props.mode === 'dot' && <DotLegendSettingsPanel />}
        <ColormapSettingsPanel />
        {(cf?.rowTree || cf?.colTree) && <TreeSettingsPanel />}
        <RowLabelsSettingsPanel />

        <ColLabelsSettingsPanel />
        <ColGroupsSettingsPanel />
        {/* {cf?.colTree && <ColTreeSettingsPanel />} */}
      </ScrollAccordion>
    </PropsPanel>
  )
}
