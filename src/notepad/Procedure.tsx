import {usePersistedState} from '../StateStore.tsx'
import {InlineInput} from './InlineInput.tsx'

export function Procedure({type}: { type: 'departure' | 'arrival' }) {
  const [runway, setRunway] = usePersistedState(`notepad.procedures.${type}.runway`, '')
  const [procedure, setProcedure] = usePersistedState(`notepad.procedures.${type}.procedure`, '')
  const [taxi, setTaxi] = usePersistedState(`notepad.procedures.${type}.taxi`, '')
  const [approach, setApproach] = usePersistedState(`notepad.procedures.arrival.approach`, '')
  const [gate, setGate] = usePersistedState(`notepad.procedures.${type}.gate`, '')
  const [turnoff, setTurnoff] = usePersistedState(`notepad.procedures.${type}.turnoff`, '')

  if (type === 'departure') {
    return (
      <form autoComplete="off">
        <InlineInput label="Runway" value={runway} onChange={setRunway}/>
        <InlineInput label="Procedure" value={procedure} onChange={setProcedure}/>
        <InlineInput label="Taxi" value={taxi} onChange={setTaxi}/>
      </form>
    )
  } else {
    return (
      <form autoComplete="off">
        <InlineInput label="Procedure" value={procedure} onChange={setProcedure}/>
        <InlineInput label="Runway" value={runway} onChange={setRunway}/>
        <InlineInput label="Approach" value={approach} onChange={setApproach}/>
        <InlineInput label="Turnoff" value={turnoff} onChange={setTurnoff}/>
        <InlineInput label="Gate" value={gate} onChange={setGate}/>
        <InlineInput label="Taxi" value={taxi} onChange={setTaxi}/>
      </form>
    )
  }
}