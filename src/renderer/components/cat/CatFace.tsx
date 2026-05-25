import type { CatState } from './CatCharacter'

interface Props {
  state: CatState
}

export default function CatFace({ state }: Props) {
  const eyeOpen = state !== 'resting'
  const mouthHappy = state === 'happy'
  const mouthSad = state === 'sad'
  const blush = state === 'happy' || state === 'alarming'

  return (
    <svg width="200" height="240" viewBox="0 0 200 240" xmlns="http://www.w3.org/2000/svg">
      {/* Body */}
      <ellipse cx="100" cy="200" rx="55" ry="40" fill="var(--primary)" className="cat-body" />

      {/* Ears */}
      <g className="cat-ear-left">
        <polygon points="40,90 20,30 70,65" fill="var(--primary)" stroke="var(--accent)" strokeWidth="2" />
        <polygon points="45,85 30,45 65,68" fill="var(--primary-light)" />
      </g>
      <g className="cat-ear-right">
        <polygon points="160,90 180,30 130,65" fill="var(--primary)" stroke="var(--accent)" strokeWidth="2" />
        <polygon points="155,85 170,45 135,68" fill="var(--primary-light)" />
      </g>

      {/* Head */}
      <ellipse cx="100" cy="110" rx="75" ry="65" fill="var(--primary)" />

      {/* Face lighter area */}
      <ellipse cx="100" cy="125" rx="55" ry="45" fill="var(--primary-light)" />

      {/* Eyes */}
      <g className={`cat-eyes ${!eyeOpen ? 'eyes-closed' : ''}`}>
        {/* Left eye */}
        <ellipse cx="72" cy="100" rx="14" ry={eyeOpen ? "16" : "14"} fill="white" />
        <ellipse cx="74" cy="100" rx="8" ry="10" fill="var(--kitty-charcoal)" />
        <ellipse cx="76" cy="97" rx="3" ry="4" fill="white" />
        {/* Right eye */}
        <ellipse cx="128" cy="100" rx="14" ry={eyeOpen ? "16" : "14"} fill="white" />
        <ellipse cx="130" cy="100" rx="8" ry="10" fill="var(--kitty-charcoal)" />
        <ellipse cx="132" cy="97" rx="3" ry="4" fill="white" />
      </g>

      {/* Blush */}
      {blush && (
        <>
          <ellipse cx="55" cy="115" rx="12" ry="6" fill="var(--kitty-rose)" opacity="0.5" />
          <ellipse cx="145" cy="115" rx="12" ry="6" fill="var(--kitty-rose)" opacity="0.5" />
        </>
      )}

      {/* Nose */}
      <ellipse cx="100" cy="118" rx="5" ry="3.5" fill="var(--kitty-rose)" />

      {/* Mouth */}
      {mouthHappy && (
        <path d="M 90 126 Q 100 140 110 126" fill="none" stroke="var(--kitty-charcoal)" strokeWidth="2" strokeLinecap="round" />
      )}
      {mouthSad && (
        <path d="M 90 132 Q 100 122 110 132" fill="none" stroke="var(--kitty-charcoal)" strokeWidth="2" strokeLinecap="round" />
      )}
      {!mouthHappy && !mouthSad && (
        <path d="M 90 126 Q 100 130 110 126" fill="none" stroke="var(--kitty-charcoal)" strokeWidth="2" strokeLinecap="round" />
      )}

      {/* Whiskers */}
      <g stroke="var(--kitty-charcoal)" strokeWidth="1" opacity="0.4">
        <line x1="20" y1="110" x2="55" y2="115" />
        <line x1="20" y1="120" x2="55" y2="120" />
        <line x1="145" y1="115" x2="180" y2="110" />
        <line x1="145" y1="120" x2="180" y2="120" />
      </g>

      {/* Paws */}
      <ellipse cx="70" cy="230" rx="18" ry="10" fill="var(--primary)" className="cat-paw-left" />
      <ellipse cx="130" cy="230" rx="18" ry="10" fill="var(--primary)" className="cat-paw-right" />

      {/* Tail */}
      <path d="M 150 200 Q 180 180 170 150 Q 165 135 175 120" fill="none" stroke="var(--primary)"
        strokeWidth="10" strokeLinecap="round" className="cat-tail" />
    </svg>
  )
}
