'use client'

import Link from '@/lib/router/link'
import { ArrowRight, Envelope } from '@phosphor-icons/react'
import type { CurrentFirmQuery } from '@/types/generated/graphql'
import { Spinner } from '@/components/shared/Spinner'
import { TrialStatus } from '@/components/subscription/TrialStatus'
import { useFirmSubscription } from '@/hooks/use-subscription'
import { BILLING_EMAIL } from '../_constants'

type Firm = NonNullable<CurrentFirmQuery['currentFirm']>

/**
 * The firm's Legalite plan and free trial (firm_subscriptions), with links
 * to change plan and to the billing team. Payment collection is not built
 * yet, so there is no card or payment method here.
 */
export function PlanSection({ firm }: { firm: Firm }) {
  const { subscription, loading } = useFirmSubscription()
  const planName = subscription?.plan_name ?? 'No plan chosen'
  const mailto =
    `mailto:${BILLING_EMAIL}?subject=${encodeURIComponent(`Billing question: ${firm.name}`)}` +
    `&body=${encodeURIComponent(`Hello Legalite team,\n\nFirm: ${firm.name}\nPlan: ${planName}\n\n`)}`

  return (
    <section
      className="rounded-2xl border overflow-hidden"
      style={{ background: 'var(--surface-card)', borderColor: 'var(--border)', boxShadow: '0 4px 24px rgba(13,27,42,0.05)' }}
    >
      <div className="flex flex-wrap items-center justify-between gap-4 p-5">
        <div className="min-w-0">
          <h2 className="font-heading text-base font-bold" style={{ color: 'var(--text-primary)' }}>
            Plan
          </h2>
          <p className="text-[13.5px] mt-0.5" style={{ color: 'var(--text-secondary)' }}>
            {loading && !subscription ? (
              'Loading plan…'
            ) : subscription ? (
              <>
                {firm.name} is on the <strong>{subscription.plan_name}</strong> plan.
              </>
            ) : (
              <>{firm.name} has not chosen a Legalite plan yet.</>
            )}
          </p>
        </div>
        <Link
          href={subscription ? '/billing/plans' : '/onboarding/plan'}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-md border px-3.5 py-2 text-[13px] font-semibold transition-colors hover:bg-black/[0.02]"
          style={{ borderColor: 'var(--border)', color: 'var(--text-primary)' }}
        >
          {subscription ? 'Change plan' : 'Choose a plan'} <ArrowRight size={13} />
        </Link>
      </div>
      {loading && !subscription ? (
        <div className="flex items-center gap-2 border-t px-5 py-4 text-[13px]" style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}>
          <Spinner size={14} /> Loading trial…
        </div>
      ) : subscription ? (
        <div className="border-t px-5 py-4" style={{ borderColor: 'var(--border)' }}>
          <TrialStatus subscription={subscription} />
        </div>
      ) : null}
      <div
        className="flex flex-wrap items-center justify-between gap-3 border-t px-5 py-4 text-[13px]"
        style={{ borderColor: 'var(--border)', color: 'var(--text-secondary)' }}
      >
        <span>Subscription payments and invoices are handled by the Legalite billing team.</span>
        <a href={mailto} className="inline-flex items-center gap-1.5 font-semibold hover:underline" style={{ color: 'var(--gold-dark)' }}>
          <Envelope size={14} /> {BILLING_EMAIL}
        </a>
      </div>
    </section>
  )
}
