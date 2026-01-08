import {ActionIcon, Button, Switch} from '@mantine/core'
import {IconChevronsDownLeft} from '@tabler/icons-react'
import {LogicalPosition, LogicalSize} from '@tauri-apps/api/dpi'
import {currentMonitor, getCurrentWindow} from '@tauri-apps/api/window'
import axios from 'axios'
import {DateTime} from 'luxon'
import {ChangeEvent, ReactNode, useState} from 'react'
import {SimBriefData} from './Header.tsx'
import {usePersistedState} from './StateStore.tsx'

export function Settings() {
  const [simBriefFetching, setSimBriefFetching] = useState(false)
  const [simBriefFetched, setSimBriefFetched] = useState(false)
  const [callsign, setCallsign] = usePersistedState('simbrief.callsign', '')
  const [, setDepTime] = usePersistedState('simbrief.departureTime', '')
  const [, setCostIndex] = usePersistedState('simbrief.costIndex', '')
  const [, setCruiseAltitude] = usePersistedState('simbrief.cruiseAltitude', '')

  const [, setDepRunway] = usePersistedState('notepad.procedures.departure.runway', '')
  const [, setDepProcedure] = usePersistedState('notepad.procedures.departure.procedure', '')
  const [, setArrRunway] = usePersistedState('notepad.procedures.arrival.runway', '')
  const [, setArrProcedure] = usePersistedState('notepad.procedures.arrival.procedure', '')
  const [alwaysOnTop, setAlwaysOnTop] = usePersistedState('alwaysOnTop', false)

  async function toggleAlwaysOnTop(e: ChangeEvent<HTMLInputElement>) {
    setAlwaysOnTop(e.target.checked)
    await getCurrentWindow().setAlwaysOnTop(e.target.checked)
  }

  async function downloadSimBriefData() {
    setSimBriefFetching(true)
    setSimBriefFetched(false)
    try {
      const {data} = await axios.get<SimBriefData>(`https://www.simbrief.com/api/xml.fetcher.php?username=Raiden2370&json=1`)
      setCallsign(data.atc.callsign)
      const outTime = DateTime.fromSeconds(Number(data.times.sched_out)).toISO()
      setDepTime(outTime)
      setCostIndex(data.general.costindex)
      setCruiseAltitude(data.general.initial_altitude)
      setDepRunway(data.origin.plan_rwy)
      let depProc = typeof data.general.sid_ident === 'string' ? data.general.sid_ident : ''
      if (depProc && typeof data.general.sid_trans === 'string') {
        depProc = `${depProc}.${data.general.sid_trans}`
      }
      setDepProcedure(depProc)
      setArrRunway(data.destination.plan_rwy)
      let arrProc = typeof data.general.star_ident === 'string' ? data.general.star_ident : ''
      if (arrProc && typeof data.general.star_trans === 'string') {
        arrProc = `${depProc}.${data.general.star_trans}`
      }
      setArrProcedure(arrProc)
      setSimBriefFetched(true)
    } finally {
      setSimBriefFetching(false)
    }
  }

  return (
    <div style={{marginTop: '8px'}}>
      <Setting label="SimBrief">
        <div style={{display: 'flex', gap: '4px', alignItems: 'baseline'}}>
          {simBriefFetched && <span style={{color: 'forestgreen'}}>{callsign}</span>}
          <Button variant="default" size="compact-sm" onClick={downloadSimBriefData} loading={simBriefFetching}>
            Fetch
          </Button>
        </div>
      </Setting>

      <Setting label="Always on top">
        <Switch checked={alwaysOnTop} onChange={toggleAlwaysOnTop}/>
      </Setting>

      <Setting label="Move to bottom left">
        <ActionIcon variant="transparent" color="gray" aria-label="reset" onClick={() => moveToBottomLeft(alwaysOnTop)}>
          <IconChevronsDownLeft/>
        </ActionIcon>
      </Setting>
    </div>
  )
}

function Setting({label, children}: {label: string; children: ReactNode | ReactNode[]}) {
  return (
    <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '6px 0'}}>
      <span>{label}</span>
      {children}
    </div>
  )
}

async function moveToBottomLeft(ignoreTaskbar = false) {
  const [newWidth, newHeight] = [300, 614]
  const monitor = await currentMonitor()
  if (!monitor) {
    return
  }
  const logicalMonitorSize = monitor.size.toLogical(monitor.scaleFactor)

  const window = getCurrentWindow()
  await window.setSize(new LogicalSize(newWidth, newHeight))
  const offset = logicalMonitorSize.height - newHeight - 32 - (ignoreTaskbar ? 0 : 48)
  await window.setPosition(new LogicalPosition(-7, offset))
}
