// Route table. Each page is code-split; paths mirror the former Next.js app directory.
import { lazy, Suspense } from 'react'
import { Navigate, Outlet, type RouteObject } from 'react-router-dom'
import DashboardLayout from './app/(dashboard)/layout'
import TasksLayout from './app/(dashboard)/tasks/layout'
import NotFound from './app/not-found'
import { PageLoader } from '@/components/shared/PageLoader'

const P__auth__accept_invite = lazy(() => import('./app/(auth)/accept-invite/page'))
const P__auth__forgot_password = lazy(() => import('./app/(auth)/forgot-password/page'))
const P__auth__login = lazy(() => import('./app/(auth)/login/page'))
const P__auth__reset_password = lazy(() => import('./app/(auth)/reset-password/page'))
const P__auth__signup = lazy(() => import('./app/(auth)/signup/page'))
const P__dashboard__ai = lazy(() => import('./app/(dashboard)/ai/page'))
const P__dashboard__billing = lazy(() => import('./app/(dashboard)/billing/page'))
const P__dashboard__billing_plans = lazy(() => import('./app/(dashboard)/billing/plans/page'))
const P__dashboard__billing_statements = lazy(() => import('./app/(dashboard)/billing/statements/page'))
const P__dashboard__calendar = lazy(() => import('./app/(dashboard)/calendar/page'))
const P__dashboard__calendar_feeds = lazy(() => import('./app/(dashboard)/calendar/feeds/page'))
const P__dashboard__cases = lazy(() => import('./app/(dashboard)/cases/page'))
const P__dashboard__cases__id_ = lazy(() => import('./app/(dashboard)/cases/[id]/page'))
const P__dashboard__cases__id__edit = lazy(() => import('./app/(dashboard)/cases/[id]/edit/page'))
const P__dashboard__cases_new = lazy(() => import('./app/(dashboard)/cases/new/page'))
const P__dashboard__clients = lazy(() => import('./app/(dashboard)/clients/page'))
const P__dashboard__clients__id_ = lazy(() => import('./app/(dashboard)/clients/[id]/page'))
const P__dashboard__comms = lazy(() => import('./app/(dashboard)/comms/page'))
const P__dashboard__contacts = lazy(() => import('./app/(dashboard)/contacts/page'))
const P__dashboard__contacts__id_ = lazy(() => import('./app/(dashboard)/contacts/[id]/page'))
const P__dashboard__contacts_new = lazy(() => import('./app/(dashboard)/contacts/new/page'))
const P__dashboard__dashboard = lazy(() => import('./app/(dashboard)/dashboard/page'))
const P__dashboard__deadline = lazy(() => import('./app/(dashboard)/deadline/page'))
const P__dashboard__documents = lazy(() => import('./app/(dashboard)/documents/page'))
const P__dashboard__documents__id_ = lazy(() => import('./app/(dashboard)/documents/[id]/page'))
const P__dashboard__documents_archive__id_ = lazy(() => import('./app/(dashboard)/documents/archive/[id]/page'))
const P__dashboard__firm_billing = lazy(() => import('./app/(dashboard)/firm/billing/page'))
const P__dashboard__firm_calendar = lazy(() => import('./app/(dashboard)/firm/calendar/page'))
const P__dashboard__firm_settings = lazy(() => import('./app/(dashboard)/firm/settings/page'))
const P__dashboard__performance = lazy(() => import('./app/(dashboard)/performance/page'))
const P__dashboard__settings = lazy(() => import('./app/(dashboard)/settings/page'))
const P__dashboard__settings_account = lazy(() => import('./app/(dashboard)/settings/account/page'))
const P__dashboard__settings_account_info = lazy(() => import('./app/(dashboard)/settings/account-info/page'))
const P__dashboard__settings_ai = lazy(() => import('./app/(dashboard)/settings/ai/page'))
const P__dashboard__settings_custom_fields = lazy(() => import('./app/(dashboard)/settings/custom-fields/page'))
const P__dashboard__settings_license_attribution = lazy(() => import('./app/(dashboard)/settings/license-attribution/page'))
const P__dashboard__settings_members = lazy(() => import('./app/(dashboard)/settings/members/page'))
const P__dashboard__settings_portal = lazy(() => import('./app/(dashboard)/settings/portal/page'))
const P__dashboard__settings_practice_areas = lazy(() => import('./app/(dashboard)/settings/practice-areas/page'))
const P__dashboard__settings_recovery_bin = lazy(() => import('./app/(dashboard)/settings/recovery-bin/page'))
const P__dashboard__settings_roles = lazy(() => import('./app/(dashboard)/settings/roles/page'))
const P__dashboard__settings_roles__id_ = lazy(() => import('./app/(dashboard)/settings/roles/[id]/page'))
const P__dashboard__settings_roles_new = lazy(() => import('./app/(dashboard)/settings/roles/new/page'))
const P__dashboard__settings_snippets = lazy(() => import('./app/(dashboard)/settings/snippets/page'))
const P__dashboard__settings_templates = lazy(() => import('./app/(dashboard)/settings/templates/page'))
const P__dashboard__settings_transfer_ownership = lazy(() => import('./app/(dashboard)/settings/transfer-ownership/page'))
const P__dashboard__settings_workflows = lazy(() => import('./app/(dashboard)/settings/workflows/page'))
const P__dashboard__tasks = lazy(() => import('./app/(dashboard)/tasks/page'))
const P_auth_callback = lazy(() => import('./app/auth/callback/page'))
const P_auth_complete = lazy(() => import('./app/auth/complete/page'))
const P_legal_docs_upload = lazy(() => import('./app/legal-docs-upload/page'))
const P_onboarding_plan = lazy(() => import('./app/onboarding/plan/page'))

function Lazy() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Outlet />
    </Suspense>
  )
}

function DashboardShell() {
  return (
    <DashboardLayout>
      <Suspense fallback={<PageLoader />}>
        <Outlet />
      </Suspense>
    </DashboardLayout>
  )
}

function TasksShell() {
  return (
    <TasksLayout>
      <Outlet />
    </TasksLayout>
  )
}

export const routes: RouteObject[] = [
  { path: '/', element: <Navigate to="/dashboard" replace /> },
  {
    element: <Lazy />,
    children: [
      { path: 'accept-invite', element: <P__auth__accept_invite /> },
      { path: 'forgot-password', element: <P__auth__forgot_password /> },
      { path: 'login', element: <P__auth__login /> },
      { path: 'reset-password', element: <P__auth__reset_password /> },
      { path: 'signup', element: <P__auth__signup /> },
      { path: 'auth/callback', element: <P_auth_callback /> },
      { path: 'auth/complete', element: <P_auth_complete /> },
      { path: 'legal-docs-upload', element: <P_legal_docs_upload /> },
      { path: 'onboarding/plan', element: <P_onboarding_plan /> },
    ],
  },
  {
    element: <DashboardShell />,
    children: [
      { path: 'ai', element: <P__dashboard__ai /> },
      { path: 'billing', element: <P__dashboard__billing /> },
      { path: 'billing/plans', element: <P__dashboard__billing_plans /> },
      { path: 'billing/statements', element: <P__dashboard__billing_statements /> },
      { path: 'calendar', element: <P__dashboard__calendar /> },
      { path: 'calendar/feeds', element: <P__dashboard__calendar_feeds /> },
      { path: 'cases', element: <P__dashboard__cases /> },
      { path: 'cases/:id', element: <P__dashboard__cases__id_ /> },
      { path: 'cases/:id/edit', element: <P__dashboard__cases__id__edit /> },
      { path: 'cases/new', element: <P__dashboard__cases_new /> },
      { path: 'clients', element: <P__dashboard__clients /> },
      { path: 'clients/:id', element: <P__dashboard__clients__id_ /> },
      { path: 'comms', element: <P__dashboard__comms /> },
      { path: 'contacts', element: <P__dashboard__contacts /> },
      { path: 'contacts/:id', element: <P__dashboard__contacts__id_ /> },
      { path: 'contacts/new', element: <P__dashboard__contacts_new /> },
      { path: 'dashboard', element: <P__dashboard__dashboard /> },
      { path: 'deadline', element: <P__dashboard__deadline /> },
      { path: 'documents', element: <P__dashboard__documents /> },
      { path: 'documents/:id', element: <P__dashboard__documents__id_ /> },
      { path: 'documents/archive/:id', element: <P__dashboard__documents_archive__id_ /> },
      { path: 'firm/billing', element: <P__dashboard__firm_billing /> },
      { path: 'firm/calendar', element: <P__dashboard__firm_calendar /> },
      { path: 'firm/settings', element: <P__dashboard__firm_settings /> },
      { path: 'performance', element: <P__dashboard__performance /> },
      { path: 'settings', element: <P__dashboard__settings /> },
      { path: 'settings/account', element: <P__dashboard__settings_account /> },
      { path: 'settings/account-info', element: <P__dashboard__settings_account_info /> },
      { path: 'settings/ai', element: <P__dashboard__settings_ai /> },
      { path: 'settings/custom-fields', element: <P__dashboard__settings_custom_fields /> },
      { path: 'settings/license-attribution', element: <P__dashboard__settings_license_attribution /> },
      { path: 'settings/members', element: <P__dashboard__settings_members /> },
      { path: 'settings/portal', element: <P__dashboard__settings_portal /> },
      { path: 'settings/practice-areas', element: <P__dashboard__settings_practice_areas /> },
      { path: 'settings/recovery-bin', element: <P__dashboard__settings_recovery_bin /> },
      { path: 'settings/roles', element: <P__dashboard__settings_roles /> },
      { path: 'settings/roles/:id', element: <P__dashboard__settings_roles__id_ /> },
      { path: 'settings/roles/new', element: <P__dashboard__settings_roles_new /> },
      { path: 'settings/snippets', element: <P__dashboard__settings_snippets /> },
      { path: 'settings/templates', element: <P__dashboard__settings_templates /> },
      { path: 'settings/transfer-ownership', element: <P__dashboard__settings_transfer_ownership /> },
      { path: 'settings/workflows', element: <P__dashboard__settings_workflows /> },
      { element: <TasksShell />, children: [{ path: 'tasks', element: <P__dashboard__tasks /> }] },
      { path: '*', element: <NotFound /> },
    ],
  },
]
