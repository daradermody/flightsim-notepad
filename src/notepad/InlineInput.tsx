import {TextInput} from '@mantine/core'

export function InlineInput({label, value, onChange}: { label: string; value: string, onChange(value: string): void }) {
  return (
    <div style={{display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '2px'}}>
      <span style={{textWrap: 'nowrap'}}>{label}</span>
      <TextInput
        size="xs"
        value={value}
        onChange={e => onChange(e.target.value.toUpperCase())}
        onKeyDown={(e) => {
          if(e.key === 'Enter') {
            const form = (e.target as HTMLInputElement).form
            if (form) {
              const index = Array.from(form.elements).indexOf(e.target as HTMLInputElement);
              const nextElement = form.elements[index + 1] as any
              nextElement?.focus?.()
            }
          }
        }}
        style={{width: '100%'}}
      />
    </div>
  )
}