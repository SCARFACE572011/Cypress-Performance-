import type { Event } from '@/types/event'
import { MapPin, Users } from 'lucide-react'
import Badge from '@/components/ui/Badge'

const typeColors: Record<string, string> = {
  'track-day': 'bg-amber-500/10 border-amber-500/20 text-amber-400',
  'car-meet': 'bg-sky-500/10 border-sky-500/20 text-sky-400',
  'parts-drop': 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
  'show': 'bg-purple-500/10 border-purple-500/20 text-purple-400',
  'merch-drop': 'bg-pink-500/10 border-pink-500/20 text-pink-400',
}

export default function EventCard({ event }: { event: Event }) {
  const date = new Date(event.date)
  const typeStyle = typeColors[event.type] ?? 'bg-white/5 border-white/10 text-brand-silver'

  return (
    <div className="p-6 bg-white/[0.03] border border-white/[0.06] rounded-2xl hover:border-white/[0.12] transition-all">
      <div className="flex gap-5">
        {/* Date block */}
        <div className="shrink-0 w-14 text-center">
          <div className="text-2xl font-heading font-bold text-brand-cyan leading-none">
            {date.getDate()}
          </div>
          <div className="text-xs text-brand-silver font-body uppercase tracking-wider mt-0.5">
            {date.toLocaleDateString('en-US', { month: 'short' })}
          </div>
          <div className="text-xs text-brand-silver/60 font-body mt-0.5">
            {date.getFullYear()}
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap gap-2 mb-2">
            <span className={`inline-flex items-center px-2.5 py-1 rounded-full border text-[10px] font-body uppercase tracking-wide ${typeStyle}`}>
              {event.type.replace('-', ' ')}
            </span>
            {event.isFeatured && <Badge variant="featured">Featured</Badge>}
          </div>
          <h3 className="font-heading text-lg font-bold text-white mb-1">{event.title}</h3>
          <p className="text-sm text-brand-silver font-body leading-relaxed line-clamp-2 mb-3">
            {event.description}
          </p>
          <div className="flex flex-wrap gap-4 text-xs text-brand-silver/70 font-body">
            {event.location && (
              <span className="flex items-center gap-1.5">
                <MapPin size={11} /> {event.location}
              </span>
            )}
            {event.capacity && (
              <span className="flex items-center gap-1.5">
                <Users size={11} /> {event.capacity} spots
              </span>
            )}
          </div>
          {event.registrationUrl && (
            <a
              href={event.registrationUrl}
              className="inline-flex items-center mt-4 text-sm text-brand-cyan font-body font-medium hover:text-cyan-300 transition-colors"
            >
              Register Now →
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
