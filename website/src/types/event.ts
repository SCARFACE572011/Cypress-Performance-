export type EventType = 'track-day' | 'show' | 'meetup' | 'sale' | 'launch'

export interface Event {
  id: string
  slug: string
  title: string
  type: EventType
  date: string
  endDate?: string
  location: string
  venue?: string
  address?: string
  heroImage: string
  description: string
  price?: number
  capacity?: number
  registrationUrl?: string
  isFeatured: boolean
  tags: string[]
}
