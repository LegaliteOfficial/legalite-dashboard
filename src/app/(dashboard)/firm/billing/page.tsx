import { Redirect } from '@/lib/router/navigation'

/** The firm subscription lives on Account and payment info. */
export default function FirmBillingPage() {
  return <Redirect to="/settings/account-info" />
}
