import { useState } from 'react'
import { Link } from 'react-router-dom'
import { propertyListings } from '../data/propertyListings.js'

const properties = [
  {
    ...propertyListings[0],
    details: '1 Kanal · Sale · #PK-49219',
    status: 'Pending checks',
    views: '9 views',
    leads: 'In queue',
  },
  {
    ...propertyListings[3],
    details: '10 Marla · Sale · #PK-48198',
    status: 'Live',
    views: '1,420',
    leads: '9 leads',
  },
  {
    ...propertyListings[2],
    details: '2,450 Sq Ft · Rent · #PK-49144',
    price: 'PKR 1.95 Lac/mo',
    status: 'Live',
    views: '1,790',
    leads: '5 leads',
  },
  {
    ...propertyListings[0],
    id: 'dha-lahore-plot-draft',
    address: 'Block L, DHA Phase 6, Lahore',
    details: '1 Kanal · Plot · Add 2 street photos',
    status: 'Needs fixes',
    views: 'Paused',
    leads: '',
  },
]

const filters = [
  ['All (4)', 'all'],
  ['Live (2)', 'Live'],
  ['Pending (1)', 'Pending checks'],
  ['Needs Fixes (1)', 'Needs fixes'],
]

const sections = [
  ['overview', 'overview', 'Overview', 'dashboard', ''],
  ['my-properties', 'my-properties', 'My Properties', 'domain', '4'],
  ['leads-visits', 'leads-visits', 'Leads & Visits', 'chat', '14'],
  ['saved-alerts', 'saved-alerts', 'Saved & Alerts', 'bookmark', '3'],
  ['price-alerts', 'saved-alerts', 'Price Alerts', 'notifications', '2'],
  ['account', 'account-card', 'Account & Email', 'settings', ''],
]

const leads = [
  ['Bilal Ahmed · WhatsApp', 'Interested in Sector C, Bahria Town · +92 321 450 9123', 'Reply'],
  ['Sana Tariq · Site Visit', 'Clifton Block 2, Karachi · Wed 4:00 PM', 'Confirm'],
  ['Kamran Malik · Direct Call', 'Asked for corner plot transfer fee · 2h ago', 'Callback'],
]

const alerts = [
  ['DHA Phase 6, Lahore', '1 Kanal · Alert under PKR 7.10 Cr', 'Alert on', 'notifications_active', 'dha-lahore-block-k'],
  ['Sector F-7/2, Islamabad', '1 Kanal · Reduced PKR 30 Lac', 'Price drop', 'trending_down', 'islamabad-f7-sector'],
]

function MetricCard({ title, value, note, accent = false }) {
  return (
    <article className="min-w-0 rounded border border-slate-200 bg-white p-4">
      <h2 className="text-xs font-medium text-slate-700">{title}</h2>
      <p className={`mt-1 text-[26px] font-bold leading-7 ${accent ? 'text-blue-700' : 'text-slate-900'}`}>{value}</p>
      <p className={`mt-1 text-[11px] ${accent ? 'font-semibold text-blue-700' : 'text-emerald-700'}`}>{note}</p>
    </article>
  )
}

export default function DashboardPage() {
  const [activeFilter, setActiveFilter] = useState('all')
  const [activeSection, setActiveSection] = useState('overview')
  const [notice, setNotice] = useState('')
  const visibleProperties = activeFilter === 'all'
    ? properties
    : properties.filter((property) => property.status === activeFilter)

  const showSection = (section, target) => {
    setActiveSection(section)
    if (target === 'overview') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <main className="min-h-screen bg-[#faf8ff] text-slate-900">
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-5 px-4 py-5 lg:grid-cols-[230px_minmax(0,1fr)] lg:px-6">
        <aside className="flex flex-col gap-4">
          <section id="account-card" className="rounded border border-slate-200 bg-white p-4">
            <div className="flex items-center gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-blue-700 text-sm font-bold text-white">UF</span>
              <div className="min-w-0">
                <h1 className="truncate text-sm font-bold">Usman Farooq</h1>
                <p className="truncate text-[11px] text-slate-600">usman.farooq@gmail.com</p>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-[10px]">
              <span className="flex items-center gap-1 font-semibold text-emerald-700">
                <span className="material-symbols-outlined text-[13px]">verified</span>
                Email Verified
              </span>
              <span className="font-mono text-slate-600">Lahore · ISB</span>
            </div>
          </section>

          <nav aria-label="Dashboard navigation" className="rounded border border-slate-200 bg-white p-1">
            {sections.map(([section, target, label, icon, count]) => (
              <a
                key={section}
                href={`#${target}`}
                aria-current={activeSection === section ? 'page' : undefined}
                onClick={(event) => {
                  event.preventDefault()
                  showSection(section, target)
                }}
                className={`mb-1 flex min-h-9 items-center gap-2 rounded px-2.5 text-xs font-semibold no-underline last:mb-0 ${activeSection === section ? 'bg-blue-800 text-white' : 'text-slate-700 hover:bg-blue-50 hover:text-blue-800'}`}
              >
                <span className="material-symbols-outlined text-[16px]">{icon}</span>
                <span className="flex-1">{label}</span>
                {count && <span className={activeSection === section ? 'text-white' : 'text-blue-700'}>{count}</span>}
              </a>
            ))}
          </nav>
        </aside>

        <div className="min-w-0">
          <header id="overview" className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <p className="text-[11px] font-semibold tracking-wide text-sky-700">Assalam-o-Alaikum, Usman Farooq</p>
              <h1 className="mt-1 text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">User &amp; Seller Dashboard</h1>
            </div>
            <Link to="/post-property" className="inline-flex h-10 items-center gap-1.5 rounded bg-blue-800 px-4 text-xs font-bold text-white no-underline hover:bg-blue-700">
              <span className="material-symbols-outlined text-[16px]">add</span>
              Post new property
            </Link>
          </header>

          <section aria-label="Dashboard summary" className="mt-4 grid grid-cols-2 gap-3 xl:grid-cols-4">
            <MetricCard title="Published properties" value="4" note="2 Live · 1 Pending · 1 Fix" />
            <MetricCard title="Total listing views" value="3,120" note="+18% this week" />
            <MetricCard title="Buyer leads" value="14" note="9 WhatsApp · 5 Calls" accent />
            <MetricCard title="Saved & alerts" value="5" note="3 Saved · 2 Price alerts" />
          </section>

          <section id="my-properties" className="mt-5 scroll-mt-20">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-lg font-semibold">My published properties</h2>
              <div className="flex flex-wrap gap-1.5" aria-label="Filter published properties">
                {filters.map(([label, filter]) => (
                  <button
                    key={filter}
                    type="button"
                    aria-pressed={activeFilter === filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`rounded-full px-3 py-1 text-[10px] font-semibold ${activeFilter === filter ? 'bg-blue-800 text-white' : 'border border-slate-200 bg-white text-slate-700 hover:border-blue-700'}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto rounded border border-slate-200 bg-white">
              <table className="w-full min-w-[720px] table-fixed text-left">
                <thead className="bg-[#f5f4fb] text-[10px] font-semibold text-slate-700">
                  <tr>
                    <th className="w-[36%] px-3 py-2">Property</th>
                    <th className="w-[16%] px-3 py-2">Price / Rent</th>
                    <th className="w-[16%] px-3 py-2">Status</th>
                    <th className="w-[18%] px-3 py-2">Views &amp; Leads</th>
                    <th className="w-[14%] px-3 py-2 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {visibleProperties.map((property) => (
                    <tr key={property.id} className="text-[10px]">
                      <td className="px-3 py-2">
                        <div className="flex min-w-0 items-center gap-2">
                          <img src={property.image} alt="" className="size-9 shrink-0 rounded border border-slate-200 object-cover" />
                          <div className="min-w-0">
                            <p className="truncate font-semibold text-slate-900">{property.address}</p>
                            <p className="mt-0.5 truncate font-mono text-[9px] text-slate-600">{property.details}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-2 font-mono text-[10px] text-slate-800">{property.price}</td>
                      <td className="px-3 py-2">
                        <span className={`inline-flex rounded-full px-2 py-1 text-[9px] font-semibold ${property.status === 'Live' ? 'bg-emerald-700 text-white' : property.status === 'Needs fixes' ? 'bg-amber-50 text-amber-800 ring-1 ring-amber-200' : 'bg-sky-100 text-sky-800'}`}>
                          {property.status}
                        </span>
                      </td>
                      <td className="px-3 py-2 font-mono text-[9px] text-slate-700">
                        <span className="block">{property.views}</span>
                        {property.leads && <span className="mt-0.5 block">{property.leads}</span>}
                      </td>
                      <td className="px-3 py-2 text-right">
                        {property.status === 'Live'
                          ? <Link to={`/property/${property.id}`} className="font-semibold text-blue-700 no-underline hover:underline">View live</Link>
                          : <Link to="/post-property" className="font-semibold text-blue-700 no-underline hover:underline">{property.status === 'Needs fixes' ? 'Edit & resubmit' : 'Edit'}</Link>}
                      </td>
                    </tr>
                  ))}
                  {visibleProperties.length === 0 && (
                    <tr><td colSpan="5" className="px-4 py-8 text-center text-xs text-slate-500">No properties match this filter.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <div className="mt-5 grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1.3fr)_minmax(270px,0.9fr)]">
            <section id="leads-visits" className="scroll-mt-20 rounded border border-slate-200 bg-white p-4">
              <div className="mb-2 flex items-center justify-between gap-3">
                <h2 className="text-base font-semibold">Recent buyer leads &amp; visits</h2>
                <span className="text-[10px] font-semibold text-blue-700">14 total</span>
              </div>
              <div className="divide-y divide-slate-200">
                {leads.map(([name, description, action]) => (
                  <div key={name} className="flex items-center justify-between gap-3 py-2.5">
                    <div className="min-w-0">
                      <h3 className="text-xs font-semibold">{name}</h3>
                      <p className="mt-0.5 truncate text-[10px] text-slate-600">{description}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setNotice(`${action} selected for ${name.split(' · ')[0]}.`)}
                      className={`shrink-0 rounded border px-2.5 py-1 text-[10px] font-semibold ${action === 'Reply' ? 'border-emerald-700 bg-emerald-700 text-white' : 'border-slate-300 bg-white text-blue-700'}`}
                    >
                      {action}
                    </button>
                  </div>
                ))}
              </div>
              {notice && <p role="status" className="mt-2 text-[10px] text-slate-600">{notice}</p>}
            </section>

            <section id="saved-alerts" className="scroll-mt-20 rounded border border-slate-200 bg-white p-4">
              <div className="mb-2 flex items-center justify-between gap-3">
                <h2 className="text-base font-semibold">Saved &amp; alerts</h2>
                <Link to="/saved" className="text-[10px] font-semibold text-blue-700 no-underline hover:underline">View all (3)</Link>
              </div>
              <div className="flex flex-col gap-2">
                {alerts.map(([title, description, badge, icon, propertyId]) => (
                  <Link key={title} to={`/property/${propertyId}`} className="flex items-center justify-between gap-2 rounded border border-slate-200 bg-[#f7f6fc] p-2.5 text-inherit no-underline hover:border-blue-300">
                    <span className="min-w-0">
                      <span className="block truncate text-[11px] font-semibold">{title}</span>
                      <span className="mt-0.5 block truncate text-[9px] text-slate-600">{description}</span>
                    </span>
                    <span className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[9px] font-semibold ${badge === 'Alert on' ? 'bg-sky-100 text-blue-800' : 'bg-emerald-700 text-white'}`}>
                      <span className="material-symbols-outlined text-[11px]">{icon}</span>
                      {badge}
                    </span>
                  </Link>
                ))}
              </div>
              <Link to="/saved" className="mt-3 flex h-8 items-center justify-center rounded border border-slate-200 text-[10px] font-semibold text-slate-800 no-underline hover:border-blue-700 hover:text-blue-700">
                Open Saved Properties
              </Link>
            </section>
          </div>
        </div>
      </div>
    </main>
  )
}
