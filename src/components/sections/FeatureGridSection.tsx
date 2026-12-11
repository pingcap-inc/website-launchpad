import { SectionHeader } from '@/components/ui/SectionHeader'
import { SecondaryButton } from '@/components/ui/SecondaryButton'
import { IconFeatureItem } from '@/components/ui/IconFeatureItem'
import { ArticleCard } from '@/components/ui/ArticleCard'
import { borderColorOrder } from '@/components/sections/FeatureCardSection'
import { cn } from '@/lib/utils'

interface Feature {
  icon?: React.ReactNode
  title: string
  description: string | React.ReactNode
  cta?: { text: string; href: string }
  layout?: 'horizontal' | 'vertical'
  /** Article style only: mono meta line, e.g. a publish date. */
  label?: string
  /** Article style only: short red tag, e.g. "New". */
  badge?: string
}

interface FeaturesGridProps {
  eyebrow?: string
  title: string
  subtitle?: string
  features: Feature[]
  columns?: 2 | 3 | 4
  viewMore?: { text: string; href: string; className?: string }
  className?: string
  itemLayout?: 'horizontal' | 'vertical'
  /**
   * 'icon' (default): icon + text + button items.
   * 'article': icon-free linked cards for content listings; the first item is
   * a full-width featured card.
   */
  cardStyle?: 'icon' | 'article'
  /** Article cards only: 'color' rotates brand border colors, as featureCard does. */
  borderStyle?: 'gray' | 'color'
  dark?: boolean
}

const colsMap = {
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-2 lg:grid-cols-3',
  4: 'md:grid-cols-2 lg:grid-cols-4',
}

export function FeatureGridSection({
  eyebrow,
  title,
  subtitle,
  features,
  columns = 3,
  viewMore,
  className,
  itemLayout = 'vertical',
  cardStyle = 'icon',
  borderStyle = 'gray',
  dark = false,
}: FeaturesGridProps) {
  if (cardStyle === 'article') {
    return (
      <div className={cn('space-y-16', className)}>
        <SectionHeader eyebrow={eyebrow} title={title} subtitle={subtitle} />
        <div className={cn('grid grid-cols-1 gap-6 lg:gap-8', colsMap[columns])}>
          {features.map((feature, index) => (
            <ArticleCard
              key={feature.title}
              title={feature.title}
              description={feature.description}
              href={feature.cta?.href ?? '#'}
              ctaText={feature.cta?.text}
              label={feature.label}
              badge={feature.badge}
              featured={index === 0}
              borderColor={
                borderStyle === 'color'
                  ? borderColorOrder[index % borderColorOrder.length]
                  : undefined
              }
              className={index === 0 ? 'md:col-span-full' : undefined}
            />
          ))}
        </div>
        {viewMore && (
          <div className="mt-12 flex justify-center">
            <SecondaryButton href={viewMore.href} dark={dark} className={viewMore.className}>
              {viewMore.text}
            </SecondaryButton>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className={cn('space-y-16', className)}>
      <SectionHeader eyebrow={eyebrow} title={title} subtitle={subtitle} />
      <div className={cn('grid grid-cols-1 gap-8', colsMap[columns])}>
        {features.map((feature) => {
          const resolvedLayout = feature.layout ?? itemLayout
          return (
            <div key={feature.title} className="space-y-4">
              <IconFeatureItem
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                layout={resolvedLayout}
              />
              {feature.cta && (
                <SecondaryButton href={feature.cta.href}>{feature.cta.text}</SecondaryButton>
              )}
            </div>
          )
        })}
      </div>
      {viewMore && (
        <div className="mt-12 flex justify-center">
          <SecondaryButton href={viewMore.href} dark={dark} className={viewMore.className}>
            {viewMore.text}
          </SecondaryButton>
        </div>
      )}
    </div>
  )
}
