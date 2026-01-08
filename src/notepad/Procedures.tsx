import {Tabs} from '@mantine/core'
import {usePersistedState} from '../StateStore.tsx'
import {Procedure} from './Procedure.tsx'
import {Section} from './Section.tsx'

export function Procedures() {
  const [, setDepRunway] = usePersistedState('notepad.procedures.departure.runway', '')
  const [, setDepProcedure] = usePersistedState('notepad.procedures.departure.procedure', '')
  const [, setDepTaxi] = usePersistedState('notepad.procedures.departure.taxi', '')
  const [, setDepGate] = usePersistedState('notepad.procedures.departure.gate', '')

  const [, setArrProcedure] = usePersistedState('notepad.procedures.arrival.procedure', '')
  const [, setArrRunway] = usePersistedState('notepad.procedures.arrival.runway', '')
  const [, setArrApproach] = usePersistedState('notepad.procedures.arrival.approach', '')
  const [, setArrTurnoff] = usePersistedState('notepad.procedures.arrival.turnoff', '')
  const [, setArrTaxi] = usePersistedState('notepad.procedures.arrival.taxi', '')
  const [, setArrGate] = usePersistedState('notepad.procedures.arrival.gate', '')

  function clear() {
    setDepRunway('')
    setDepProcedure('')
    setDepTaxi('')
    setDepGate('')
    setArrProcedure('')
    setArrRunway('')
    setArrApproach('')
    setArrTurnoff('')
    setArrTaxi('')
    setArrGate('')
  }

  return (
    <Section id="procedures" label="Procedures" onClear={clear}>
      <Tabs style={{ marginTop: '-8px'}}>
        <Tabs defaultValue="departure">
          <Tabs.List grow style={{ marginBottom: 8 }}>
            <Tabs.Tab value="departure">Departure</Tabs.Tab>
            <Tabs.Tab value="arrival">Arrival</Tabs.Tab>
          </Tabs.List>

          <Tabs.Panel value="departure">
            <Procedure key="departure" type="departure"/>
          </Tabs.Panel>
          <Tabs.Panel value="arrival">
            <Procedure key="arrival" type="arrival"/>
          </Tabs.Panel>
        </Tabs>
      </Tabs>
    </Section>
  )
}