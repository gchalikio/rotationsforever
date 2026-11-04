import { useEffect, useState } from 'react'

const read = (key: string): string | null => {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

const write = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value)
  } catch {
    // storage unavailable (private mode); the choice just isn't remembered
  }
}

export const usePersistentState = <T extends string>(
  key: string,
  fallback: T,
  isValid: (value: string) => value is T,
) => {
  const [value, setValue] = useState<T>(() => {
    const stored = read(key)
    return stored !== null && isValid(stored) ? stored : fallback
  })
  useEffect(() => write(key, value), [key, value])
  return [value, setValue] as const
}
