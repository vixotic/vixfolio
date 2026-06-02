import { useContext } from 'react'
import { MotionContext } from '../providers/motionContext'

export function useMotionPreferences() {
  return useContext(MotionContext)
}
