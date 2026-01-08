import {batch, signal} from '@preact/signals-react'
import {Store} from '@tauri-apps/plugin-store'
import {ReactNode, useCallback, useEffect, useState} from 'react'

const store = signal<Store>()
export const state: Record<string, any> = {}

export function StateContextProvider({children}: { children: ReactNode }) {
  useEffect(() => {
    Store.load('app_data.json')
      .then(async fetchedStore => {
        await batch(async () => {
          for (const [key, value] of await fetchedStore.entries()) {
            state[key] = signal(value)
          }
        })
        store.value = fetchedStore
      })
      .catch(console.error)
  }, [])

  if (!store.value) {
    return null
  } else {
    return <>{children}</>
  }

}

export function usePersistedState<T>(id: string, initialValue: T): [T, (newVal: T) => void] {
  const [, setValue] = useState(initialValue)

  if (!state[id]) {
    state[id] = signal(initialValue)
  }

  const updateValue = useCallback((newVal: T) => {
    store.value?.set(id, newVal)
    state[id].value = newVal
    setValue(newVal)
  }, [setValue])

  return [
    state[id].value,
    updateValue
  ]
}