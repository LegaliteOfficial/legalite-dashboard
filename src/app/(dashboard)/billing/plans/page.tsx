'use client'

/**
 * Legalite plans for the firm's own subscription.
 *
 * Plans and prices come from the API (the December 2026 pricing). Picking a
 * plan here changes the firm's plan straight away; during the free trial
 * the trial dates stay as they are. No payment is taken yet.
 */

import { useState } from 'react'
import Link from '@/lib/router/link'
import { CaretDown } from '@phosphor-icons/react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { PageHeader } from '@/components/shared/PageHeader'
import { Spinner } from '@/components/shared/Spinner'
import { PlanPicker } from '@/components/subscription/PlanPicker'
import { TrialStatus } from '@/components/subscription/TrialStatus'
import { errorMessage } from '@/lib/errors'
import { DEV_BYPASS, hasPermission } from '@/lib/access'
import { useAuthStore } from '@/stores/auth.store'
import {
  useChooseSubscriptionPlan,
  useFirmSubscription,
  useSubscriptionPlans,
} from '@/hooks/use-subscription'

const faqs = [
  {
    question: 'How does the free month work?',
    answer:
      'Every plan starts with a free first month. We do not ask for payment details to start, and nothing is charged during the trial.',
  },
  {
    question: 'How is the Law firm plan charged?',
    answer:
      'Per user, per month: every person in the firm with a login counts as a user. Sole practitioner is a single user.',
  },
  {
    question: 'What is the founding member price?',
    answer:
      'The standard price with 35% off. Firms that join now keep it until the end of January 2028, after which the standard price applies.',
  },
  {
    question: 'Do prices include VAT?',
    answer: 'No. All prices are in Ghana cedis and exclude VAT.',
  },
  {
    question: 'Is there an onboarding fee?',
    answer:
      'Sole practitioners pay none. Law firms pay a one-off fee when they join: GHS 500 for up to 9 users, and GHS 1,000 to 1,500 for 10 or more, depending on how much data we move.',
  },
]

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <div className="border-b last:border-b-0" style={{ borderColor: 'var(--border-soft)' }}>
      <button onClick={() => setIsOpen(!isOpen)} className="w-full flex items-center justify-between py-4 text-left">
        <span className="text-[14px] font-medium" style={{ color: 'var(--text-primary)' }}>
          {question}
        </span>
        <CaretDown
          size={16}
          strokeWidth={1.75}
          style={{
            color: 'var(--text-muted)',
            transform: isOpen ? 'rotate(180deg)' : 'none',
            transition: 'transform 180ms ease',
          }}
        />
      </button>
      {isOpen && (
        <div className="pb-4 pr-8">
          <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {answer}
          </p>
        </div>
      )}
    </div>
  )
}

export default function PlansPage() {
  const permissions = useAuthStore((s) => s.permissions)
  const canChange = DEV_BYPASS || hasPermission(permissions ?? [], 'manage-account-info')
  const { plans, loading: plansLoading, error: plansError } = useSubscriptionPlans()
  const { subscription } = useFirmSubscription({ skip: !canChange })
  const { choose, loading: choosing } = useChooseSubscriptionPlan()
  const [picked, setPicked] = useState<string | null>(null)

  const currentPlanId = subscription?.plan_id ?? null
  const selected = picked ?? currentPlanId
  const selectedPlan = plans.find((p) => p.id === selected)
  const changed = !!selected && selected !== currentPlanId

  const save = async () => {
    if (!selected) return
    try {
      const sub = await choose(selected)
      setPicked(null)
      toast.success(
        subscription
          ? `Your firm is now on the ${sub?.plan_name ?? 'new'} plan.`
          : `${sub?.plan_name ?? 'Plan'} chosen. Your free month has started.`,
      )
    } catch (err) {
      toast.error(errorMessage(err, 'The plan could not be changed. Please try again.'))
    }
  }

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="px-6 py-5">
        <PageHeader
          title="Plans"
          description="Your firm's Legalite plan. Every plan starts with a free first month."
        />

        {subscription && (
          <Card padding="md" className="mt-7 max-w-4xl">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="font-heading text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                {subscription.plan_name} plan
              </h2>
              <Link href="/settings/account-info" className="text-[13px] font-medium hover:underline" style={{ color: 'var(--gold-dark)' }}>
                Account and payment info
              </Link>
            </div>
            <TrialStatus subscription={subscription} />
          </Card>
        )}

        <div className="mt-7 max-w-4xl">
          {plansError ? (
            <p className="py-16 text-center text-sm" style={{ color: 'var(--text-secondary)' }}>
              The plans could not be loaded right now. Please try again later.
            </p>
          ) : plansLoading ? (
            <div className="flex items-center justify-center gap-2 py-16" style={{ color: 'var(--text-secondary)' }}>
              <Spinner size={16} /> <span className="text-sm">Loading plans…</span>
            </div>
          ) : (
            <>
              <PlanPicker
                plans={plans}
                selectedId={selected}
                onSelect={setPicked}
                currentPlanId={currentPlanId}
                disabled={!canChange || choosing}
              />
              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-[13px]" style={{ color: 'var(--text-secondary)' }}>
                  {canChange
                    ? 'Changing plan does not restart or extend your free month.'
                    : 'Only people who manage the firm account can change the plan.'}
                </p>
                {canChange && (
                  <Button size="lg" onClick={save} disabled={!changed || choosing}>
                    {choosing ? (
                      <>
                        <Spinner size={14} /> Saving…
                      </>
                    ) : subscription ? (
                      `Switch to ${selectedPlan?.name ?? 'this plan'}`
                    ) : (
                      'Start my free month'
                    )}
                  </Button>
                )}
              </div>
            </>
          )}
        </div>

        <div className="mt-10 max-w-3xl">
          <h2 className="font-heading text-xl font-semibold tracking-tight mb-1" style={{ color: 'var(--text-primary)' }}>
            Frequently asked questions
          </h2>
          <p className="text-[13.5px] mb-5" style={{ color: 'var(--text-secondary)' }}>
            How Legalite plans and billing work.
          </p>
          <Card padding="none" className="px-5">
            {faqs.map((faq) => (
              <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
            ))}
          </Card>
        </div>
      </div>
    </div>
  )
}
