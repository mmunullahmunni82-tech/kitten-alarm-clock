import { useState } from 'react'
import Sidebar from './Sidebar'
import CatCharacter from '../cat/CatCharacter'
import { useCatState } from '../../hooks/useCatState'

interface Props {
  activePage: string
  onNavigate: (page: any) => void
  children: React.ReactNode
}

export default function MainLayout({ activePage, onNavigate, children }: Props) {
  const catState = useCatState(activePage)

  return (
    <div className="flex h-screen w-screen">
      <Sidebar activePage={activePage} onNavigate={onNavigate} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Title bar (drag region) */}
        <div className="drag-region h-10 flex items-center justify-between px-4 flex-shrink-0">
          <span className="text-sm font-kitty opacity-60 no-drag">🐱 小猫闹钟</span>
          <span className="text-xs opacity-40 no-drag">喵~</span>
        </div>

        {/* Content area */}
        <div className="flex-1 flex overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6">
            {children}
          </div>

          {/* Cat character panel */}
          <div className="w-64 flex-shrink-0 flex items-end justify-center pb-4">
            <CatCharacter state={catState} />
          </div>
        </div>
      </div>
    </div>
  )
}
