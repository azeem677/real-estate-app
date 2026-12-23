import { useState } from 'react'
import AdminDashboardSidebar from './AdminDashboardSidebar.jsx'
import useAdminQueue from './useAdminQueue.js'

const cityFilters = [
  { city: 'All', count: 142 },
  { city: 'Lahore', count: 58 },
  { city: 'Islamabad', count: 39 },
  { city: 'Karachi', count: 29 },
  { city: 'Rawalpindi', count: 16 },
]

const initialDealers = [
  {
    id: 'hamza-tariq',
    initials: 'HT',
    name: 'Hamza Tariq',
    agency: 'DHA Estate',
    email: 'hamza.tariq@dhaestate.pk',
    city: 'Lahore',
    societies: 'DHA Phase 6 & 8, Lahore',
    listings: 84,
    leads: 126,
    status: 'Verified',
  },
  {
    id: 'zainab-raza',
    initials: 'ZR',
    name: 'Zainab Raza',
    agency: 'Capital Homes',
    email: 'zainab@capitalhomes.pk',
    city: 'Islamabad',
    societies: 'F-7, F-10 & DHA Phase 2, ISB',
    listings: 62,
    leads: 94,
    status: 'Verified',
  },
  {
    id: 'salman-qureshi',
    initials: 'SQ',
    name: 'Salman Qureshi',
    agency: 'Clifton Realty',
    email: 'salman@cliftonrealty.pk',
    city: 'Karachi',
    societies: 'Clifton Block 2 & DHA Phase 8, KHI',
    listings: 51,
    leads: 78,
    status: 'KYC Renewal',
  },
  {
    id: 'hira-mansoor',
    initials: 'HM',
    name: 'Hira Mansoor',
    agency: 'Bahria Advisors',
    email: 'hira@bahriaadvisors.pk',
    city: 'Rawalpindi',
    societies: 'Bahria Town Phase 7 & 8, RWP',
    listings: 47,
    leads: 63,
    status: 'Verified',
  },
]

const emptyDealer = {
  name: '',
  agency: '',
  email: '',
  cnic: '',
  city: 'Lahore',
  societies: '',
  emailVerified: true,
  documentsChecked: true,
}

export default function AdminVerifiedDealersPage() {
  const { pendingCount } = useAdminQueue()
  const [dealers, setDealers] = useState(initialDealers)
  const [verifiedAgencyCount, setVerifiedAgencyCount] = useState(142)
  const [pendingKycCount, setPendingKycCount] = useState(6)
  const [activeCity, setActiveCity] = useState('All')
  const [kycStatus, setKycStatus] = useState('Pending')
  const [kycFeedback, setKycFeedback] = useState('')
  const [dealerFeedback, setDealerFeedback] = useState('New agency will appear on the public Agents directory.')
  const [form, setForm] = useState(emptyDealer)
  const [dealerToManage, setDealerToManage] = useState(null)
  const filteredDealers = dealers.filter((dealer) => activeCity === 'All' || dealer.city === activeCity)

  const updateForm = (event) => {
    const { name, value, checked, type } = event.target
    setForm((currentForm) => ({
      ...currentForm,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  const verifyDealer = (event) => {
    event.preventDefault()

    if (!form.emailVerified || !form.documentsChecked) {
      setDealerFeedback('Verify the business email and check the CNIC and office letter before granting a badge.')
      return
    }

    const newDealer = {
      id: `dealer-${Date.now()}`,
      initials: form.name.split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase(),
      name: form.name.trim(),
      agency: form.agency.trim(),
      email: form.email.trim(),
      city: form.city,
      societies: form.societies.trim(),
      listings: 0,
      leads: 0,
      status: 'Verified',
    }

    setDealers((currentDealers) => [newDealer, ...currentDealers])
    setVerifiedAgencyCount((count) => count + 1)
    setDealerFeedback(`${newDealer.name} (${newDealer.agency}) is now verified and listed.`)
    setForm(emptyDealer)
  }

  const approveKyc = () => {
    if (kycStatus !== 'Pending') return

    setKycStatus('Verified')
    setPendingKycCount((count) => Math.max(0, count - 1))
    setDealers((currentDealers) => currentDealers.map((dealer) => (
      dealer.id === 'salman-qureshi' ? { ...dealer, status: 'Verified' } : dealer
    )))
    setKycFeedback('KYC approved for Clifton Realty.')
  }

  const requestNewDocument = () => {
    setKycStatus('Documents requested')
    setKycFeedback('Updated office letter requested from Salman Qureshi.')
  }

  return (
    <main className="flex min-h-screen flex-col bg-[#faf8ff] text-[#1a1b23] min-[720px]:flex-row">
      <AdminDashboardSidebar activePage="verified-dealers" pendingCount={pendingCount} />

      <div className="min-w-0 flex-1 px-4 py-5 sm:px-5 min-[720px]:px-6 min-[720px]:py-6 lg:px-7">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-4">
          <header className="flex flex-col gap-3 border-b border-[#c4c5d7] pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <h1 className="text-[25px] font-semibold leading-tight tracking-tight sm:text-[30px]">Verified dealers &amp; agencies</h1>
              <p className="mt-1 text-[10px] leading-4 text-[#434655]">
                Manage verified real estate agencies, CNIC/email KYC status, and society coverage across Pakistan.
              </p>
            </div>
            <a href="#verify-dealer-form" className="inline-flex min-h-9 shrink-0 items-center justify-center gap-1.5 rounded bg-[#0037b0] px-3 text-[10px] font-bold text-white no-underline hover:bg-[#1d4ed8]">
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">person_add</span>
              Verify new dealer
            </a>
          </header>

          <section aria-label="Verified dealer summary" className="grid grid-cols-2 gap-2.5 min-[720px]:grid-cols-4">
            <article className="flex min-h-[86px] min-w-0 flex-col justify-center gap-0.5 rounded border border-[#c4c5d7] bg-white px-3 py-2.5">
              <h2 className="text-[9px] font-semibold leading-3 text-[#434655]">Verified agencies</h2>
              <p className="text-[18px] font-bold leading-6 tabular-nums">{verifiedAgencyCount}</p>
              <p className="text-[9px] leading-3 text-emerald-700">+6 this month</p>
            </article>
            <article className="flex min-h-[86px] min-w-0 flex-col justify-center gap-0.5 rounded border border-[#c4c5d7] bg-white px-3 py-2.5">
              <h2 className="text-[9px] font-semibold leading-3 text-[#434655]">Dealer-managed listings</h2>
              <p className="text-[18px] font-bold leading-6 tabular-nums">9,410</p>
              <p className="text-[9px] leading-3 text-[#434655]">63% of total inventory</p>
            </article>
            <article className="flex min-h-[86px] min-w-0 flex-col justify-center gap-0.5 rounded border border-[#c4c5d7] bg-white px-3 py-2.5">
              <h2 className="text-[9px] font-semibold leading-3 text-[#434655]">Pending KYC renewals</h2>
              <p className="text-[18px] font-bold leading-6 text-[#0037b0] tabular-nums">{pendingKycCount}</p>
              <p className="text-[9px] leading-3 text-[#434655]">Awaiting office letter</p>
            </article>
            <article className="flex min-h-[86px] min-w-0 flex-col justify-center gap-0.5 rounded border border-[#c4c5d7] bg-white px-3 py-2.5">
              <h2 className="text-[9px] font-semibold leading-3 text-[#434655]">Avg dealer response</h2>
              <p className="text-[18px] font-bold leading-6 tabular-nums">18 mins</p>
              <p className="text-[9px] leading-3 text-emerald-700">94% within 1 hr</p>
            </article>
          </section>

          <section className="overflow-hidden rounded border border-[#c4c5d7] bg-white">
            <div className="flex flex-col gap-2.5 border-b border-[#c4c5d7] px-3.5 py-3 sm:flex-row sm:items-center sm:justify-between">
              <h2 className="text-[16px] font-medium leading-5">Active dealer directory</h2>
              <div aria-label="Filter dealers by city" className="flex flex-wrap gap-1.5">
                {cityFilters.map(({ city, count }) => (
                  <button
                    key={city}
                    type="button"
                    aria-pressed={activeCity === city}
                    onClick={() => setActiveCity(city)}
                    className={`rounded-full border px-2.5 py-1 text-[9px] font-semibold transition-colors ${activeCity === city ? 'border-[#1d4ed8] bg-[#1d4ed8] text-white' : 'border-[#c4c5d7] bg-white text-[#1a1b23] hover:border-[#1d4ed8]'}`}
                  >
                    {city === 'All' ? 'All' : city} ({count})
                  </button>
                ))}
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] border-collapse text-left">
                <thead className="border-b border-[#c4c5d7] bg-[#f3f2fe] text-[9px] font-semibold text-[#434655]">
                  <tr>
                    <th scope="col" className="px-2.5 py-2">Dealer &amp; agency</th>
                    <th scope="col" className="px-2.5 py-2">Primary societies</th>
                    <th scope="col" className="px-2.5 py-2">Active listings</th>
                    <th scope="col" className="px-2.5 py-2">7d leads</th>
                    <th scope="col" className="px-2.5 py-2">Status</th>
                    <th scope="col" className="px-2.5 py-2 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e0e1f4] text-[9px]">
                  {filteredDealers.map((dealer) => {
                    const needsKycReview = dealer.status === 'KYC Renewal'

                    return (
                      <tr key={dealer.id}>
                        <td className="px-2.5 py-2">
                          <div className="flex items-center gap-2">
                            <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-[#e0e1f4] text-[9px] font-bold text-[#0037b0]">{dealer.initials}</span>
                            <div className="min-w-0">
                              <p className="font-semibold">{dealer.name} · {dealer.agency}</p>
                              <p className="text-[8px] text-[#434655]">{dealer.email}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-2.5 py-2">{dealer.societies}</td>
                        <td className="px-2.5 py-2 font-mono tabular-nums">{dealer.listings}</td>
                        <td className="px-2.5 py-2 font-mono tabular-nums">{dealer.leads}</td>
                        <td className="px-2.5 py-2">
                          <span className={`whitespace-nowrap rounded-full px-2 py-1 text-[8px] font-semibold ${needsKycReview ? 'bg-[#7bc2ff] text-[#004f7b]' : 'bg-emerald-700 text-white'}`}>
                            {dealer.status}
                          </span>
                        </td>
                        <td className="px-2.5 py-2 text-right">
                          {needsKycReview ? (
                            <a href="#kyc-review-section" className="whitespace-nowrap font-semibold text-[#0037b0] hover:underline">Review KYC</a>
                          ) : (
                            <button type="button" onClick={() => setDealerToManage(dealer)} className="whitespace-nowrap font-semibold text-[#0037b0] hover:underline">Manage</button>
                          )}
                        </td>
                      </tr>
                    )
                  })}
                  {filteredDealers.length === 0 && (
                    <tr>
                      <td colSpan="6" className="px-3 py-6 text-center text-[#434655]">No dealers are listed for this city yet.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          <section className="grid grid-cols-1 items-start gap-4 min-[720px]:grid-cols-[1.4fr_1fr]">
            <form id="verify-dealer-form" onSubmit={verifyDealer} className="flex flex-col gap-3 rounded border border-[#c4c5d7] bg-white p-3.5">
              <div className="border-b border-[#c4c5d7] pb-2.5">
                <h2 className="text-[16px] font-medium leading-5">Verify new dealer</h2>
                <p className="mt-0.5 text-[9px] leading-4 text-[#434655]">Onboard a Pakistani real estate agency after checking email, CNIC, and office registration.</p>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <label className="flex flex-col gap-1 text-[9px] font-semibold">
                  Dealer full name
                  <input name="name" value={form.name} onChange={updateForm} required autoComplete="name" placeholder="Tariq Mahmood" className="min-h-8 rounded border border-[#c4c5d7] px-2 text-[10px] font-normal outline-none focus:border-[#0037b0]" />
                </label>
                <label className="flex flex-col gap-1 text-[9px] font-semibold">
                  Agency name
                  <input name="agency" value={form.agency} onChange={updateForm} required placeholder="Park View Associates" className="min-h-8 rounded border border-[#c4c5d7] px-2 text-[10px] font-normal outline-none focus:border-[#0037b0]" />
                </label>
                <label className="flex flex-col gap-1 text-[9px] font-semibold">
                  Business email
                  <input name="email" type="email" value={form.email} onChange={updateForm} required autoComplete="email" placeholder="dealer@agency.pk" className="min-h-8 rounded border border-[#c4c5d7] px-2 text-[10px] font-normal outline-none focus:border-[#0037b0]" />
                </label>
                <label className="flex flex-col gap-1 text-[9px] font-semibold">
                  CNIC number
                  <input name="cnic" value={form.cnic} onChange={updateForm} required pattern="[0-9]{5}-[0-9]{7}-[0-9]" title="Use the format 35202-4819204-3" placeholder="35202-4819204-3" className="min-h-8 rounded border border-[#c4c5d7] px-2 text-[10px] font-mono font-normal outline-none focus:border-[#0037b0]" />
                </label>
                <label className="flex flex-col gap-1 text-[9px] font-semibold">
                  City
                  <select name="city" value={form.city} onChange={updateForm} className="min-h-8 rounded border border-[#c4c5d7] bg-white px-2 text-[10px] font-normal outline-none focus:border-[#0037b0]">
                    {cityFilters.slice(1).map(({ city }) => <option key={city}>{city}</option>)}
                  </select>
                </label>
                <label className="flex flex-col gap-1 text-[9px] font-semibold">
                  Primary societies
                  <input name="societies" value={form.societies} onChange={updateForm} required placeholder="DHA Phase 6, Gulberg III" className="min-h-8 rounded border border-[#c4c5d7] px-2 text-[10px] font-normal outline-none focus:border-[#0037b0]" />
                </label>
              </div>

              <div className="flex flex-wrap gap-x-4 gap-y-2 text-[9px]">
                <label className="inline-flex items-center gap-1.5">
                  <input name="emailVerified" type="checkbox" checked={form.emailVerified} onChange={updateForm} className="size-3 rounded border-[#747686] accent-[#0037b0]" />
                  Email verified
                </label>
                <label className="inline-flex items-center gap-1.5">
                  <input name="documentsChecked" type="checkbox" checked={form.documentsChecked} onChange={updateForm} className="size-3 rounded border-[#747686] accent-[#0037b0]" />
                  CNIC &amp; office letter checked
                </label>
              </div>

              <div className="flex flex-col gap-2 border-t border-[#c4c5d7] pt-2 sm:flex-row sm:items-center sm:justify-between">
                <p role="status" aria-live="polite" className={`text-[9px] leading-4 ${dealerFeedback.includes('now verified') ? 'text-emerald-700' : 'text-[#434655]'}`}>{dealerFeedback}</p>
                <button type="submit" className="min-h-8 shrink-0 rounded bg-[#0037b0] px-3 text-[9px] font-bold text-white hover:bg-[#1d4ed8]">Grant Verified badge</button>
              </div>
            </form>

            <aside id="kyc-review-section" className="flex flex-col gap-3 rounded border border-[#c4c5d7] bg-white p-3.5">
              <div className="flex items-start justify-between gap-2 border-b border-[#c4c5d7] pb-2.5">
                <div className="min-w-0">
                  <p className="font-mono text-[9px] text-[#006399]">KYC Renewal · Karachi</p>
                  <h2 className="text-[16px] font-medium leading-5">Salman Qureshi</h2>
                  <p className="text-[9px] text-[#434655]">Clifton Realty · salman@cliftonrealty.pk</p>
                </div>
                <span className={`shrink-0 rounded-full px-2 py-1 text-[8px] font-semibold ${kycStatus === 'Verified' ? 'bg-emerald-700 text-white' : 'bg-[#7bc2ff] text-[#004f7b]'}`}>{kycStatus}</span>
              </div>

              <ul className="flex flex-col gap-2 text-[9px] leading-4 text-[#434655]">
                <li className="flex items-start gap-1.5"><span className="material-symbols-outlined text-[12px] text-emerald-700" aria-hidden="true">check_circle</span><span>Business email verified (salman@cliftonrealty.pk)</span></li>
                <li className="flex items-start gap-1.5"><span className="material-symbols-outlined text-[12px] text-emerald-700" aria-hidden="true">check_circle</span><span>CNIC &amp; Clifton Block 2 office lease attached</span></li>
                <li className="flex items-start gap-1.5"><span className="material-symbols-outlined text-[12px] text-[#0037b0]" aria-hidden="true">description</span><span>2026 annual agency renewal letter uploaded</span></li>
              </ul>

              <div className="grid grid-cols-2 gap-1.5 border-t border-[#e0e1f4] pt-2.5">
                <button type="button" onClick={approveKyc} disabled={kycStatus !== 'Pending'} className="min-h-8 rounded bg-[#0037b0] px-2 text-[9px] font-bold text-white hover:bg-[#1d4ed8] disabled:cursor-not-allowed disabled:opacity-50">Approve KYC</button>
                <button type="button" onClick={requestNewDocument} disabled={kycStatus === 'Verified'} className="min-h-8 rounded border border-[#c4c5d7] bg-white px-2 text-[9px] font-semibold hover:bg-[#f3f2fe] disabled:cursor-not-allowed disabled:opacity-50">Request new doc</button>
              </div>
              {kycFeedback && <p role="status" aria-live="polite" className={`text-[9px] ${kycStatus === 'Verified' ? 'text-emerald-700' : 'text-[#9a5b13]'}`}>{kycFeedback}</p>}
            </aside>
          </section>
        </div>
      </div>

      {dealerToManage && (
        <div className="fixed inset-0 z-10 grid place-items-center bg-black/40 p-4" onClick={() => setDealerToManage(null)}>
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="dealer-details-title"
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-sm rounded-lg border border-[#c4c5d7] bg-white p-5 shadow-xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[9px] font-semibold uppercase tracking-wide text-[#434655]">Verified agency</p>
                <h2 id="dealer-details-title" className="mt-1 text-lg font-semibold">{dealerToManage.agency}</h2>
                <p className="text-sm text-[#434655]">{dealerToManage.name}</p>
              </div>
              <button type="button" onClick={() => setDealerToManage(null)} aria-label="Close dealer details" className="rounded px-2 py-1 text-lg leading-none hover:bg-[#f3f2fe]">×</button>
            </div>
            <dl className="mt-4 space-y-3 text-sm">
              <div><dt className="text-xs text-[#434655]">Business email</dt><dd><a className="text-[#0037b0] hover:underline" href={`mailto:${dealerToManage.email}`}>{dealerToManage.email}</a></dd></div>
              <div><dt className="text-xs text-[#434655]">City</dt><dd>{dealerToManage.city}</dd></div>
              <div><dt className="text-xs text-[#434655]">Primary societies</dt><dd>{dealerToManage.societies}</dd></div>
              <div><dt className="text-xs text-[#434655]">Activity</dt><dd>{dealerToManage.listings} active listings · {dealerToManage.leads} leads in 7 days</dd></div>
            </dl>
          </section>
        </div>
      )}
    </main>
  )
}
