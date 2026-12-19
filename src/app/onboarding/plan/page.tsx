'use client'

/**
 * Plan step after registration.
 *
 * The new firm owner picks a Legalite plan, then confirms it in a second
 * step that spells out what starts: nothing due today, the date the free
 * month ends and the price after it. Only after confirming does the API
 * record the plan and trial; nothing is charged and no card is asked for.
 * The confirmation then shows what started and opens the dashboard. A firm
 * that has already chosen is sent straight on.
 */

import { useEffect, useState } from 'react'
import { useRouter } from '@/lib/router/navigation'
import { useQuery } from '@apollo/client/react'
import { toast } from 'sonner'
import { ArrowRight, LockSimple, ShieldCheck, CalendarCheck } from '@phosphor-icons/react'
import { AuthGuard } from '@/components/shared/AuthGuard'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/shared/Spinner'
import { PlanOffer } from '@/components/subscription/PlanOffer'
import { ConfirmPlanDialog, type StartedTrial } from '@/components/subscription/ConfirmPlanDialog'
import type { SubscriptionPlan } from '@/components/subscription/PlanPicker'
import { CurrentFirmQueryDoc } from '@/lib/graphql/firms'
import { errorMessage } from '@/lib/errors'
import { DEV_BYPASS, hasPermission } from '@/lib/access'
import { useAuthStore } from '@/stores/auth.store'
import {
  useChooseSubscriptionPlan,
  useFirmSubscription,
  useSubscriptionPlans,
} from '@/hooks/use-subscription'

const ASSURANCES = [
  { icon: CalendarCheck, text: 'First month free on every plan' },
  { icon: LockSimple, text: 'No payment details today' },
  { icon: ShieldCheck, text: 'Change plan any time in Settings' },
]

function ChoosePlanContent() {
  const router = useRouter()
  const user = useAuthStore((s) => s.user)
  const membership = useAuthStore((s) => s.activeMembership)
  const logout = useAuthStore((s) => s.logout)
  const permissions = useAuthStore((s) => s.permissions)
  const canChoose = DEV_BYPASS || hasPermission(permissions ?? [], 'manage-account-info')
  const { plans, loading: plansLoading, error: plansError } = useSubscriptionPlans()
  const { subscription, loading: subLoading, refetch } = useFirmSubscription()
  const { data: firmData } = useQuery(CurrentFirmQueryDoc)
  const { choose, loading: choosing } = useChooseSubscriptionPlan()

  // The plan being confirmed, and what started once it is confirmed.
  const [pending, setPending] = useState<SubscriptionPlan | null>(null)
  const [started, setStarted] = useState<StartedTrial | null>(null)

  // Sole practices are pointed at the one-user plan, everyone else at Law firm.
  const firmType = firmData?.currentFirm?.firm_type
  const recommendedId = firmType === 'sole_practice' ? 'sole_practitioner' : 'law_firm'

  // Already chosen (for example a reload after choosing): go on to the app.
  // Not while confirming, so the owner sees what started before leaving.
  useEffect(() => {
    if (subscription && !pending && !started && !choosing) router.replace('/dashboard')
  }, [subscription, pending, started, choosing, router])

  const confirm = async () => {
    if (!pending) return
    try {
      const sub = await choose(pending.id)
      setStarted({
        planName: sub?.plan_name ?? pending.name,
        trialEndsAt: sub?.trial_ends_at ?? null,
        monthlyAmountGhs: sub?.monthly_amount_ghs ?? null,
        billableUsers: sub?.billable_users ?? null,
      })
    } catch (err) {
      toast.error(errorMessage(err, 'Your plan could not be started. Please try again.'))
      setPending(null)
    }
  }

  const openDashboard = async () => {
    // The dashboard's plan gate reads this, so make sure it is fresh first.
    await refetch().catch(() => undefined)
    router.replace('/dashboard')
  }

  const signOut = () => {
    logout()
    router.replace('/login')
  }

  const ordered = [...plans].sort((a, b) => a.founding_price_ghs - b.founding_price_ghs)
  const waiting = plansLoading || subLoading || (!!subscription && !pending && !started)

  return (
    <div className="min-h-screen" style={{ background: 'var(--cream)' }}>
      <header className="border-b bg-white" style={{ borderColor: 'var(--border-soft)' }}>
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <div className="flex items-baseline gap-3">
            <span className="font-heading text-2xl font-extrabold" style={{ color: 'var(--gold-dark)', letterSpacing: '-0.5px' }}>
              LegaLite
            </span>
            <span className="hidden text-[11px] uppercase tracking-[2.5px] sm:inline" style={{ color: 'var(--text-muted)' }}>
              Step 2 of 2
            </span>
          </div>
          <div className="flex items-center gap-4 text-[13px]">
            {user?.email && (
              <span className="hidden sm:inline" style={{ color: 'var(--text-secondary)' }}>
                {user.email}
              </span>
            )}
            <button type="button" onClick={signOut} className="font-medium hover:underline" style={{ color: 'var(--navy)' }}>
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="font-heading text-3xl font-bold sm:text-[34px]" style={{ color: 'var(--navy)' }}>
            Choose a plan for {membership?.firm_name || 'your firm'}
          </h1>
          <p className="mt-3 text-[14.5px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Every plan starts with a free month. You will confirm the details before anything starts,
            and nothing is charged automatically when the month ends.
          </p>
          <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2">
            {ASSURANCES.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-1.5 text-[12.5px] font-medium" style={{ color: 'var(--text-secondary)' }}>
                <Icon size={15} style={{ color: 'var(--gold)' }} />
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12">
          {plansError ? (
            <div className="flex flex-col items-center gap-4 py-16 text-center">
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                The plans could not be loaded right now. You can choose a plan later from Settings.
              </p>
              <Button size="lg" onClick={() => router.replace('/dashboard')}>
                Continue to Legalite <ArrowRight size={14} />
              </Button>
            </div>
          ) : waiting ? (
            <div className="flex items-center justify-center gap-2 py-24" style={{ color: 'var(--text-secondary)' }}>
              <Spinner size={16} /> <span className="text-sm">Loading plans…</span>
            </div>
          ) : !canChoose ? (
            <div className="flex flex-col items-center gap-4 py-16 text-center">
              <p className="text-[14px]" style={{ color: 'var(--text-secondary)' }}>
                Your firm owner chooses the Legalite plan.
              </p>
              <Button size="lg" onClick={() => router.replace('/dashboard')}>
                Go to Legalite <ArrowRight size={14} />
              </Button>
            </div>
          ) : (
            <div className="mx-auto grid max-w-4xl grid-cols-1 gap-6 md:grid-cols-2">
              {ordered.map((plan) => (
                <PlanOffer
                  key={plan.id}
                  plan={plan}
                  recommended={plan.id === recommendedId}
                  disabled={choosing}
                  onChoose={() => setPending(plan)}
                />
              ))}
            </div>
          )}
        </div>

        <p className="mt-10 text-center text-[13px]" style={{ color: 'var(--text-secondary)' }}>
          Chambers or a larger firm with special terms?{' '}
          <a href="https://legalite.io/contact-us" className="font-medium hover:underline" style={{ color: 'var(--gold-dark)' }}>
            Talk to us
          </a>
        </p>
      </main>

      <ConfirmPlanDialog
        plan={pending}
        firmName={membership?.firm_name}
        email={user?.email}
        busy={choosing}
        started={started}
        onConfirm={confirm}
        onCancel={() => setPending(null)}
        onOpenDashboard={openDashboard}
      />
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
