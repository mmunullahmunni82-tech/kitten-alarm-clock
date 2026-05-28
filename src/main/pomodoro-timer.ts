import { BrowserWindow } from 'electron'
import type { CountdownState } from './types'

let state: CountdownState = {
  secondsLeft: 0,
  totalSeconds: 0,
  isRunning: false
}

let intervalId: ReturnType<typeof setInterval> | null = null
let mainWindow: BrowserWindow | null = null

function tick(): void {
  if (!state.isRunning) return

  state.secondsLeft--

  if (mainWindow) {
    mainWindow.webContents.send('pomodoro:tick', {
      secondsLeft: state.secondsLeft,
      totalSeconds: state.totalSeconds,
      isRunning: state.isRunning
    })
  }

  if (state.secondsLeft <= 0) {
    state.isRunning = false
    stopTimer()
    if (mainWindow) {
      mainWindow.webContents.send('pomodoro:completed', {})
    }
  }
}

export function setPomodoroWindow(win: BrowserWindow | null): void {
  mainWindow = win
}

export function startCountdown(durationMinutes: number): void {
  stopTimer()

  state.totalSeconds = durationMinutes * 60
  state.secondsLeft = state.totalSeconds
  state.isRunning = true

  intervalId = setInterval(tick, 1000)

  if (mainWindow) {
    mainWindow.webContents.send('pomodoro:tick', {
      secondsLeft: state.secondsLeft,
      totalSeconds: state.totalSeconds,
      isRunning: true
    })
  }
}

export function pauseCountdown(): void {
  state.isRunning = false
  stopTimer()

  if (mainWindow) {
    mainWindow.webContents.send('pomodoro:tick', {
      secondsLeft: state.secondsLeft,
      totalSeconds: state.totalSeconds,
      isRunning: false
    })
  }
}

export function stopCountdown(): void {
  stopTimer()
  state = {
    secondsLeft: 0,
    totalSeconds: 0,
    isRunning: false
  }

  if (mainWindow) {
    mainWindow.webContents.send('pomodoro:tick', {
      secondsLeft: 0,
      totalSeconds: 0,
      isRunning: false
    })
  }
}

export function getCountdownState(): CountdownState {
  return { ...state }
}

function stopTimer(): void {
  if (intervalId !== null) {
    clearInterval(intervalId)
    intervalId = null
  }
}
