import type { ProductSpec } from '@/types/product'

interface SpecsTableProps {
  specs: ProductSpec[]
}

export default function SpecsTable({ specs }: SpecsTableProps) {
  if (!specs.length) return null

  return (
    <div>
      <h2 className="font-heading text-xl font-bold text-white mb-4">Specifications</h2>
      <div className="divide-y divide-white/[0.06] border border-white/[0.06] rounded-xl overflow-hidden">
        {specs.map((spec, i) => (
          <div key={i} className="flex gap-4 px-5 py-3 hover:bg-white/[0.02] transition-colors">
            <span className="text-sm text-brand-silver font-body w-40 shrink-0">{spec.label}</span>
            <span className="text-sm text-white font-body">{spec.value}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
