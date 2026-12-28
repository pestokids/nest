import type { TabItem } from './ui'

/** Raise's sub-tabs. Shared with BootShell, which draws them before the data is in. */
export const RAISE_TABS: TabItem[] = [
  { to: '/raise/today', label: 'Today' },
  { to: '/raise/pipeline', label: 'Pipeline' },
  { to: '/raise/investors', label: 'Investors' },
  { to: '/raise/rolodex', label: 'Rolodex' }, // Rolodex: people and firms from the fundraising research
  { to: '/raise/materials', label: 'Materials' },
  { to: '/raise/qanda', label: 'Q&A' },
  { to: '/raise/close', label: 'Close' },
  { to: '/raise/plan', label: 'Plan' },
  { to: '/raise/advisor', label: 'Advisor' }, // PST-307
  { to: '/raise/settings', label: 'Settings' },
]
