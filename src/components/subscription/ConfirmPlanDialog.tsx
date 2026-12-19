'use client'

import { useState } from 'react'
import { ArrowRight, CheckCircle } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog'
import { Spinner } from '@/components/shared/Spinner'
import { formatGhs, formatLongDate } from '@/hooks/use-subscription'
import type { SubscriptionPlan } from '@/components/subscription/PlanPicker'

export interface StartedTrial {
  planName: string
  trialEndsAt: string | null
  monthlyAmountGhs: number | null
  billableUsers: number | null
}

/**
 * Second step of choosing a plan: the firm owner checks what starts and
 * confirms it, then sees what started and opens the dashboard.
 *
 * It cannot be dismissed by a click outside. While the plan is being saved,
 * and once it has started, the only way out is the button, so nobody leaves
 * without knowing whether their free month began.
 */
export function ConfirmPlanDialog({
  plan,
  firmName,
  email,
  busy,
  started,
  onConfirm,
  onCancel,
  onOpenDashboard,
}: {
  plan: SubscriptionPlan | null
  firmName?: string | null
  email?: string | null
  busy: boolean
  started: StartedTrial | null
  onConfirm: () => void
  onCancel: () => void
  onOpenDashboard: () => void
}) {
  const [opening, setOpening] = useState(false)
  const locked = busy || !!started

  const expectedEnd = new Date()
  expectedEnd.setMonth(expectedEnd.getMonth() + 1)
  const freeUntil = formatLongDate(started?.trialEndsAt ?? expectedEnd.toISOString())

  const unit = plan?.per_user ? ' per user a month' : ' a month'
  const rows: { label: string; value: string; note?: string }[] = plan
    ? [
        { label: 'Plan', value: started?.planName ?? plan.name },
        ...(firmName ? [{ label: 'Firm', value: firmName }] : []),
        { label: 'Due today', value: 'GHS 0.00' },
        { label: 'Free until', value: freeUntil },
        {
          label: 'Then',
          value: `${formatGhs(plan.founding_price_ghs)}${unit}`,
          note: `Founding member price. Standard ${formatGhs(plan.standard_price_ghs)}. Excludes VAT.`,
        },
        ...(started?.monthlyAmountGhs != null && plan.per_user
          ? [
              {
                label: 'Your firm today',
                value: `${formatGhs(started.monthlyAmountGhs)} a month`,
                note: `${started.billableUsers ?? 1} ${started.billableUsers === 1 ? 'user' : 'users'} with a login`,
              },
            ]
          : []),
        { label: 'Payment details', value: 'Not needed' },
      ]
    : []

  return (
    <Dialog
      open={!!plan}
      disablePointerDismissal
      onOpenChange={(open) => {
        if (!open && !locked) onCancel()
      }}
    >
      <DialogContent showCloseButton={false} className="gap-0 p-0 sm:max-w-[440px]">
        <div className="px-7 pt-7">
          {started && (
            <span
              className="mb-4 flex h-11 w-11 items-center justify-center rounded-full"
              style={{ background: 'var(--gold-muted)' }}
            >
              <CheckCircle size={24} weight="fill" style={{ color: 'var(--gold)' }} />
            </span>
          )}
          <div className="text-[10.5px] font-semibold uppercase tracking-[2px]" style={{ color: 'var(--gold-dark)' }}>
            {started ? 'Free month started' : 'Confirm your plan'}
          </div>
          <DialogTitle className="mt-2 text-xl font-semibold leading-snug" style={{ color: 'var(--navy)' }}>
            {started
              ? `Your free month of ${started.planName} has started`
              : `Start your free month of ${plan?.name ?? ''}?`}
          </DialogTitle>
          <DialogDescription className="mt-2 text-[13.5px] leading-relaxed">
            {started
              ? email
                ? `Everything is ready. Your plan details are also in Settings, under Account. Signed in as ${email}.`
                : 'Everything is ready. Your plan details are also in Settings, under Account.'
              : 'Check the details below, then confirm. Nothing is charged today and we will not ask for payment details.'}
          </DialogDescription>
        </div>

        <dl
          className="mx-7 mt-6 divide-y overflow-hidden rounded-lg border text-[13.5px]"
          style={{ borderColor: 'var(--border-soft)', background: 'var(--surface-card)' }}
        >
          {rows.map((r) => (
            <div
              key={r.label}
              className="flex items-start justify-between gap-4 px-4 py-3"
              style={{ borderColor: 'var(--border-soft)' }}
            >
              <dt style={{ color: 'var(--text-secondary)' }}>{r.label}</dt>
              <dd className="text-right">
                <div className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {r.value}
                </div>
                {r.note && (
                  <div className="mt-0.5 text-[11.5px]" style={{ color: 'var(--text-muted)' }}>
                    {r.note}
                  </div>
                )}
              </dd>
            </div>
          ))}
        </dl>

        {!started && (
          <p className="mx-7 mt-4 text-[12.5px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            Nothing is charged automatically. When your free month ends, you decide whether to keep the
            plan. You can change plan at any time from Settings.
          </p>
        )}

        <div
          className="mt-7 flex flex-col-reverse gap-2.5 border-t px-7 py-5 sm:flex-row sm:justify-end"
          style={{ borderColor: 'var(--border-soft)', background: 'var(--cream)' }}
        >
          {started ? (
            <Button
              size="lg"
              autoFocus
              disabled={opening}
              onClick={() => {
                setOpening(true)
                onOpenDashboard()
              }}
              className="sm:min-w-48"
            >
              {opening ? (
                <>
                  <Spinner size={14} /> Opening…
                </>
              ) : (
                <>
                  Go to my dashboard <ArrowRight size={14} />
                </>
              )}
            </Button>
          ) : (
            <>
              <Button size="lg" variant="outline" onClick={onCancel} disabled={busy}>
                Back to plans
              </Button>
              <Button size="lg" autoFocus onClick={onConfirm} disabled={busy} className="sm:min-w-44">
                {busy ? (
                  <>
                    <Spinner size={14} /> Starting…
                  </>
                ) : (
                  'Confirm free month'
                )}
              </Button>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
