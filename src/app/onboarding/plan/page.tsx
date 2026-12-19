'use client'

/**
 * Plan step after registration.
 *
 * The new firm owner picks a Legalite plan. Every plan starts with a free
 * first month: the API records the plan and the trial dates, nothing is
 * charged and no card is asked for, and the owner goes on to the dashboard.
 * A firm that has already chosen is sent straight on.
 */

import { useEffect, useState } from 'react'
import { useRouter } from '@/lib/router/navigation'
import { useQuery } from '@apollo/client/react'
import { toast } from 'sonner'
import { ArrowRight } from '@phosphor-icons/react'
import { AuthGuard } from '@/components/shared/AuthGuard'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/shared/Spinner'
import { PlanPicker } from '@/components/subscription/PlanPicker'
import { CurrentFirmQueryDoc } from '@/lib/graphql/firms'
import { errorMessage } from '@/lib/errors'
import { DEV_BYPASS, hasPermission } from '@/lib/access'
import { useAuthStore } from '@/stores/auth.store'
import {
  formatGhs,
  formatLongDate,
  useChooseSubscriptionPlan,
  useFirmSubscription,
  useSubscriptionPlans,
} from '@/hooks/use-subscription'

function ChoosePlanContent() {
  const router = useRouter()
  const permissions = useAuthStore((s) => s.permissions)
  const canChoose = DEV_BYPASS || hasPermission(permissions ?? [], 'manage-account-info')
  const { plans, loading: plansLoading, error: plansError } = useSubscriptionPlans()
  const { subscription, loading: subLoading } = useFirmSubscription()
  const { data: firmData } = useQuery(CurrentFirmQueryDoc)
  const { choose, loading: choosing } = useChooseSubscriptionPlan()
  const [picked, setPicked] = useState<string | null>(null)

  // Sole practices default to the one-user plan, everyone else to Law firm.
  const firmType = firmData?.currentFirm?.firm_type
  const suggested = firmType ? (firmType === 'sole_practice' ? 'sole_practitioner' : 'law_firm') : null
  const selected = picked ?? suggested

  // Already chosen (for example a reload after choosing): go on to the app.
  useEffect(() => {
    if (subscription) router.replace('/dashboard')
  }, [subscription, router])

  const trialEnds = new Date()
  trialEnds.setMonth(trialEnds.getMonth() + 1)

  const start = async () => {
    if (!selected) return
    try {
      const sub = await choose(selected)
      toast.success(
        sub
          ? `${sub.plan_name} plan chosen. Your free month runs until ${formatLongDate(sub.trial_ends_at)}.`
          : 'Plan chosen.',
      )
      router.replace('/dashboard')
    } catch (err) {
      toast.error(errorMessage(err, 'The plan could not be saved. Please try again.'))
    }
  }

  const selectedPlan = plans.find((p) => p.id === selected)

  return (
    <div className="min-h-screen" style={{ background: 'var(--cream)' }}>
      <div className="mx-auto max-w-4xl px-6 py-12">
        <div className="mb-8">
          <div className="font-heading text-3xl font-extrabold" style={{ color: 'var(--gold-dark)', letterSpacing: '-0.5px' }}>
            LegaLite
          </div>
          <div className="mt-1 text-[11px] uppercase tracking-[2.5px]" style={{ color: 'var(--text-muted)' }}>
            Step 2 of 2
          </div>
        </div>

        <h1 className="font-heading text-3xl font-bold" style={{ color: 'var(--navy)' }}>
          Choose your plan
        </h1>
        <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
          Your first month is free on every plan. We will not ask for payment details now, and
          you can change plan at any time from Settings.
        </p>

        <div className="mt-8">
          {plansError ? (
            <div className="flex flex-col items-center gap-4 py-16 text-center">
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                The plans could not be loaded right now. You can choose a plan later from Settings.
              </p>
              <Button size="lg" onClick={() => router.replace('/dashboard')}>
                Continue to Legalite <ArrowRight size={14} />
              </Button>
            </div>
          ) : plansLoading || subLoading || subscription ? (
            <div className="flex items-center justify-center gap-2 py-16" style={{ color: 'var(--text-secondary)' }}>
              <Spinner size={16} /> <span className="text-sm">Loading plans…</span>
            </div>
          ) : !canChoose ? (
            <div className="space-y-4">
              <p className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                Your firm owner chooses the Legalite plan.
              </p>
              <Button size="lg" onClick={() => router.replace('/dashboard')}>
                Go to Legalite <ArrowRight size={14} />
              </Button>
            </div>
          ) : (
            <>
              <PlanPicker plans={plans} selectedId={selected} onSelect={setPicked} disabled={choosing} />

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                  {selectedPlan ? (
                    <>
                      Free until <strong>{formatLongDate(trialEnds.toISOString())}</strong>. After that,{' '}
                      {formatGhs(selectedPlan.founding_price_ghs)}
                      {selectedPlan.per_user ? ' per user' : ''} a month plus VAT.
                    </>
                  ) : (
                    'Pick a plan to continue.'
                  )}
                </p>
                <Button size="lg" onClick={start} disabled={!selected || choosing} className="sm:min-w-52">
                  {choosing ? (
                    <>
                      <Spinner size={14} /> Starting your free month…
                    </>
                  ) : (
                    <>
                      Start my free month <ArrowRight size={14} />
                    </>
                  )}
                </Button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default function ChoosePlanPage() {
  return (
    <AuthGuard>
      <ChoosePlanContent />
    </AuthGuard>
  )
}
