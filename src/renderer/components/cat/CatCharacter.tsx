import CatFace from './CatFace'
import './catAnimations.css'

export type CatState = 'idle' | 'alarming' | 'happy' | 'working' | 'resting' | 'sad'

interface Props {
  state: CatState
}

const stateAnimations: Record<CatState, string> = {
  idle: 'cat-idle',
  alarming: 'cat-alarming',
  happy: 'cat-happy',
  working: 'cat-working',
  resting: 'cat-resting',
  sad: 'cat-sad',
}

export default function CatCharacter({ state }: Props) {
  const animClass = stateAnimations[state] || 'cat-idle'

  return (
    <div className={`cat-character ${animClass} select-none`}>
      <CatFace state={state} />
    </div>
  )
}
