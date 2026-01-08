import {Textarea} from '@mantine/core'
import {usePersistedState} from '../StateStore.tsx'
import {InlineInput} from './InlineInput.tsx'
import {Section} from './Section.tsx'

export function Atis() {
  const [letter, setLetter] = usePersistedState('notepad.atis.letter', '')
  const [wind, setWind] = usePersistedState('notepad.atis.wind', '')
  const [temp, setTemp] = usePersistedState('notepad.atis.temp', '')
  const [altimeter, setAltimeter] = usePersistedState('notepad.atis.altimeter', '')
  const [transLevel, setTransLevel] = usePersistedState('notepad.atis.transLevel', '')
  const [otherInfo, setOtherInfo] = usePersistedState('notepad.atis.otherInfo', '')

  function clearValues() {
    setLetter('')
    setWind('')
    setTemp('')
    setAltimeter('')
    setTransLevel('')
    setOtherInfo('')
  }

  return (
    <Section id="atis" label={`ATIS ${letter && `(${letter})`}`} onClear={clearValues} collapsable>
      <form autoComplete="off">
        <InlineInput label="Letter" value={letter} onChange={val => setLetter(val.slice(0, 1).toUpperCase())}/>
        <InlineInput label="Wind" value={wind} onChange={val => setWind(val.replace(/[^\d/]/g, ''))}/>
        <InlineInput label="Temp" value={temp} onChange={val => setTemp(val.replace(/[^\d-/]/g, ''))}/>
        <InlineInput label="Altimeter" value={altimeter} onChange={val => setAltimeter(val.replace(/[^\d.]/g, ''))}/>
        <InlineInput label="Trans level" value={transLevel} onChange={val => setTransLevel(val.replace(/\D/g, ''))}/>
        <Textarea
          placeholder="Other notes"
          value={otherInfo}
          onChange={e => setOtherInfo(e.target.value)}
          style={{minWidth: '100%', resize: 'vertical', marginTop: '4px'}}
        />
      </form>
    </Section>
  )
}
