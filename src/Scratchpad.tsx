import {ActionIcon, Textarea} from '@mantine/core'
import {IconWindowMaximize, IconWindowMinimize, IconX} from '@tabler/icons-react'
import {LogicalPosition, LogicalSize} from '@tauri-apps/api/dpi'
import {currentMonitor, getCurrentWindow} from '@tauri-apps/api/window'
import {useState} from 'react'
import {usePersistedState} from './StateStore.tsx'

const MIN_SIZE = {width: 222, height: 126}

export function Scratchpad() {
  const [text, setText] = usePersistedState('scratchpad', '')
  const [sizeWhenBig, setSizeWhenBig] = useState<LogicalSize | null>(null)
  const [positionWhenBig, setPositionWhenBig] = useState<LogicalPosition | null>(null)
  const [alwaysOnTop] = usePersistedState('alwaysOnTop', false)

  async function toggleMinimize() {
    if (sizeWhenBig) {
      await getCurrentWindow().setSize(sizeWhenBig)
      setSizeWhenBig(null)
      if (positionWhenBig) {
        await getCurrentWindow().setPosition(positionWhenBig)
        setPositionWhenBig(null)
      }
    } else {
      const monitor = await currentMonitor()
      if (!monitor) {
        return
      }

      const window = getCurrentWindow()
      const bigSize = (await window.innerSize()).toLogical(monitor.scaleFactor)
      setSizeWhenBig(bigSize)
      await window.setSize(new LogicalSize(MIN_SIZE.width, MIN_SIZE.height))

      setPositionWhenBig((await window.outerPosition()).toLogical(monitor.scaleFactor))
      const logicalMonitorSize = monitor.size.toLogical(monitor.scaleFactor)
      const offset = logicalMonitorSize.height - MIN_SIZE.height - 32 - (alwaysOnTop ? 0 : 48)
      await window.setPosition(new LogicalPosition(-7, offset))
    }
  }

  return (
    <div style={{position: 'relative', flexShrink: 0, height: '100%'}}>
      <Textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={4}
        placeholder="Scratchpad..."
        size="sm"
        classNames={{ input: 'thin-scrollbar' }}
      />
      <ActionIcon
        variant="transparent"
        color="gray"
        aria-label="reset"
        disabled={!text}
        style={{position: 'absolute', right: 10, top: 1}}
        onClick={() => setText('')}
      >
        <IconX/>
      </ActionIcon>
      <ActionIcon
        variant="transparent"
        color="gray"
        aria-label="minimize"
        style={{position: 'absolute', right: 10, bottom: 1}}
        onClick={toggleMinimize}
      >
        {sizeWhenBig ? <IconWindowMaximize/> : <IconWindowMinimize/>}
      </ActionIcon>
    </div>
  )
}


// useEffect(() => {
//   let unlisten: UnlistenFn | null = null
//
//   const resizeListener = debounce(async (e: Event<PhysicalSize>) => {
//     const logicalSize = e.payload.toLogical(await getCurrentWindow().scaleFactor())
//     if (logicalSize.height === MIN_SIZE.height && logicalSize.width === MIN_SIZE.width) {
//       setSizeWhenBig(prevBigSize => {
//         console.log('prevbig size', prevBigSize)
//         if(prevBigSize) {
//           return prevBigSize
//         }
//         return new LogicalSize(STANDARD_SIZE.width, STANDARD_SIZE.height)
//       })
//     } else if (!!sizeWhenBig) {
//       setSizeWhenBig(null)
//     } else {
//     }
//   }, 100)
//   getCurrentWindow()
//     .onResized(resizeListener)
//     .then(unlistenFn => unlisten = unlistenFn)
//   return () => unlisten?.()
// }, [setSizeWhenBig])
