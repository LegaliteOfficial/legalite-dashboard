/**
 * Firm subscription: the firm's own Legalite plan and free trial.
 *
 * Not to be confused with client billing (./invoices). Plans and prices come
 * from the API (`subscriptionPlans`), so the plan step after registration,
 * the plans page and settings all show the same figures.
 */

import { graphql } from '@/types/generated'

export const SubscriptionPlansQueryDoc = graphql(/* GraphQL */ `
  query SubscriptionPlans {
    subscriptionPlans {
      id
      name
      description
      standard_price_ghs
      founding_price_ghs
      per_user
      max_users
      ai_credits_per_user
    }
  }
`)

export const FirmSubscriptionQueryDoc = graphql(/* GraphQL */ `
  query FirmSubscription {
    firmSubscription {
      firm_id
      plan_id
      plan_name
      status
      price_tier
      founding_price_ends_on
      trial_started_at
      trial_ends_at
      trial_days_left
      billable_users
      monthly_amount_ghs
      payment_provider
    }
  }
`)

export const ChooseSubscriptionPlanMutationDoc = graphql(/* GraphQL */ `
  mutation ChooseSubscriptionPlan($input: ChooseSubscriptionPlanInput!) {
    chooseSubscriptionPlan(input: $input) {
      firm_id
      plan_id
      plan_name
      status
      price_tier
      founding_price_ends_on
      trial_started_at
      trial_ends_at
      trial_days_left
      billable_users
      monthly_amount_ghs
      payment_provider
    }
  }
`)
