import { useState } from 'react'
import AdminDashboardSidebar from './AdminDashboardSidebar.jsx'
import useAdminQueue from './useAdminQueue.js'

const leadFilters = [
  { channel: 'All', label: 'All channels (3,890)' },
  { channel: 'WhatsApp', label: 'WhatsApp (72%)' },
  { channel: 'Direct Call', label: 'Direct Call (21%)' },
  { channel: 'Site Visit', label: 'Site Visit (7%)' },
]

const leads = [
  {
    id: 'lead-bilal',
    buyer: 'Bilal Ahmed',
    email: 'bilal.ahmed@gmail.com',
    listing: '1 Kanal House, DHA Phase 6 · Lahore',
    dealer: 'Hamza Tariq',
    channel: 'WhatsApp',
    status: 'Dealer replied',
    time: '8 mins ago',
  },
  {
    id: 'lead-sana',
    buyer: 'Sana Tariq',
    email: 'sana.tariq@gmail.com',
    listing: '3 Bed Apartment, Clifton Block 2 · Karachi',
    dealer: 'Salman Qureshi',
    channel: 'Site Visit',
    status: 'Confirmed',
    time: '24 mins ago',
  },
  {
    id: 'lead-kamran',
    buyer: 'Kamran Malik',
    email: 'kamran.malik@gmail.com',
    listing: '10 Marla Plot, DHA Phase 2 · Islamabad',
    dealer: 'Zainab Raza',
    channel: 'Direct Call',
    status: 'Pending reply',
    time: '1 hr ago',
  },
  {
    id: 'lead-faisal',
    buyer: 'Faisal Mehmood',
    email: 'faisal.m@gmail.com',
    listing: '10 Marla House, Bahria Town · Rawalpindi',
    dealer: 'Hira Mansoor',
    channel: 'WhatsApp',
    status: 'Dealer replied',
    time: '3 hrs ago',
  },
]

const metrics = [
  { label: 'Total buyer leads (7d)', value: '3,890', note: '+14% vs last week', positive: true },
  { label: 'WhatsApp inquiries', value: '2,801', note: '72% share', accent: true },
  { label: 'Direct phone calls', value: '817', note: '21% share' },
  { label: 'Site visits scheduled', value: '272', note: '89% confirmed', positive: true },
]

function channelClass(channel) {
  if (channel === 'WhatsApp') return 'bg-[#7bc2ff] text-[#004f7b]'
  if (channel === 'Site Visit') return 'bg-[#dce4ff] text-[#0037b0]'
  return 'border border-[#c4c5d7] bg-[#f3f2fe] text-[#1a1b23]'
}

function statusClass(status) {
  return status === 'Pending reply' ? 'bg-[#9a5b13] text-white' : 'bg-emerald-700 text-white'
}

export default function AdminAgentLeadsPage() {
  const { pendingCount } = useAdminQueue()
  const [activeChannel, setActiveChannel] = useState('All')
  const visibleLeads = leads.filter((lead) => activeChannel === 'All' || lead.channel === activeChannel)

  return (
    <main className="flex min-h-screen flex-col bg-[#faf8ff] text-[#1a1b23] min-[720px]:flex-row">
      <AdminDashboardSidebar activePage="agent-leads" pendingCount={pendingCount} />

      <div className="min-w-0 flex-1 px-4 py-5 sm:px-5 min-[720px]:px-6 min-[720px]:py-6 lg:px-7">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4">
          <header className="flex flex-col gap-3 border-b border-[#c4c5d7] pb-4 xl:flex-row xl:items-center xl:justify-between">
            <div className="min-w-0">
              <h1 className="text-[25px] font-semibold leading-tight tracking-tight sm:text-[30px]">WhatsApp &amp; call leads</h1>
              <p className="mt-1 max-w-[540px] text-[10px] leading-4 text-[#434655]">
                Monitor buyer inquiries, WhatsApp clicks, and site visit requests routed to verified dealers.
              </p>
            </div>
            <div aria-label="Filter leads by channel" className="flex flex-wrap gap-1.5">
              {leadFilters.map(({ channel, label }) => (
                <button
                  key={channel}
                  type="button"
                  aria-pressed={activeChannel === channel}
                  onClick={() => setActiveChannel(channel)}
                  className={`rounded-full border px-2.5 py-1 text-[9px] font-semibold transition-colors ${activeChannel === channel ? 'border-[#1d4ed8] bg-[#1d4ed8] text-white' : 'border-[#c4c5d7] bg-white text-[#1a1b23] hover:border-[#1d4ed8]'}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </header>

          <section aria-label="Buyer leads summary" className="grid grid-cols-2 gap-2.5 min-[720px]:grid-cols-4">
            {metrics.map((metric) => (
              <article key={metric.label} className="flex min-h-[86px] min-w-0 flex-col justify-center gap-0.5 rounded border border-[#c4c5d7] bg-white px-3 py-2.5">
                <h2 className="text-[9px] font-semibold leading-3 text-[#434655]">{metric.label}</h2>
                <p className={`text-[18px] font-bold leading-6 tabular-nums ${metric.accent ? 'text-[#0037b0]' : ''}`}>{metric.value}</p>
                <p className={`text-[9px] leading-3 ${metric.positive ? 'text-emerald-700' : 'text-[#434655]'}`}>{metric.note}</p>
              </article>
            ))}
          </section>

          <section className="overflow-hidden rounded border border-[#c4c5d7] bg-white">
            <div className="flex items-center justify-between gap-3 border-b border-[#c4c5d7] px-3.5 py-3">
              <h2 className="text-[16px] font-medium leading-5">Recent buyer inquiries</h2>
              <span className="shrink-0 font-mono text-[9px] text-[#434655]">Live feed</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] border-collapse text-left">
                <thead className="border-b border-[#c4c5d7] bg-[#f3f2fe] text-[9px] font-semibold text-[#434655]">
                  <tr>
                    <th scope="col" className="px-2.5 py-2">Buyer</th>
                    <th scope="col" className="px-2.5 py-2">Listing &amp; society</th>
                    <th scope="col" className="px-2.5 py-2">Assigned dealer</th>
                    <th scope="col" className="px-2.5 py-2">Channel</th>
                    <th scope="col" className="px-2.5 py-2">Status</th>
                    <th scope="col" className="px-2.5 py-2 text-right">Time</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e0e1f4] text-[9px]">
                  {visibleLeads.map((lead) => (
                    <tr key={lead.id}>
                      <td className="px-2.5 py-2">
                        <p className="font-semibold">{lead.buyer}</p>
                        <p className="text-[8px] text-[#434655]">{lead.email}</p>
                      </td>
                      <td className="px-2.5 py-2">{lead.listing}</td>
                      <td className="px-2.5 py-2">{lead.dealer}</td>
                      <td className="px-2.5 py-2">
                        <span className={`whitespace-nowrap rounded-full px-2 py-1 text-[8px] font-semibold ${channelClass(lead.channel)}`}>{lead.channel}</span>
                      </td>
                      <td className="px-2.5 py-2">
                        <span className={`whitespace-nowrap rounded-full px-2 py-1 text-[8px] font-semibold ${statusClass(lead.status)}`}>{lead.status}</span>
                      </td>
                      <td className="whitespace-nowrap px-2.5 py-2 text-right font-mono text-[9px] text-[#434655]">{lead.time}</td>
                    </tr>
                  ))}
                  {visibleLeads.length === 0 && (
                    <tr>
                      <td colSpan="6" className="px-3 py-8 text-center text-[#434655]">No recent inquiries for this channel.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}
