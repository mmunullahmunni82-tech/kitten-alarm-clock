import { BrowserWindow } from 'electron'
import type { PomodoroSettings, PomodoroState } from './types'
import { getPomodoroSettings } from './store'

let state: PomodoroState = {
  phase: 'idle',
  secondsLeft: 0,
  isRunning: false,
  completedSessions: 0,
  sessionsUntilLongBreak: 4
}

let intervalId: ReturnType<typeof setInterval> | null = null
let mainWindow: BrowserWindow | null = null

function tick(): void {
  if (!state.isRunning) return

  state.secondsLeft--

  if (mainWindow) {
    mainWindow.webContents.send('pomodoro:tick', {
      secondsLeft: state.secondsLeft,
      phase: state.phase,
      isRunning: state.isRunning
    })
  }

  if (state.secondsLeft <= 0) {
    transitionPhase()
  }
}

function transitionPhase(): void {
  const settings = getPomodoroSettings()

  if (state.phase === 'work') {
    state.completedSessions++
    state.sessionsUntilLongBreak--

    if (state.sessionsUntilLongBreak <= 0) {
      state.phase = 'long-break'
      state.secondsLeft = settings.longBreakDuration * 60
      state.sessionsUntilLongBreak = settings.longBreakInterval
    } else {
      state.phase = 'short-break'
      state.secondsLeft = settings.shortBreakDuration * 60
    }
  } else if (state.phase === 'short-break' || state.phase === 'long-break') {
    state.phase = 'work'
    state.secondsLeft = settings.workDuration * 60
  }

  if (mainWindow) {
    mainWindow.webContents.send('pomodoro:phase-changed', {
      phase: state.phase,
      secondsLeft: state.secondsLeft,
      completedSessions: state.completedSessions
    })
    mainWindow.webContents.send('pomodoro:tick', {
      secondsLeft: state.secondsLeft,
      phase: state.phase,
      isRunning: state.isRunning
    })
  }
}

export function setPomodoroWindow(win: BrowserWindow | null): void {
  mainWindow = win
}

export function startPomodoro(): void {
  stopTimer()

  const settings = getPomodoroSettings()
  if (state.phase === 'idle') {
    state.phase = 'work'
    state.secondsLeft = settings.workDuration * 60
    state.sessionsUntilLongBreak = settings.longBreakInterval
  }

  state.isRunning = true
  intervalId = setInterval(tick, 1000)

  if (mainWindow) {
    mainWindow.webContents.send('pomodoro:tick', {
      secondsLeft: state.secondsLeft,
      phase: state.phase,
      isRunning: true
    })
  }
}

export function pausePomodoro(): void {
  state.isRunning = false
  stopTimer()

  if (mainWindow) {
    mainWindow.webContents.send('pomodoro:tick', {
      secondsLeft: state.secondsLeft,
      phase: state.phase,
      isRunning: false
    })
  }
}

export function resumePomodoro(): void {
  if (state.phase === 'idle') return
  startPomodoro()
}

export function stopPomodoro(): void {
  stopTimer()
  state = {
    phase: 'idle',
    secondsLeft: 0,
    isRunning: false,
    completedSessions: 0,
    sessionsUntilLongBreak: 4
  }

  if (mainWindow) {
    mainWindow.webContents.send('pomodoro:tick', {
      secondsLeft: 0,
      phase: 'idle',
      isRunning: false
    })
  }
}

export function skipPhase(): void {
  if (state.phase === 'idle') return
  state.secondsLeft = 0
  transitionPhase()
}

export function getPomodoroState(): PomodoroState {
  return { ...state }
}

export function updatePomodoroSettings(settings: PomodoroSettings): void {
  if (state.phase === 'idle') {
    state.secondsLeft = settings.workDuration * 60
  }
}

function stopTimer(): void {
  if (intervalId !== null) {
    clearInterval(intervalId)
    intervalId = null
  }
}
