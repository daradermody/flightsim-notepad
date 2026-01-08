import {ScrollArea, Select} from '@mantine/core'
import {effect, signal} from '@preact/signals-react'
import {Checklist, ChecklistRenderer} from './ChecklistRenderer.tsx'
import {a320Checklist} from './checklists/A320Checklist.tsx'
import {a380Checklist} from './checklists/A380Checklist.tsx'
import {atrChecklist} from './checklists/ATRChecklist.tsx'
import {bn2Checklist} from './checklists/BN2Checklist.tsx'
import {dhc6Checklist} from './checklists/DHC6Checklist.tsx'
import {a10Checklist} from './checklists/A10Checklist.tsx'

type Aircraft = keyof typeof checklistsByAircraft;

const checklistsByAircraft = {
  A320: a320Checklist,
  A380: a380Checklist,
  ATR: atrChecklist,
  BN2: bn2Checklist,
  DHC6: dhc6Checklist,
  'A-10': a10Checklist
} as const

const aircraftList: (keyof typeof checklistsByAircraft)[] = ['A320', 'A-10', 'ATR', 'BN2', 'DHC6', 'A380']

const aircraft = signal<Aircraft | null>('A320')
const checklist = signal<Checklist>()
effect(() => {
  checklist.value = aircraft.value ? checklistsByAircraft[aircraft.value] : undefined
})

export function ChecklistTab() {
  return (
    <ScrollArea h="calc(100vh - 175px)" scrollbarSize={4} style={{padding: '0 8px'}}>
      <Select
        value={aircraft.value}
        onChange={(value) => aircraft.value = value as Aircraft}
        placeholder="Select aircraft..."
        data={aircraftList}
        style={{margin: '8px 0'}}
      />
      {checklist.value && (
        <ChecklistRenderer checklist={checklist.value} onChange={newChecklist => checklist.value = newChecklist}/>
      )}
    </ScrollArea>
  )
}
