import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { externalLinkProps } from '@/lib/links'
import { safeHref } from '@/lib/security/sanitize'

interface ArticleCardProps {
  title: string
  description: string | React.ReactNode
  href: string
  ctaText?: string
  /** Mono meta line above the title, e.g. "Nov 24, 2026". */
  label?: string
  /** Short red tag before the label, e.g. "New". */
  badge?: string
  /** Wide layout for the lead card: title and summary side by side on desktop. */
  featured?: boolean
  className?: string
}

/**
 * Icon-free card for long-form content listings (the /playbook/ hub). The whole
 * card is the link; on hover it floats up and a red rule draws across the top.
 */
export function ArticleCard({
  title,
  description,
  href: rawHref,
  ctaText = 'Read more',
  label,
  badge,
  featured = false,
  className,
}: ArticleCardProps) {
  const href = safeHref(rawHref)

  return (
    <a
      href={href}
      {...externalLinkProps(href)}
      className={cn(
        'group relative flex h-full flex-col border border-carbon-800 bg-bg-surface p-8 lg:p-10',
        'transition-[transform,border-color] duration-200 ease-in-out hover:-translate-y-2 hover:border-carbon-600',
        className
      )}
    >
      <span
        aria-hidden
        className="absolute inset-x-0 -top-px h-0.5 origin-left scale-x-0 bg-brand-red-primary transition-transform duration-300 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
      />

      {(badge || label) && (
        <div className="flex flex-wrap items-center gap-3 font-mono text-label text-text-secondary">
          {badge && (
            <span className="bg-brand-red-primary px-2 py-0.5 uppercase tracking-wide text-text-inverse">
              {badge}
            </span>
          )}
          {label && <span>{label}</span>}
        </div>
      )}

      <div
        className={cn(
          'mt-6 flex flex-1 flex-col',
          featured && 'lg:grid lg:grid-cols-2 lg:items-start lg:gap-16'
        )}
      >
        <h3
          className={cn(
            'm-0 font-bold text-text-inverse',
            featured ? 'text-h3-lg lg:text-h3-xl' : 'text-h3-sm lg:text-h3-lg'
          )}
        >
          {title}
        </h3>
        <div className="flex flex-1 flex-col">
          <p
            className={cn(
              'm-0 mt-4 text-body-md leading-relaxed text-text-secondary',
              featured ? 'lg:mt-0' : 'line-clamp-4'
            )}
          >
            {description}
          </p>
          <span className="mt-auto inline-flex items-center gap-2 pt-8 text-body-md font-bold text-text-inverse">
            {ctaText}
            <ArrowRight
              strokeWidth={1.5}
              aria-hidden
              className="h-4 w-4 transition-transform duration-200 ease-in-out group-hover:translate-x-1"
            />
          </span>
        </div>
      </div>
    </a>
  )
}
