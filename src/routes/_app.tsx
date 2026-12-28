import { createFileRoute } from '@tanstack/react-router'
import { lazy, Suspense, useEffect } from 'react'
import { AppShell } from '../components/AppShell'
import { AuthGate } from '../components/AuthGate'
import { ConvexData } from '../components/ConvexData'
import { ConvexMaterials } from '../components/materials/data'
import { DraftsProvider } from '../components/drafts/data'
import { DecisionsProvider } from '../components/decisions/data' // PST-293
import { IntroducersProvider } from '../components/introducers/data' // PST-294
import { RaceProvider } from '../components/race/data' // PST-295
import { InboxProvider } from '../components/inbox/data' // PST-297
import { AdvisorProvider } from '../components/advisor/data' // PST-307
import { OpenToasts } from '../components/materials/Opens'
import { ConvexSounds } from '../components/session'
import { installSound } from '../lib/sound'

// `?preview` renders without signing in (see src/preview/Preview.tsx), with the fake fixture only.
// On in local dev, and on Vercel preview builds where VITE_PREVIEW_MODE=1. Never in production.
const PREVIEW_ON = import.meta.env.DEV || import.meta.env.VITE_PREVIEW_MODE === '1'
const Preview = PREVIEW_ON ? lazy(() => import('../preview/Preview').then((m) => ({ default: m.Preview }))) : null

function isPreview() {
  if (!Preview) return false
  if (new URLSearchParams(location.search).has('preview')) sessionStorage.setItem('nest_preview', '1')
  return sessionStorage.getItem('nest_preview') === '1'
}

/** Everything behind sign-in. Client-rendered only: nothing private is rendered on the server. */
export const Route = createFileRoute('/_app')({
  ssr: false,
  // The server sends the same empty shell to everyone, so the CDN keeps a copy near the
  // visitor. Each deploy starts a fresh cache, and the browser still checks every time.
  headers: () => ({ 'Cache-Control': 'public, max-age=0, s-maxage=86400, stale-while-revalidate=604800' }),
  component: AppLayout,
})

function AppLayout() {
  useEffect(() => installSound(), [])
  if (Preview && isPreview())
    return (
      <Suspense fallback={null}>
        <Preview />
      </Suspense>
    )
  return (
    <AuthGate>
      <ConvexSounds>
        <ConvexData>
          <ConvexMaterials>
            {/* PST-294 */}
            <IntroducersProvider>
              <DraftsProvider>
                <DecisionsProvider>
                  {/* PST-295 */}
                  <RaceProvider>
                    {/* PST-297 */}
                    <InboxProvider>
                      {/* PST-307 */}
                      <AdvisorProvider>
                        <AppShell>
                          <OpenToasts />
                        </AppShell>
                      </AdvisorProvider>
                    </InboxProvider>
                  </RaceProvider>
                </DecisionsProvider>
              </DraftsProvider>
            </IntroducersProvider>
          </ConvexMaterials>
        </ConvexData>
      </ConvexSounds>
    </AuthGate>
  )
}
