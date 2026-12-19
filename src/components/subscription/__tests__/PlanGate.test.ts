import { describe, expect, it } from 'vitest'
import { shouldChoosePlan, type PlanGateState } from '../PlanGate'

const base: PlanGateState = { canChoose: true, loading: false, failed: false, hasPlan: false }

describe('shouldChoosePlan', () => {
  it('sends an owner whose firm has no plan to the plan step', () => {
    expect(shouldChoosePlan(base)).toBe(true)
  })

  it('leaves a firm that already has a plan alone', () => {
    expect(shouldChoosePlan({ ...base, hasPlan: true })).toBe(false)
  })

  it('never sends members who cannot choose the plan', () => {
    expect(shouldChoosePlan({ ...base, canChoose: false })).toBe(false)
  })

  it('waits for the answer before deciding', () => {
    expect(shouldChoosePlan({ ...base, loading: true })).toBe(false)
  })

  it('does not redirect when the plan cannot be read', () => {
    expect(shouldChoosePlan({ ...base, failed: true })).toBe(false)
  })
})
