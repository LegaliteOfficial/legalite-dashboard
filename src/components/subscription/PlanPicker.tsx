'use client'

import { Buildings, Check, User } from '@phosphor-icons/react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import type { SubscriptionPlansQuery } from '@/types/generated/graphql'
import { formatGhs } from '@/hooks/use-subscription'

export type SubscriptionPlan = SubscriptionPlansQuery['subscriptionPlans'][number]

/** The founding member price runs to the end of the promo year. */
export const FOUNDING_PRICE_NOTE = 'Founding member price until January 2028'

export const PLAN_ICONS: Record<string, typeof User> = {
  sole_practitioner: User,
  law_firm: Buildings,
}

export const PLAN_POINTS: Record<string, string[]> = {
  sole_practitioner: [
    'One user',
    'Cases, clients, calendar, deadlines and documents',
    'Client billing and time tracking',
  ],
  law_firm: [
    'Every person in the firm with a login',
    'Roles, permissions and firm-wide calendar',
    'Everything in Sole practitioner',
  ],
}

/**
 * Selectable cards for the Legalite plans. Used by the plan step after
 * registration and by the plans page. Shows the founding member price with
 * the standard price beside it, as the pricing doc asks.
 */
export function PlanPicker({
  plans,
  selectedId,
  onSelect,
  currentPlanId,
  disabled,
}: {
  plans: SubscriptionPlan[]
  selectedId: string | null
  onSelect: (planId: string) => void
  currentPlanId?: string | null
  disabled?: boolean
}) {
  return (
    <div role="radiogroup" aria-label="Legalite plans" className="grid grid-cols-1 gap-4 md:grid-cols-2">
      {plans.map((plan) => {
        const Icon = PLAN_ICONS[plan.id] ?? Buildings
        const selected = plan.id === selectedId
        const unit = plan.per_user ? 'per user / month' : 'per month'
        return (
          <Card
            key={plan.id}
            role="radio"
            aria-checked={selected}
            tabIndex={disabled ? -1 : 0}
            padding="lg"
            variant={selected ? 'elevated' : 'default'}
            onClick={() => !disabled && onSelect(plan.id)}
            onKeyDown={(e) => {
              if (disabled) return
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onSelect(plan.id)
              }
            }}
            className={cn(
              'relative flex cursor-pointer flex-col text-left outline-none transition-shadow focus-visible:ring-3 focus-visible:ring-[rgba(201,151,43,0.45)]',
              disabled && 'cursor-not-allowed opacity-60',
            )}
            style={{
              borderColor: selected ? 'var(--gold)' : undefined,
              boxShadow: selected ? '0 0 0 1.5px var(--gold)' : undefined,
            }}
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div
                  className="flex h-9 w-9 items-center justify-center rounded-lg"
                  style={{ background: 'var(--surface-sunken)' }}
                >
                  <Icon size={16} strokeWidth={1.75} style={{ color: 'var(--text-secondary)' }} />
                </div>
                <h3 className="font-heading text-lg font-semibold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                  {plan.name}
                </h3>
              </div>
              {currentPlanId === plan.id ? (
                <span
                  className="rounded-full px-2.5 py-0.5 text-[10.5px] font-medium uppercase tracking-wider"
                  style={{ background: 'var(--surface-sunken)', color: 'var(--text-secondary)' }}
                >
                  Current plan
                </span>
              ) : (
                <span
                  aria-hidden
                  className="flex h-5 w-5 items-center justify-center rounded-full border"
                  style={{
                    borderColor: selected ? 'var(--gold)' : 'var(--border-default)',
                    background: selected ? 'var(--gold)' : 'transparent',
                  }}
                >
                  {selected && <Check size={12} weight="bold" style={{ color: 'var(--navy)' }} />}
                </span>
              )}
            </div>

            <p className="mb-5 text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {plan.description}
            </p>

            <div className="mb-1 flex flex-wrap items-baseline gap-x-2 gap-y-1">
              <span className="whitespace-nowrap font-heading text-[28px] font-semibold leading-none tracking-tight" style={{ color: 'var(--text-primary)' }}>
                {formatGhs(plan.founding_price_ghs)}
              </span>
              <span className="whitespace-nowrap text-[13px]" style={{ color: 'var(--text-muted)' }}>
                {unit}
              </span>
            </div>
            <p className="text-[12px]" style={{ color: 'var(--text-muted)' }}>
              <span className="line-through">{formatGhs(plan.standard_price_ghs)}</span> standard price. Excludes VAT.
            </p>
            <p className="mt-1 text-[12px] font-medium" style={{ color: 'var(--gold-dark)' }}>
              {FOUNDING_PRICE_NOTE}
            </p>

            <div className="my-5 border-t" style={{ borderColor: 'var(--border-soft)' }} />

            <ul className="space-y-2">
              {(PLAN_POINTS[plan.id] ?? []).map((point) => (
                <li key={point} className="flex items-start gap-2 text-[13px]" style={{ color: 'var(--text-secondary)' }}>
                  <Check size={14} strokeWidth={1.75} className="mt-0.5 shrink-0" style={{ color: 'var(--gold)' }} />
                  <span>{point}</span>
                </li>
              ))}
              <li className="flex items-start gap-2 text-[13px]" style={{ color: 'var(--text-secondary)' }}>
                <Check size={14} strokeWidth={1.75} className="mt-0.5 shrink-0" style={{ color: 'var(--gold)' }} />
                <span>{plan.ai_credits_per_user} AI credits per user each month</span>
              </li>
            </ul>
          </Card>
        )
      })}
    </div>
  )
}
