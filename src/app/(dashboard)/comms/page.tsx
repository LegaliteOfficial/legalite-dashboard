/**
 * Client comms moved onto the Contacts page as a tab, so one nav entry
 * covers everything about the people a firm deals with. This keeps any
 * bookmarked or linked /comms URL working.
 */
import { Redirect } from '@/lib/router/navigation'

export default function CommsRedirectPage() {
  return <Redirect to="/contacts?tab=comms" />
}
