import { useState } from 'react'
import AdminDashboardSidebar from './AdminDashboardSidebar.jsx'
import useAdminQueue from './useAdminQueue.js'

const cities = ['All cities', 'Lahore', 'Islamabad', 'Karachi', 'Rawalpindi']

export default function AdminVerificationQueuePage() {
  const { queue, pendingCount, updateProperty } = useAdminQueue()
  const [selectedId, setSelectedId] = useState('PK-49219')
  const [activeCity, setActiveCity] = useState('All cities')
  const [reviewNote, setReviewNote] = useState('')
  const [feedback, setFeedback] = useState(null)
  const pendingQueue = queue.filter((property) => property.status === 'pending')
  const visibleQueue = pendingQueue.filter((property) => (
    activeCity === 'All cities' || property.city === activeCity
  ))
  const selectedProperty = visibleQueue.find((property) => property.id === selectedId) ?? visibleQueue[0]

  const reviewProperty = (status) => {
    if (!selectedProperty) return

    const reviewedProperty = selectedProperty
    updateProperty(reviewedProperty.id, status)
    setFeedback({
      status,
      message: status === 'live'
        ? `Listing ${reviewedProperty.id} approved and marked live.`
        : `Fix request prepared for ${reviewedProperty.email}${reviewNote.trim() ? `: ${reviewNote.trim()}` : '.'}`,
    })
    setReviewNote('')
  }

  const selectProperty = (id) => {
    setSelectedId(id)
    setReviewNote('')
    setFeedback(null)
  }

  return (
    <main className="flex min-h-screen flex-col bg-[#faf8ff] text-[#1a1b23] min-[720px]:flex-row">
      <AdminDashboardSidebar activePage="verification-queue" pendingCount={pendingCount} />

      <div className="min-w-0 flex-1 px-4 py-5 sm:px-5 min-[720px]:px-6 min-[720px]:py-6 lg:px-7">
        <div className="mx-auto max-w-[1440px]">
          <header className="flex flex-col gap-3 border-b border-[#e0e1f4] pb-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <h1 className="text-[26px] font-semibold leading-tight tracking-tight sm:text-[30px]">Verification queue</h1>
              <p className="mt-1 max-w-[420px] text-[10px] leading-4 text-[#434655]">
                Inspect property photos, society map pins, and email verification before publishing.
              </p>
            </div>
            <div aria-label="Filter submissions by city" className="flex max-w-[440px] flex-wrap gap-1.5">
              {cities.map((city) => {
                const count = city === 'All cities'
                  ? pendingQueue.length
                  : pendingQueue.filter((property) => property.city === city).length

                return (
                  <button
                    key={city}
                    type="button"
                    aria-pressed={activeCity === city}
                    onClick={() => {
                      setActiveCity(city)
                      setFeedback(null)
                    }}
                    className={`rounded-full border px-2.5 py-1 text-[9px] font-semibold transition-colors ${activeCity === city ? 'border-[#1d4ed8] bg-[#1d4ed8] text-white' : 'border-[#c4c5d7] bg-white text-[#1a1b23] hover:border-[#1d4ed8]'}`}
                  >
                    {city} ({count})
                  </button>
                )
              })}
            </div>
          </header>

          <div className="mt-5 grid grid-cols-1 items-start gap-4 min-[900px]:grid-cols-[minmax(0,1.25fr)_minmax(250px,0.9fr)] lg:gap-5">
            <section className="overflow-hidden rounded border border-[#c4c5d7] bg-white">
              <div className="flex items-center justify-between gap-3 border-b border-[#e0e1f4] px-4 py-3.5">
                <h2 className="text-[18px] font-medium leading-6">Pending submissions</h2>
                <span className="shrink-0 font-mono text-[9px] text-[#434655]">
                  {visibleQueue.length} items · SLA 45m
                </span>
              </div>

              {visibleQueue.length > 0 ? (
                <ul className="divide-y divide-[#e0e1f4]">
                  {visibleQueue.map((property) => {
                    const isSelected = selectedProperty?.id === property.id

                    return (
                      <li key={property.id} className={isSelected ? 'bg-[#f3f2fe]' : 'bg-white'}>
                        <div className="flex min-h-[80px] items-center justify-between gap-2 px-3.5 py-3">
                          <button
                            type="button"
                            onClick={() => selectProperty(property.id)}
                            aria-pressed={isSelected}
                            className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                          >
                            <img src={property.image} alt="" className="size-10 shrink-0 rounded object-cover" />
                            <span className="flex min-w-0 flex-col gap-0.5">
                              <span className="truncate text-[10px] font-semibold">{property.title}</span>
                              <span className="truncate text-[9px] text-[#434655]">{property.city} · {property.seller} · {property.email}</span>
                              <span className="font-mono text-[9px] text-[#434655]">
                                {property.demand} · {property.photoCount} photos
                                {property.details.includes('Resubmitted') ? ' · Resubmitted' : ''}
                              </span>
                            </span>
                          </button>
                          {isSelected ? (
                            <span className="shrink-0 rounded-full bg-[#dce4ff] px-2 py-1 text-[8px] font-semibold text-[#0037b0]">Inspecting</span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => selectProperty(property.id)}
                              className="shrink-0 rounded border border-[#c4c5d7] bg-white px-2.5 py-1.5 text-[9px] font-semibold hover:border-[#0037b0]"
                            >
                              Inspect
                            </button>
                          )}
                        </div>
                      </li>
                    )
                  })}
                </ul>
              ) : (
                <p className="px-4 py-8 text-center text-xs text-[#434655]">No pending submissions for this city.</p>
              )}
            </section>

            {selectedProperty ? (
              <section aria-label={`Inspect ${selectedProperty.title}`} className="flex flex-col gap-3.5 rounded border border-[#c4c5d7] bg-white p-3.5 sm:p-4">
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <span className="font-mono text-[9px] text-[#006399]">#{selectedProperty.id} · {selectedProperty.city}</span>
                    <h2 className="mt-0.5 text-[17px] font-medium leading-5">{selectedProperty.title}</h2>
                  </div>
                  <span className="shrink-0 text-right font-mono text-[14px] font-bold leading-5 text-[#0037b0]">{selectedProperty.demand}</span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <img src={selectedProperty.image} alt={`${selectedProperty.title}, exterior`} className="h-24 w-full rounded object-cover" />
                  <img src={selectedProperty.interiorImage} alt={`${selectedProperty.title}, interior`} className="h-24 w-full rounded object-cover" />
                </div>

                <ul className="flex flex-col gap-1.5 text-[9px] leading-4 text-[#434655]">
                  <li className="flex items-start gap-1.5">
                    <span className="material-symbols-outlined mt-0.5 text-[12px] text-emerald-700" aria-hidden="true">check_circle</span>
                    <span>Seller email verified ({selectedProperty.email})</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="material-symbols-outlined mt-0.5 text-[12px] text-emerald-700" aria-hidden="true">check_circle</span>
                    <span>{selectedProperty.photoCount} high-res photos &amp; {selectedProperty.mapPin} map pin attached</span>
                  </li>
                  <li className="flex items-start gap-1.5">
                    <span className="material-symbols-outlined mt-0.5 text-[12px] text-emerald-700" aria-hidden="true">check_circle</span>
                    <span>Demand matches {selectedProperty.city} index ({selectedProperty.averagePrice} avg)</span>
                  </li>
                </ul>

                <label className="flex flex-col gap-1">
                  <span className="text-[9px] font-semibold">Reviewer note (sent via email if requesting fixes)</span>
                  <textarea
                    rows="2"
                    value={reviewNote}
                    onChange={(event) => setReviewNote(event.target.value)}
                    placeholder={`Optional note for ${selectedProperty.seller}...`}
                    className="w-full resize-y rounded border border-[#c4c5d7] bg-white px-2.5 py-2 text-[10px] outline-none focus:border-[#0037b0] focus:ring-1 focus:ring-[#0037b0]"
                  />
                </label>

                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => reviewProperty('live')}
                    className="min-h-9 rounded bg-[#0037b0] px-2 text-[9px] font-bold text-white hover:bg-[#1d4ed8]"
                  >
                    Approve &amp; make live
                  </button>
                  <button
                    type="button"
                    onClick={() => reviewProperty('fixes')}
                    className="min-h-9 rounded border border-[#c4c5d7] bg-white px-2 text-[9px] font-bold hover:bg-[#f3f2fe]"
                  >
                    Request fixes
                  </button>
                </div>
              </section>
            ) : (
              <section className="rounded border border-[#c4c5d7] bg-white p-4 text-center text-xs text-[#434655]">
                Nothing is waiting for review in {activeCity === 'All cities' ? 'the queue' : activeCity}.
              </section>
            )}
          </div>

          {feedback && (
            <p role="status" className={`mt-3 rounded border px-3 py-2 text-[10px] leading-4 ${feedback.status === 'live' ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-amber-200 bg-amber-50 text-amber-800'}`}>
              {feedback.message}
            </p>
          )}
        </div>
      </div>
    </main>
  )
}
