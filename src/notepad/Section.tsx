import {ActionIcon, Collapse, Title} from '@mantine/core'
import {IconChevronDown, IconChevronLeft, IconX} from '@tabler/icons-react'
import classNames from 'classnames'
import {ReactNode} from 'react'
import {usePersistedState} from '../StateStore.tsx'

interface SectionProps {
  id: string;
  label: string;
  onClear?: () => void;
  collapsable?: boolean;
  children: ReactNode;
}

export function Section({id, label, onClear, collapsable, children}: SectionProps) {
  const [collapsed, setCollapsed] = usePersistedState(`notepad.${id}.collapsed`, false)

  return (
    <div className={classNames('notepad-section', {collapsed})}>
      <div style={{display: 'flex', justifyContent: 'space-between'}}>
        <Title order={4}>{label}</Title>

        <div>
          {collapsable && (
            <ActionIcon variant="transparent" color="gray" aria-label="expand" onClick={() => setCollapsed(!collapsed)}>
              {collapsed ? <IconChevronLeft/> : <IconChevronDown/>}
            </ActionIcon>
          )}
          {onClear && (
            <ActionIcon variant="transparent" color="gray" aria-label="reset" onClick={onClear}>
              <IconX/>
            </ActionIcon>
          )}
        </div>
      </div>

      <Collapse in={!collapsable || !collapsed}>
        {children}
      </Collapse>
    </div>
  )
}