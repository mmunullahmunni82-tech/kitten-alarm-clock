import { useMemo } from 'react'
import type { CatState } from '../components/cat/CatCharacter'

export function useCatState(activePage: string): CatState {
  return useMemo(() => {
    if (activePage === 'pomodoro') return 'working'
    return 'idle'
  }, [activePage])
}
