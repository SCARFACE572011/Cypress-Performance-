'use client'

import { events } from '@/data/events'
import EventCard from '@/components/events/EventCard'
import SectionHeading from '@/components/ui/SectionHeading'
import MotionWrapper from '@/components/ui/MotionWrapper'
import { motion } from 'framer-motion'

export default function EventsPage() {
  const upcoming = events.filter((e) => new Date(e.date) >= new Date())
  const past = events.filter((e) => new Date(e.date) < new Date())

  return (
    <div className="min-h-screen bg-brand-black pt-8 pb-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionWrapper>
          <SectionHeading
            eyebrow="Events"
            title="Where Enthusiasts Meet"
            subtitle="From track days to exclusive parts drops — find your next event."
            className="mb-12"
          />
        </MotionWrapper>

        <div className="space-y-4">
          {upcoming.map((event, i) => (
            <MotionWrapper key={event.id} delay={i * 0.08} direction="up">
              <EventCard event={event} />
            </MotionWrapper>
          ))}
        </div>

        {past.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mt-16"
          >
            <h2 className="font-heading text-xl font-bold text-white mb-6 opacity-60">Past Events</h2>
            <div className="space-y-4 opacity-50">
              {past.map((event, i) => (
                <MotionWrapper key={event.id} delay={i * 0.06}>
                  <EventCard event={event} />
                </MotionWrapper>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
