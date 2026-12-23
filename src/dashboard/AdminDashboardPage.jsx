import { Link } from 'react-router-dom'
import AdminDashboardSidebar from './AdminDashboardSidebar.jsx'
import useAdminQueue from './useAdminQueue.js'

const metrics = [
  {
    id: 'verified-deals',
    title: 'Live listings (Pakistan)',
    value: '14,820',
    note: '+412 this week',
    noteClass: 'text-emerald-700',
  },
  {
    title: 'Pending photo & phone check',
    note: 'Avg review: 45 mins',
    noteClass: 'text-[#434655]',
    pending: true,
  },
  {
    id: 'agent-leads',
    title: 'Agent leads sent (7d)',
    value: '3,890',
    note: '72% WhatsApp · 28% Call',
    noteClass: 'text-emerald-700',
  },
  {
    title: 'Needs fixes / resubmitted',
    value: '18',
    note: 'Awaiting owner photo',
    noteClass: 'text-[#434655]',
  },
]

export default function AdminDashboardPage() {
  const { queue, pendingCount, updateProperty } = useAdminQueue()

  return (
    <main className="flex min-h-screen flex-col bg-[#faf8ff] text-[#1a1b23] min-[720px]:flex-row">
      <AdminDashboardSidebar activePage="overview" pendingCount={pendingCount} />

      <div className="min-w-0 flex-1 px-4 py-5 sm:px-5 min-[720px]:px-6 min-[720px]:py-6 lg:px-7">
        <div className="mx-auto max-w-[1440px]">
          <header id="overview" className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e0e1f4] pb-4">
            <div className="min-w-0">
              <h1 className="text-[25px] font-semibold leading-tight tracking-tight sm:text-[30px]">Pakistan listing verification</h1>
              <p className="mt-1 text-[10px] leading-4 text-[#434655]">
                Photo &amp; email verification across Lahore, Islamabad, Karachi, and Rawalpindi.
              </p>
            </div>
            <Link to="/post-property" className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded bg-[#0037b0] px-3 text-[10px] font-bold text-white no-underline hover:bg-[#1d4ed8]">
              <span className="material-symbols-outlined text-[14px]">add</span>
              Post verified listing
            </Link>
          </header>

          <section aria-label="Pakistan listing verification summary" className="mt-4 grid grid-cols-2 gap-2.5 min-[720px]:grid-cols-4">
            {metrics.map((metric) => (
              <article key={metric.title} id={metric.id} className="flex min-h-[86px] min-w-0 flex-col justify-center gap-0.5 rounded border border-[#c4c5d7] bg-white px-3 py-2.5">
                <h2 className="text-[9px] font-semibold leading-3 text-[#434655]">{metric.title}</h2>
                <p className={`text-[18px] font-bold leading-6 tabular-nums ${metric.pending ? 'text-[#0037b0]' : 'text-[#1a1b23]'}`}>
                  {metric.pending ? pendingCount : metric.value}
                </p>
                <p className={`text-[9px] leading-3 ${metric.noteClass}`}>{metric.note}</p>
              </article>
            ))}
          </section>

          <section id="verification-queue" className="mt-4 overflow-hidden rounded border border-[#c4c5d7] bg-white">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#c4c5d7] px-3.5 py-3">
              <div>
                <h2 className="text-[16px] font-medium leading-5">Verification queue (Photo &amp; phone)</h2>
                <p className="text-[9px] leading-4 text-[#434655]">Approve to make listing live, or mark Needs fixes for owner/agent resubmission.</p>
              </div>
              <span className="shrink-0 font-mono text-[9px] text-[#434655]">Queue: {pendingCount} items</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[670px] border-collapse text-left">
                <thead className="border-b border-[#c4c5d7] bg-[#f3f2fe] text-[9px] font-semibold text-[#434655]">
                  <tr>
                    <th scope="col" className="w-[28%] px-2.5 py-2">Property &amp; society</th>
                    <th scope="col" className="w-[25%] px-2.5 py-2">Dealer / Owner (+92)</th>
                    <th scope="col" className="w-[13%] px-2.5 py-2">Demand (PKR)</th>
                    <th scope="col" className="w-[15%] px-2.5 py-2">Status</th>
                    <th scope="col" className="w-[19%] px-2.5 py-2 text-right">Decision</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e0e1f4] text-[9px]">
                  {queue.map((property) => {
                    const isPending = property.status === 'pending'
                    const statusLabel = property.status === 'live'
                      ? 'Listing live'
                      : property.status === 'fixes'
                        ? 'Needs fixes'
                        : 'Photo & phone check'

                    return (
                      <tr key={property.id}>
                        <td className="px-2.5 py-2">
                          <p className="font-semibold text-[#1a1b23]">{property.title}</p>
                          <p className="mt-0.5 text-[8px] leading-3 text-[#434655]">{property.details}</p>
                        </td>
                        <td className="px-2.5 py-2 text-[#1a1b23]">{property.seller} · {property.phone}</td>
                        <td className="px-2.5 py-2 font-mono text-[9px] tabular-nums">{property.demand}</td>
                        <td className="px-2.5 py-2">
                          <span className={`inline-flex rounded px-1.5 py-1 text-[8px] font-semibold ${property.status === 'live' ? 'bg-emerald-700 text-white' : property.status === 'fixes' ? 'bg-amber-100 text-amber-900' : 'bg-[#7bc2ff] text-[#004f7b]'}`}>
                            {statusLabel}
                          </span>
                        </td>
                        <td className="px-2.5 py-2 text-right">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              disabled={!isPending}
                              onClick={() => updateProperty(property.id, 'live')}
                              className="min-h-7 rounded bg-[#0037b0] px-2 text-[8px] font-semibold text-white hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              {property.status === 'live' ? 'Live' : 'Make live'}
                            </button>
                            <button
                              type="button"
                              disabled={!isPending}
                              onClick={() => updateProperty(property.id, 'fixes')}
                              className="min-h-7 rounded border border-[#c4c5d7] bg-white px-2 text-[8px] font-semibold text-[#1a1b23] hover:bg-[#f3f2fe] disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              Needs fixes
                            </button>
                          </div>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
