'use client'

import type { FirmSubscriptionQuery } from '@/types/generated/graphql'
import { formatGhs, formatLongDate } from '@/hooks/use-subscription'
import { FOUNDING_PRICE_NOTE } from './PlanPicker'

export type FirmSubscription = NonNullable<FirmSubscriptionQuery['firmSubscription']>

const STATUS_LABELS: Record<string, string> = {
  trialing: 'Free trial',
  payment_due: 'Trial ended',
  active: 'Active',
  past_due: 'Payment overdue',
  cancelled: 'Cancelled',
}

/** Short label for the settings hub, such as "Trial 12 days" (days left). */
export function trialBadge(sub: FirmSubscription | null): string | undefined {
  if (!sub) return 'Choose a plan'
  if (sub.status === 'trialing') {
    return sub.trial_days_left === 1 ? 'Trial 1 day' : `Trial ${sub.trial_days_left} days`
  }
  return STATUS_LABELS[sub.status]
}

/**
 * The firm's plan, how much of the free trial is left, and what it will pay
 * afterwards. Payment collection is not built yet, so a finished trial only
 * says that payment details will be requested.
 */
export function TrialStatus({ subscription: sub }: { subscription: FirmSubscription }) {
  const start = new Date(sub.trial_started_at).getTime()
  const end = new Date(sub.trial_ends_at).getTime()
  // From the API's days-left figure, so rendering stays pure.
  const used = Math.min(1, Math.max(0, 1 - (sub.trial_days_left * 86_400_000) / Math.max(1, end - start)))
  const trialing = sub.status === 'trialing'
  const foundingUntil = sub.founding_price_ends_on
    ? `Founding member price until ${new Date(`${sub.founding_price_ends_on}T00:00:00`).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}`
    : FOUNDING_PRICE_NOTE
  const priceNote = sub.price_tier === 'founding' ? foundingUntil : 'Standard price'
  const users = sub.billable_users === 1 ? '1 user' : `${sub.billable_users} users`

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <span
          className="rounded-full px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider"
          style={{
            background: trialing ? 'rgba(201,151,43,0.14)' : 'var(--surface-sunken)',
            color: trialing ? 'var(--gold-dark)' : 'var(--text-secondary)',
          }}
        >
          {STATUS_LABELS[sub.status] ?? sub.status}
        </span>
        {trialing && (
          <span className="text-[13.5px] font-medium" style={{ color: 'var(--text-primary)' }}>
            {sub.trial_days_left === 1 ? '1 day left' : `${sub.trial_days_left} days left`}
          </span>
        )}
      </div>

      {trialing && (
        <div>
          <div
            className="h-1.5 w-full overflow-hidden rounded-full"
            style={{ background: 'var(--surface-sunken)' }}
            role="progressbar"
            aria-label="Free trial used"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(used * 100)}
          >
            <div className="h-full rounded-full" style={{ width: `${used * 100}%`, background: 'var(--gold)' }} />
          </div>
          <p className="mt-2 text-[12.5px]" style={{ color: 'var(--text-secondary)' }}>
            Started {formatLongDate(sub.trial_started_at)}. Free until {formatLongDate(sub.trial_ends_at)}.
          </p>
        </div>
      )}

      {sub.status === 'payment_due' && (
        <p className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>
          Your free month ended on {formatLongDate(sub.trial_ends_at)}. The Legalite billing team will
          be in touch about payment. You can keep using Legalite in the meantime.
        </p>
      )}

      <dl className="grid grid-cols-1 gap-3 text-[13px] sm:grid-cols-3">
        <div>
          <dt style={{ color: 'var(--text-muted)' }}>{trialing ? 'After the trial' : 'Monthly'}</dt>
          <dd className="font-medium" style={{ color: 'var(--text-primary)' }}>
            {formatGhs(sub.monthly_amount_ghs)} plus VAT
          </dd>
        </div>
        <div>
          <dt style={{ color: 'var(--text-muted)' }}>Billed for</dt>
          <dd className="font-medium" style={{ color: 'var(--text-primary)' }}>
            {sub.plan_id === 'law_firm' ? users : '1 user'}
          </dd>
        </div>
        <div>
          <dt style={{ color: 'var(--text-muted)' }}>Price</dt>
          <dd className="font-medium" style={{ color: 'var(--text-primary)' }}>
            {priceNote}
          </dd>
        </div>
      </dl>
    </div>
  )
}
