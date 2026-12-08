import { PropsPanel } from '@/components/props-panel'
import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  ScrollAccordion,
} from '@/themed/baseui/accordion'

import { useDialogs } from '@/components/dialogs/dialogs'
import { NumericalPropRow } from '@/components/dialogs/numerical-prop-row'
import { PropRow } from '@/components/dialogs/prop-row'
import { FillButton } from '@/components/plot/fill-dropdown-menu'
import { FontPopover } from '@/components/plot/font/font-popover'
import { NumSlider } from '@/components/shadcn/ui/themed/baseui/num-slider'
import { PercentSlider } from '@/components/shadcn/ui/themed/baseui/percent-slider'
import {
  SelectItem,
  SelectList,
} from '@/components/shadcn/ui/themed/baseui/select'
import { LinkButton } from '@/components/shadcn/ui/themed/link-button'
import { SideBarHeader } from '@/components/sidebar/resizable-sidebar'
import { TEXT_OK, TEXT_RESET } from '@/consts'
import { produce } from 'immer'
import APP_INFO from '../manifest.json'
import { useSankeySettings } from '../sankey-settings-store'

export function PlotPropsPanel() {
  const { open: openDialog } = useDialogs()

  const { settings, updateSettings, resetSettings } = useSankeySettings()

  return (
    <PropsPanel>
      <SideBarHeader className="justify-end">
        <LinkButton
          onClick={() => {
            openDialog({
              variant: 'warning',
              payload: {
                title: APP_INFO.name,
                content: 'Are you sure you want to reset all Sankey settings?',
                callback: (response) => {
                  if (response === TEXT_OK) {
                    resetSettings()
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
      <ScrollAccordion value={['nodes', 'links']}>
        <AccordionItem value="nodes">
          <AccordionTrigger
            rightChildren={
              <FontPopover
                fonts={[
                  {
                    textProps: settings.nodes.labels.font,
                    showRotation: true,
                    update: (f) =>
                      updateSettings(
                        produce(settings, (draft) => {
                          draft.nodes.labels.font = f
                        })
                      ),
                    ext: (
                      <PropRow title="Position">
                        <SelectList
                          items={[
                            { value: 'left', label: 'Left' },
                            { value: 'right', label: 'Right' },
                            { value: 'center', label: 'Center' },
                            { value: 'top', label: 'Top' },
                            { value: 'bottom', label: 'Bottom' },
                          ]}
                          value={settings.nodes.labels.position}
                          onValueChange={(value) => {
                            const position = value as
                              'left' | 'right' | 'center' | 'top' | 'bottom'
                            updateSettings(
                              produce(settings, (draft) => {
                                draft.nodes.labels.position = position
                              })
                            )
                          }}
                          w="sm"
                        >
                          <SelectItem value="left">Left</SelectItem>
                          <SelectItem value="right">Right</SelectItem>
                          <SelectItem value="center">Center</SelectItem>
                          <SelectItem value="top">Top</SelectItem>
                          <SelectItem value="bottom">Bottom</SelectItem>
                        </SelectList>
                      </PropRow>
                    ),
                  },
                ]}
              />
            }
          >
            Nodes
          </AccordionTrigger>
          <AccordionContent>
            <PropRow title="Shape">
              <SelectList
                items={[
                  { value: 'rect', label: 'Rectangle' },
                  { value: 'circle', label: 'Circle' },
                ]}
                value={settings.nodes.shape}
                onValueChange={(value) => {
                  const shape = value as 'rect' | 'circle'
                  updateSettings(
                    produce(settings, (draft) => {
                      draft.nodes.shape = shape
                    })
                  )
                }}
                w="sm"
              >
                <SelectItem value="rect">Rectangle</SelectItem>
                <SelectItem value="circle">Circle</SelectItem>
              </SelectList>
            </PropRow>

            <PropRow title="Width">
              <NumSlider
                value={settings.nodes.width}
                min={1}
                max={100}

                onNumChanged={(v) => {
                  updateSettings(
                    produce(settings, (draft) => {
                      draft.nodes.width = v
                    })
                  )
                }}
                step={1}
              />
            </PropRow>

            <PropRow title="Rounding">
              <NumSlider
                value={settings.nodes.rounding}
                min={0}
                max={100}
                dp={1}
                onNumChanged={(v) => {
                  updateSettings(
                    produce(settings, (draft) => {
                      draft.nodes.rounding = v
                    })
                  )
                }}
                step={1}
              />
            </PropRow>
            <PropRow
              title="Oversize"
              tooltip="Allow nodes to be larger than their links"
            >
              <NumSlider
                value={settings.nodes.oversize}
                min={0}
                max={100}
                dp={1}
                onNumChanged={(v) => {
                  updateSettings(
                    produce(settings, (draft) => {
                      draft.nodes.oversize = v
                    })
                  )
                }}
                step={1}
              />
            </PropRow>
            <NumericalPropRow
              title="Gap"
              limit={[0, 1000]}
              value={settings.nodes.gap}
              onNumChange={(value) => {
                updateSettings(
                  produce(settings, (draft) => {
                    draft.nodes.gap = value
                  })
                )
              }}
            />

            <PropRow title="Opacity">
              <PercentSlider
                value={settings.nodes.opacity}
                min={0}
                max={1}
                onNumChanged={(v) => {
                  updateSettings(
                    produce(settings, (draft) => {
                      draft.nodes.opacity = v
                    })
                  )
                }}
                step={0.05}
              />
            </PropRow>
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="links">
          <AccordionTrigger>Links</AccordionTrigger>
          <AccordionContent innerCls="gap-y-1">
            <PropRow title="Color Mode" contentCls="gap-x-2">
              <FillButton
                colors={[
                  {
                    color: settings.links.fill.value,
                    opacity: settings.links.fill.opacity,
                    allowNoColor: false,
                    onColorChange: ({ color, opacity }) => {
                      updateSettings(
                        produce(settings, (draft) => {
                          draft.links.fill.value = color
                          draft.links.fill.opacity = opacity ?? 1
                        })
                      )
                    },
                  },
                ]}

                title="Links Fill"
              />
              <SelectList
                items={[
                  { value: 'gradient', label: 'Gradient' },
                  { value: 'static', label: 'Static' },
                  { value: 'source', label: 'Source' },
                  { value: 'target', label: 'Target' },
                ]}
                value={settings.links.colorMode}
                onValueChange={(value) => {
                  const color = value as
                    'gradient' | 'static' | 'source' | 'target'
                  updateSettings(
                    produce(settings, (draft) => {
                      draft.links.colorMode = color
                    })
                  )
                }}

                w="xs"
              >
                <SelectItem value="gradient">Gradient</SelectItem>
                <SelectItem value="static">Static</SelectItem>
                <SelectItem value="source">Source</SelectItem>
                <SelectItem value="target">Target</SelectItem>
              </SelectList>
            </PropRow>
            <PropRow title="Opacity">
              <PercentSlider
                value={settings.links.fill.opacity}
                min={0}
                max={1}
                onNumChanged={(v) => {
                  updateSettings(
                    produce(settings, (draft) => {
                      draft.links.fill.opacity = v
                    })
                  )
                }}
                step={0.05}
              />
            </PropRow>
            <PropRow title="Gradient Offset">
              <PercentSlider
                value={settings.links.gradientOffset}
                min={0}
                max={1}
                onNumChanged={(v) => {
                  updateSettings(
                    produce(settings, (draft) => {
                      draft.links.gradientOffset = v
                    })
                  )
                }}
                step={0.05}
              />
            </PropRow>
          </AccordionContent>
        </AccordionItem>
      </ScrollAccordion>
    </PropsPanel>
  )
}
