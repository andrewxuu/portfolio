import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { badges } from './badges.js'

const STORAGE_KEY = 'ax-game'
const XP_PER_LEVEL = 300
const GameContext = createContext(null)

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {}
  } catch {
    return {}
  }
}

export function GameProvider({ children }) {
  const [state, setState] = useState(() => ({ xp: 0, earned: [], claimed: [], ...load() }))
  const [toast, setToast] = useState(null)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [state])

  const addXp = useCallback((key, amount) => {
    setState((s) => (s.claimed.includes(key) ? s : { ...s, xp: s.xp + amount, claimed: [...s.claimed, key] }))
  }, [])

  const earnBadge = useCallback((id) => {
    setState((s) => {
      if (s.earned.includes(id)) return s
      const badge = badges.find((b) => b.id === id)
      if (badge) setToast(badge)
      return { ...s, earned: [...s.earned, id], xp: s.xp + (badge?.xp ?? 0) }
    })
  }, [])

  const clearToast = useCallback(() => setToast(null), [])

  const value = useMemo(() => {
    const level = Math.floor(state.xp / XP_PER_LEVEL) + 1
    return {
      xp: state.xp % XP_PER_LEVEL,
      xpGoal: XP_PER_LEVEL,
      level,
      badgeCount: state.earned.length,
      badgeTotal: badges.length,
      earned: state.earned,
      addXp,
      earnBadge,
      toast,
      clearToast,
    }
  }, [state, addXp, earnBadge, toast, clearToast])

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>
}

export function useGame() {
  return useContext(GameContext)
}
