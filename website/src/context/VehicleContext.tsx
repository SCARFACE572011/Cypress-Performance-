'use client'

import { createContext, useContext, useState, useCallback } from 'react'
import type { SelectedVehicle } from '@/types/vehicle'

interface VehicleContextValue {
  selectedVehicle: SelectedVehicle
  setMake: (make: string | null) => void
  setModel: (model: string | null) => void
  setYear: (year: number | null) => void
  setTrim: (trim: string | null) => void
  resetVehicle: () => void
  hasSelection: boolean
}

const defaultVehicle: SelectedVehicle = { make: null, model: null, year: null, trim: null }

const VehicleContext = createContext<VehicleContextValue | null>(null)

export function VehicleProvider({ children }: { children: React.ReactNode }) {
  const [selectedVehicle, setSelectedVehicle] = useState<SelectedVehicle>(defaultVehicle)

  const setMake = useCallback((make: string | null) => {
    setSelectedVehicle({ make, model: null, year: null, trim: null })
  }, [])

  const setModel = useCallback((model: string | null) => {
    setSelectedVehicle((prev) => ({ ...prev, model, year: null, trim: null }))
  }, [])

  const setYear = useCallback((year: number | null) => {
    setSelectedVehicle((prev) => ({ ...prev, year, trim: null }))
  }, [])

  const setTrim = useCallback((trim: string | null) => {
    setSelectedVehicle((prev) => ({ ...prev, trim }))
  }, [])

  const resetVehicle = useCallback(() => setSelectedVehicle(defaultVehicle), [])

  const hasSelection = !!(selectedVehicle.make || selectedVehicle.model)

  return (
    <VehicleContext.Provider value={{ selectedVehicle, setMake, setModel, setYear, setTrim, resetVehicle, hasSelection }}>
      {children}
    </VehicleContext.Provider>
  )
}

export function useVehicle() {
  const ctx = useContext(VehicleContext)
  if (!ctx) throw new Error('useVehicle must be used within VehicleProvider')
  return ctx
}
