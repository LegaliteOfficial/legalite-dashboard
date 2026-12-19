'use client'

import { useMutation, useQuery } from '@apollo/client/react'
import {
  ChooseSubscriptionPlanMutationDoc,
  FirmSubscriptionQueryDoc,
  SubscriptionPlansQueryDoc,
} from '@/lib/graphql/subscriptions'

/** The Legalite plans a firm can choose (sole practitioner, law firm). */
export function useSubscriptionPlans() {
  const { data, loading, error } = useQuery(SubscriptionPlansQueryDoc)
  return { plans: data?.subscriptionPlans ?? [], loading, error }
}

/** The active firm's Legalite plan and trial; null until a plan is chosen. */
export function useFirmSubscription(options: { skip?: boolean } = {}) {
  const { data, loading, error, refetch } = useQuery(FirmSubscriptionQueryDoc, {
    skip: options.skip,
    fetchPolicy: 'cache-and-network',
  })
  return { subscription: data?.firmSubscription ?? null, loading, error, refetch }
}

/**
 * Chooses the firm's plan. The first choice starts the free trial; later
 * choices change the plan and keep the trial dates. Nothing is charged.
 */
export function useChooseSubscriptionPlan() {
  const [mutate, { loading }] = useMutation(ChooseSubscriptionPlanMutationDoc, {
    refetchQueries: [FirmSubscriptionQueryDoc],
  })
  const choose = async (planId: string) => {
    const res = await mutate({ variables: { input: { plan_id: planId } } })
    return res.data?.chooseSubscriptionPlan ?? null
  }
  return { choose, loading }
}

export function formatGhs(amount: number): string {
  return `GHS ${amount.toLocaleString('en-GH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`
}

/** "31 January 2028" style date for trial and price end dates. */
export function formatLongDate(value: string | null | undefined): string {
  if (!value) return ''
  const d = new Date(value.length === 10 ? `${value}T00:00:00` : value)
  return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}
