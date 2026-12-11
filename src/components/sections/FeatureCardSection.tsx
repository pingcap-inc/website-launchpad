import { cn } from '@/lib/utils'
import { SectionHeader } from '@/components/ui/SectionHeader'
import { FeatureCard } from '@/components/ui/FeatureCard'

export interface FeatureCardItem {
  icon?: React.ReactNode
  title: string
  label?: string
  description: string | React.ReactNode
  borderColor?: string
  href?: string
  ctaText?: string
  className?: string
}

interface FeatureCardSectionProps {
  eyebrow?: string
  title: string
  subtitle?: string
  items: FeatureCardItem[]
  columns?: 2 | 3 | 4
  borderStyle?: 'gray' | 'color'
  className?: string
}

const colsMap = {
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-2 lg:grid-cols-3',
  4: 'md:grid-cols-2 lg:grid-cols-4',
}

/** Rotating brand border colors for borderStyle 'color' (also used by FeatureGridSection). */
export const borderColorOrder = [
  'border-brand-red-medium',
  'border-brand-violet-medium',
  'border-brand-blue-medium',
  'border-brand-teal-medium',
]

export function FeatureCardSection({
  eyebrow,
  title,
  subtitle,
  items,
  columns = 2,
  borderStyle = 'gray',
  className,
}: FeatureCardSectionProps) {
  return (
    <div className={cn('space-y-16', className)}>
      <SectionHeader eyebrow={eyebrow} title={title} subtitle={subtitle} />
      <div className={cn('grid grid-cols-1 gap-6', colsMap[columns])}>
        {items.map((item, index) => (
          <FeatureCard
            key={item.title}
            icon={item.icon}
            title={item.title}
            label={item.label}
            description={item.description}
            borderColor={
              borderStyle === 'color'
                ? borderColorOrder[index % borderColorOrder.length]
                : 'border-carbon-800'
            }
            href={item.href}
            ctaText={item.ctaText}
            className={item.className}
          />
        ))}
      </div>
    </div>
  )
}
