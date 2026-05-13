export interface VehicleTrim {
  id: string
  name: string
  year: number
}

export interface VehicleModel {
  id: string
  name: string
  slug: string
  generation?: string
  years: number[]
  trims: VehicleTrim[]
  heroImage?: string
  description?: string
}

export interface VehicleMake {
  id: string
  name: string
  slug: string
  heroImage?: string
  description?: string
  models: VehicleModel[]
}

export interface SelectedVehicle {
  make: string | null
  model: string | null
  year: number | null
  trim: string | null
}
