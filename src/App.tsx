import './App.css'
import {AppShell, ScrollArea, Tabs} from '@mantine/core'
import {IconSettings} from '@tabler/icons-react'
import {ChecklistTab} from './checklist/ChecklistTab.tsx'
import {Header} from './Header.tsx'
import {NotepadTab} from './notepad/NotepadTab.tsx'
import {Scratchpad} from './Scratchpad.tsx'
import {Settings} from './Settings.tsx'

export default function App() {
  return (
    <AppShell header={{height: 26}}>
      <AppShell.Header>
        <Header/>
      </AppShell.Header>

      <AppShell.Main>
        <MainContent/>
      </AppShell.Main>

      <AppShell.Footer>
        <Scratchpad/>
      </AppShell.Footer>
    </AppShell>
  )
}

function MainContent() {
  return (
    <Tabs defaultValue="notepad">
      <Tabs.List grow>
        <Tabs.Tab value="notepad">Notepad</Tabs.Tab>
        <Tabs.Tab value="checklist">Checklist</Tabs.Tab>
        <Tabs.Tab value="settings" style={{flexGrow: 0, padding: 8}} leftSection={<IconSettings size={18}/>}></Tabs.Tab>
      </Tabs.List>
      <ScrollArea h="calc(100vh - 175px)" scrollbarSize={4} style={{padding: '0 8px'}}>
        <Tabs.Panel value="notepad"><NotepadTab/></Tabs.Panel>
        <Tabs.Panel value="checklist"><ChecklistTab/></Tabs.Panel>
        <Tabs.Panel value="settings"><Settings/></Tabs.Panel>
      </ScrollArea>
    </Tabs>
  )
}