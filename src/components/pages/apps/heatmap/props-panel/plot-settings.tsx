import { DoubleNumericalInput } from '@/components/double-numerical-input'
import type {
  HeatmapMode,
  IHeatMapSettings,
} from '@/components/pages/apps/heatmap/heatmap-settings'
import { FontPopover } from '@/components/plot/font/font-popover'
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/shadcn/ui/themed/baseui/accordion'
import { Input } from '@/components/shadcn/ui/themed/baseui/input'
import { CheckPropRow } from '@/dialogs/check-prop-row'
import { PropRow } from '@/dialogs/prop-row'
import { NumericalInput } from '@/themed/numerical-input'
import { produce } from 'immer'
import { useHeatmapSettings } from '../heatmap-settings'

import { VCenterRow } from '@/components/layout/v-center-row'
import { StrokeButton } from '@/components/plot/stroke-dropdown-menu'
import {
  GroupToggle,
  ToggleGroup,
} from '@/components/shadcn/ui/themed/baseui/toggle-group'
import { Circle, Square } from 'lucide-react'
import { useHistory } from '../../matcalc/history/history-provider/history-provider'
import { IHeatMapPlot } from '../../matcalc/history/history-provider/history-types'
import { useHeatmapContext } from '../heatmap-provider'
import { MarginPopover } from './margin-popover'

export interface PlotSettingsPanelProps {
  displayProps: IHeatMapSettings
  plot: IHeatMapPlot
  plotAddr: string
  updatePlot: (plot: any, options: { file: string }) => void
}

export function PlotSettingsPanel() {
  const { displayProps, plot } = useHeatmapContext()
  const { settings, updateSettings } = useHeatmapSettings()
  const { updatePlot } = useHistory()

  return (
    <AccordionItem value="plot">
      <AccordionTrigger>Plot</AccordionTrigger>
      <AccordionContent>
        <PropRow title="Title" contentCls="gap-x-2">
          <FontPopover
            fonts={[
              {
                title: 'Font',
                textProps: displayProps.title,
                update: (f) => {
                  updatePlot(
                    produce(plot, (draft) => {
                      draft.props.title.font = f.font
                      draft.props.title.show = f.show
                    })
                  )
                },
              },
            ]}
          />
          <Input
            id="title-text"
            h="toolbar"
            value={displayProps.title.text}
            disabled={!displayProps.title.show}
            placeholder="Title..."
            className="rounded-theme"
            onChange={(e) => {
              const val = e.target.value
              updatePlot(
                produce(plot, (draft) => {
                  draft.props.title.text = val
                })
              )
            }}
          />
        </PropRow>

        <PropRow title="Cell">
          <DoubleNumericalInput
            v1={settings.blockSize.w}
            v2={settings.blockSize.h}
            h="toolbar"
            //inputCls="rounded-theme"
            dp={0}
            onNumChanged1={(v) => {
              updateSettings(
                produce(settings, (draft) => {
                  draft.blockSize.w = v
                })
              )
            }}
            onNumChanged2={(v) => {
              updateSettings(
                produce(settings, (draft) => {
                  draft.blockSize.h = v
                })
              )
            }}
          />
        </PropRow>

        <PropRow title="Padding">
          <NumericalInput
            id="padding"
            h="toolbar"
            value={displayProps.padding}
            placeholder="Padding..."
            //className="rounded-theme"
            onNumChanged={(v) => {
              updatePlot(
                produce(plot, (draft) => {
                  draft.props.padding = v
                })
              )
            }}
          />
        </PropRow>

        <PropRow title="Margin">
          <MarginPopover />
        </PropRow>

        <PropRow title="Grid" contentCls="gap-x-2">
          <VCenterRow className="gap-x-1">
            <StrokeButton
              colors={[
                {
                  color: displayProps.grid.value,
                  opacity: displayProps.grid.opacity,
                  onColorChange: ({
                    color,
                    opacity,
                    width,
                    dasharray,
                    show,
                  }) => {
                    updatePlot(
                      produce(plot, (draft) => {
                        draft.props.grid.value = color
                        draft.props.grid.opacity = opacity ?? 1
                        draft.props.grid.show = show ?? draft.props.grid.show
                        draft.props.grid.width = width ?? draft.props.grid.width
                        draft.props.grid.dasharray =
                          dasharray ?? draft.props.grid.dasharray
                      })
                    )
                  },
                },
              ]}

              title="Grid Outline"
            />

            <StrokeButton
              colors={[
                {
                  color: displayProps.border.value,
                  opacity: displayProps.border.opacity,
                  onColorChange: ({
                    color,
                    opacity,
                    width,
                    dasharray,
                    show,
                  }) => {
                    updatePlot(
                      produce(plot, (draft) => {
                        draft.props.border.value = color
                        draft.props.border.opacity = opacity ?? 1
                        draft.props.border.show =
                          show ?? draft.props.border.show
                        draft.props.border.width =
                          width ?? draft.props.border.width
                        draft.props.border.dasharray =
                          dasharray ?? draft.props.border.dasharray
                      })
                    )
                  },
                },
              ]}

              title="Border Outline"
            />
          </VCenterRow>
        </PropRow>

        <PropRow title="Style">
          <ToggleGroup
            value={[displayProps.mode]}
            onValueChange={(v) => {
              updatePlot(
                produce(plot, (draft) => {
                  draft.props.mode = v[0] as HeatmapMode
                })
              )
            }}
            size="toolbar"
            className="gap-x-px"
            rounded="md"
            aspect="icon"
          >
            <GroupToggle value="heatmap" title="Heatmap">
              <Square size={16} />
            </GroupToggle>
            <GroupToggle value="dot" title="Dot">
              <Circle size={16} />
            </GroupToggle>
          </ToggleGroup>
        </PropRow>

        <CheckPropRow
          title="Actions List"
          checked={displayProps.actions.show}
          onCheckedChange={(v) =>
            updatePlot(
              produce(plot, (draft) => {
                draft.props.actions.show = v
              })
            )
          }
        />
      </AccordionContent>
    </AccordionItem>
  )
}
