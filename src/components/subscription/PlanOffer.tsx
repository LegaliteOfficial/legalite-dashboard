'use client'

import { ArrowRight, Buildings, Check } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { formatGhs } from '@/hooks/use-subscription'
import {
  FOUNDING_PRICE_NOTE,
  PLAN_ICONS,
  PLAN_POINTS,
  type SubscriptionPlan,
} from '@/components/subscription/PlanPicker'

/**
 * One plan on the plan step after registration. Leads with what is due
 * today (nothing, for a month), then the price after the free month, then
 * what the plan includes. Its own button opens the confirmation.
 */
export function PlanOffer({
  plan,
  recommended,
  disabled,
  onChoose,
}: {
  plan: SubscriptionPlan
  recommended: boolean
  disabled?: boolean
  onChoose: () => void
}) {
  const Icon = PLAN_ICONS[plan.id] ?? Buildings
  const unit = plan.per_user ? 'per user a month' : 'a month'

  return (
    <Card
      padding="lg"
      variant={recommended ? 'elevated' : 'default'}
      aria-labelledby={`plan-${plan.id}`}
      className="relative flex flex-col text-left"
      style={{
        borderColor: recommended ? 'var(--gold)' : undefined,
        boxShadow: recommended ? '0 0 0 1.5px var(--gold), 0 12px 32px -18px rgba(13,27,42,0.35)' : undefined,
      }}
    >
      {recommended && (
        <span
          className="absolute -top-3 left-6 rounded-md px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-wider"
          style={{ background: 'var(--gold)', color: 'var(--navy)' }}
        >
          Recommended for your firm
        </span>
      )}

      <div className="flex items-center gap-2.5">
        <div
          className="flex h-9 w-9 items-center justify-center rounded-lg"
          style={{ background: recommended ? 'var(--gold-muted)' : 'var(--surface-sunken)' }}
        >
          <Icon size={16} style={{ color: recommended ? 'var(--gold-dark)' : 'var(--text-secondary)' }} />
        </div>
        <h2 id={`plan-${plan.id}`} className="font-heading text-lg font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
          {plan.name}
        </h2>
      </div>
      <p className="mt-2 min-h-[2.75rem] text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
        {plan.description}
      </p>

      <div className="mt-5 flex items-baseline gap-2">
        <span className="font-heading text-[40px] font-semibold leading-none tracking-tight" style={{ color: 'var(--navy)' }}>
          GHS 0
        </span>
        <span className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>
          for your first month
        </span>
      </div>
      <p className="mt-2 text-[13px]" style={{ color: 'var(--text-secondary)' }}>
        Then <strong style={{ color: 'var(--text-primary)' }}>{formatGhs(plan.founding_price_ghs)}</strong> {unit}{' '}
        <span className="line-through" style={{ color: 'var(--text-muted)' }}>
          {formatGhs(plan.standard_price_ghs)}
        </span>
      </p>
      <p className="mt-1 text-[12px] font-medium" style={{ color: 'var(--gold-dark)' }}>
        {FOUNDING_PRICE_NOTE}. Excludes VAT.
      </p>

      <Button
        size="lg"
        variant={recommended ? 'default' : 'outline'}
        onClick={onChoose}
        disabled={disabled}
        className="mt-6 w-full"
      >
        Start 1 month free <ArrowRight size={14} />
      </Button>
      <p className="mt-2 text-center text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
        No payment details needed
      </p>

      <ul className="mt-6 space-y-2.5 border-t pt-5" style={{ borderColor: 'var(--border-soft)' }}>
        {[...(PLAN_POINTS[plan.id] ?? []), `${plan.ai_credits_per_user} AI credits per user each month`].map((point) => (
          <li key={point} className="flex items-start gap-2 text-[13px]" style={{ color: 'var(--text-secondary)' }}>
            <Check size={14} weight="bold" className="mt-0.5 shrink-0" style={{ color: 'var(--gold)' }} />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </Card>
  )
}
