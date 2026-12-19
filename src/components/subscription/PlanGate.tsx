'use client'

/**
 * Sends a firm that has not chosen a Legalite plan to the plan step.
 *
 * Mounted once in the dashboard layout. Only members who can choose the plan
 * (manage-account-info) are sent; everyone else keeps working and the owner
 * is asked instead. When the plan query fails (for example an API that does
 * not offer plans yet), nobody is redirected, so the app never gets stuck.
 */

import { useEffect } from 'react'
import { useQuery } from '@apollo/client/react'
import { useRouter } from '@/lib/router/navigation'
import { FirmSubscriptionQueryDoc } from '@/lib/graphql/subscriptions'
import { DEV_BYPASS, hasPermission } from '@/lib/access'
import { useAuthStore } from '@/stores/auth.store'

export const PLAN_STEP_PATH = '/onboarding/plan'

export interface PlanGateState {
  canChoose: boolean
  loading: boolean
  failed: boolean
  /** True once the query answered and the firm has a plan. */
  hasPlan: boolean
}

/** Whether to send the member to the plan step. */
export function shouldChoosePlan(state: PlanGateState): boolean {
  return state.canChoose && !state.loading && !state.failed && !state.hasPlan
}

export function PlanGate() {
  const firmId = useAuthStore((s) => s.activeMembership?.firm_id ?? null)
  if (DEV_BYPASS || !firmId) return null
  // Keyed by firm so switching firms checks the new firm's plan.
  return <PlanGateInner key={firmId} />
}

function PlanGateInner() {
  const router = useRouter()
  const permissions = useAuthStore((s) => s.permissions)
  const canChoose = hasPermission(permissions ?? [], 'manage-account-info')
  const { data, loading, error } = useQuery(FirmSubscriptionQueryDoc, {
    skip: !canChoose,
    fetchPolicy: 'cache-and-network',
  })

  const redirect = shouldChoosePlan({
    canChoose,
    loading: loading || data === undefined,
    failed: Boolean(error),
    hasPlan: Boolean(data?.firmSubscription),
  })

  useEffect(() => {
    if (redirect) router.replace(PLAN_STEP_PATH)
  }, [redirect, router])

  return null
}
