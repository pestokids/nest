import { Link, useRouterState } from '@tanstack/react-router'
import { shownSections } from '../lib/nav'
import { RAISE_TABS } from './raiseTabs'
import { ViewSkeleton } from './system/Skeleton'
import { IconButton, SubTabs, Tabs, type TabItem } from './ui'
import { Wordmark } from './Wordmark'

const SECTIONS: TabItem[] = shownSections().map((s) => ({ ...s, live: false }))

/**
 * The app's frame while the session is checked, for someone who was signed in
 * last time: the real top bar and tabs, and the view's skeleton where its data
 * goes. Nothing here is private, and the tabs already work.
 */
export function BootShell() {
  const raise = useRouterState({ select: (s) => /^\/raise(\/|$)/.test(s.location.pathname) })
  return (
    <div className="app-loading" aria-busy="true">
      <header className="topbar">
        <div className="page topbar__inner">
          <Link to="/" className="topbar__brand" aria-label="Nest home">
            <Wordmark />
          </Link>
          <div className="topbar__tabs">
            <Tabs items={SECTIONS} label="Sections" />
          </div>
          <span className="topbar__spacer" />
          <span className="topbar__search">
            <IconButton icon="search" label="Search" disabled />
          </span>
          <span className="sk" style={{ width: 44, height: 44, borderRadius: 22 }} />
        </div>
      </header>
      <div className="app-main">
        {raise ? (
          <div className="page raise">
            <header className="raise-head">
              <div className="raise-head__title">
                <div className="eyebrow-mono">Pre-seed</div>
                <h1>Raise</h1>
              </div>
            </header>
            <SubTabs items={RAISE_TABS} label="Raise views" />
            <div className="raise-view">
              <ViewSkeleton />
            </div>
          </div>
        ) : null}
      </div>
    </div>
  )
}
