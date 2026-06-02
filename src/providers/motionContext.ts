import { createContext } from 'react'

export type MotionContextValue = {
  reducedMotion: boolean
}

export const MotionContext = createContext<MotionContextValue>({
  reducedMotion: false,
})
