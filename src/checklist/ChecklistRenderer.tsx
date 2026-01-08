import {Checkbox, Tooltip} from '@mantine/core'
import {ReactNode} from 'react'
import classNames from 'classnames'

export interface Checklist {
  aircraft: string;
  sections: ChecklistSection[];
}

interface ChecklistSection {
  name: string;
  checklistItems: ChecklistItem[]
}

interface ChecklistItem {
  name: string;
  expectedState?: string;
  checked?: boolean;
  separated?: boolean;
  hoverContent?: ReactNode;
}

export function ChecklistRenderer({checklist, onChange}: {
  checklist: Checklist,
  onChange(checklist: Checklist): void
}) {
  return (
    <div>
      {checklist.sections.map((section, sectionIndex) => (
        <div key={sectionIndex} className="checklist-section">
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <b>{section.name}</b>
            <Checkbox
              size="xs"
              checked={section.checklistItems.every(item => item.checked)}
              onChange={() => {
                const currentlyChecked = section.checklistItems.every(item => item.checked)
                const newChecklist = {...checklist}
                for (const item of newChecklist.sections[sectionIndex].checklistItems) {
                  item.checked = !currentlyChecked
                }
                onChange(newChecklist)
              }}
            />
          </div>
          <div>
            {section.checklistItems.map((checklistItem, checklistItemIndex) => (
              <div key={`${sectionIndex}:${checklistItemIndex}`}>
                {checklistItem.separated && <div className="checklist-separator"/>}
                <div
                  className={classNames('checklist-item', {checked: checklistItem.checked})}
                  onClick={() => {
                    const newChecklist = {...checklist}
                    newChecklist.sections[sectionIndex].checklistItems[checklistItemIndex].checked = !checklistItem.checked
                    onChange(newChecklist)
                  }}
                >
                  <Checkbox size="xs" checked={!!checklistItem.checked} onChange={() => void 0}/>
                  <Tooltip
                    label={<div>{checklistItem.hoverContent}</div>}
                    position="bottom"
                    withArrow
                    disabled={!checklistItem.hoverContent}
                  >
                    <span style={{flexGrow: 1}}>{checklistItem.name}</span>
                  </Tooltip>
                  <span>{checklistItem.expectedState}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}