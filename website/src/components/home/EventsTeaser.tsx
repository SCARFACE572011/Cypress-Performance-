import Link from 'next/link'
import { ArrowRight, Calendar, MapPin } from 'lucide-react'
import { getUpcomingEvents } from '@/data/events'
import { formatDate } from '@/lib/utils'
import SectionHeading from '@/components/ui/SectionHeading'
import MotionWrapper from '@/components/ui/MotionWrapper'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'

const typeLabels: Record<string, string> = {
  'track-day': 'Track Day',
  show: 'Show',
  meetup: 'Meet',
  sale: 'Sale',
  launch: 'Drop',
}

export default function EventsTeaser() {
  const upcoming = getUpcomingEvents().slice(0, 3)

  return (
    <section className="py-24 bg-brand-navy/20 border-y border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionWrapper>
          <div className="flex items-end justify-between mb-12">
            <SectionHeading
              eyebrow="Events & Culture"
              title="Track Days. Meets. Drops."
              subtitle="Where Cypress Racing meets the community."
            />
            <Link
              href="/events"
              className="hidden sm:flex items-center gap-2 text-sm text-brand-silver hover:text-brand-cyan transition-colors font-body group shrink-0"
            >
              All Events
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </MotionWrapper>

        <div className="space-y-4">
          {upcoming.map((event, i) => (
            <MotionWrapper key={event.id} delay={i * 0.08}>
              <Link href={`/events`} className="block group">
                <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-5 bg-white/[0.03] hover:bg-white/[0.05] border border-white/[0.06] hover:border-brand-cyan/20 rounded-xl transition-all">
                  {/* Date block */}
                  <div className="shrink-0 w-14 h-14 bg-brand-cyan/10 border border-brand-cyan/20 rounded-xl flex flex-col items-center justify-center">
                    <span className="text-brand-cyan text-xs font-semibold font-body leading-none">
                      {new Date(event.date + 'T00:00:00').toLocaleDateString('en-US', { month: 'short' }).toUpperCase()}
                    </span>
                    <span className="text-white text-xl font-heading font-bold leading-none mt-0.5">
                      {new Date(event.date + 'T00:00:00').getDate()}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <Badge variant="category">{typeLabels[event.type] ?? event.type}</Badge>
                      {event.price === 0 && <Badge variant="new">Free</Badge>}
                    </div>
                    <h3 className="font-heading text-white font-semibold text-base group-hover:text-brand-cyan transition-colors">
                      {event.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-3 mt-1.5">
                      <span className="flex items-center gap-1 text-xs text-brand-silver font-body">
                        <MapPin size={11} /> {event.location}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-brand-silver font-body">
                        <Calendar size={11} /> {formatDate(event.date)}
                      </span>
                    </div>
                  </div>

                  <ArrowRight size={16} className="text-brand-silver group-hover:text-brand-cyan transition-colors shrink-0 hidden sm:block" />
                </div>
              </Link>
            </MotionWrapper>
          ))}
        </div>

        <MotionWrapper className="mt-8 text-center">
          <Button href="/events" variant="outline">
            View All Upcoming Events
          </Button>
        </MotionWrapper>
      </div>
    </section>
  )
}
