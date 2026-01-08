import {ActionIcon, Code, Popover, Text} from '@mantine/core'
import {IconInfoCircle} from '@tabler/icons-react'
import {DateTime} from 'luxon'
import {useMemo} from 'react'
import {usePersistedState} from './StateStore.tsx'

export function Header() {
  const [callsign] = usePersistedState('simbrief.callsign', '')
  const [depTime] = usePersistedState('simbrief.departureTime', '')
  const [costIndex] = usePersistedState('simbrief.costIndex', '')
  const [cruiseAltitude] = usePersistedState('simbrief.cruiseAltitude', '')

  const depTimeFormatted = useMemo(() => DateTime.fromISO(depTime).toUTC().toFormat('HH:mm, dd MMM'), [depTime])
  const cruiseFlightLevel = useMemo(() => Math.round(Number(cruiseAltitude) / 100), [cruiseAltitude])

  return (
    <div>
      <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '2px'}}>
        {callsign || <i>Callsign</i>}
        <Popover position="bottom" withArrow shadow="sm" offset={0}>
          <Popover.Target>
            <ActionIcon variant="transparent" color="gray" aria-label="info" size="sm">
              <IconInfoCircle/>
            </ActionIcon>
          </Popover.Target>
          <Popover.Dropdown style={{ padding: 8}}>
            <Text size="sm">Out time (UTC): <Code>{depTimeFormatted}</Code></Text>
            <Text size="sm">Cost index: <Code>{costIndex}</Code></Text>
            <Text size="sm">Cruise FL: <Code>FL{cruiseFlightLevel}</Code></Text>
          </Popover.Dropdown>
        </Popover>
      </div>
    </div>
  )
}

export interface SimBriefData {
  general: {
    sid_ident: string | {};
    sid_trans: string | {};
    star_ident: string | {};
    star_trans: string | {};
    icao_airline: string;
    flight_number: string;
    costindex: string;
    initial_altitude: string;
  }
  atc: {
    callsign: string;
  }
  destination: {
    plan_rwy: string;
  };
  origin: {
    plan_rwy: string;
  };
  times: {
    sched_out: string;
  }
}
