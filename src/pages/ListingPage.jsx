import { useState } from 'react'
import { Link } from 'react-router-dom'
import { propertyListings } from '../data/propertyListings.js'

function ListingPage() {
  const [city, setCity] = useState('All Pakistan')
  const [view, setView] = useState('list')
  const [sort, setSort] = useState('Newest verified')
  const [toast, setToast] = useState('')

  const cityFiltered = city === 'All Pakistan'
    ? propertyListings
    : propertyListings.filter((property) => property.city === city)

  const visibleListings = [...cityFiltered].sort((a, b) => {
    if (sort === 'Price: Low to High') return parseFloat(a.price.match(/[\d.]+/)?.[0] || 0) - parseFloat(b.price.match(/[\d.]+/)?.[0] || 0)
    if (sort === 'Price: High to Low') return parseFloat(b.price.match(/[\d.]+/)?.[0] || 0) - parseFloat(a.price.match(/[\d.]+/)?.[0] || 0)
    return 0
  })

  const notify = (message) => setToast(message)
  const cityChips = ['All Pakistan', 'Lahore', 'Islamabad', 'Karachi', '1 Kanal', '10 Marla']

  return (
    <div className="min-h-screen bg-[#faf8ff] text-slate-900">
      <main id="top" className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 py-8">
        <section className="flex flex-col gap-4 border-b border-slate-200 pb-6">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-1 text-sm font-medium text-sky-700">Pakistan · 14,820 verified listings</p>
              <h1 className="text-[28px] font-bold leading-9 md:text-[36px]">Houses &amp; apartments for sale in Pakistan</h1>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => notify('Price alert created.')} className="flex items-center gap-2 rounded border border-blue-700 bg-slate-50 px-3 py-2 text-sm font-bold text-blue-700">
                <span className="material-symbols-outlined text-[18px]">notifications_active</span>
                Set price alert
              </button>
              <label className="flex items-center gap-2 text-sm">
                <span className="font-bold text-slate-600">Sort</span>
                <select value={sort} onChange={(event) => setSort(event.target.value)} className="rounded border border-slate-300 bg-white px-3 py-2 text-sm">
                  <option>Newest verified</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Area: Marla / Kanal</option>
                </select>
              </label>
              <div className="flex rounded border border-slate-300 bg-slate-100 p-1">
                <button type="button" aria-pressed={view === 'list'} onClick={() => setView('list')} className={`flex items-center gap-1 rounded px-3 py-1.5 text-sm font-bold ${view === 'list' ? 'border border-slate-300 bg-white text-slate-950' : 'text-slate-500'}`}><span className="material-symbols-outlined text-[16px]">grid_view</span>List</button>
                <button type="button" aria-pressed={view === 'map'} onClick={() => setView('map')} className={`flex items-center gap-1 rounded px-3 py-1.5 text-sm font-bold ${view === 'map' ? 'border border-slate-300 bg-white text-slate-950' : 'text-slate-500'}`}><span className="material-symbols-outlined text-[16px]">map</span>Map</button>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {cityChips.map((chip) => (
              <button key={chip} type="button" onClick={() => chip === '1 Kanal' || chip === '10 Marla' ? notify(`${chip} size filter applied.`) : setCity(chip)} className={`rounded-full border px-3 py-1.5 text-sm font-bold ${city === chip ? 'border-blue-700 bg-blue-700 text-white' : 'border-slate-300 bg-white text-slate-900 hover:bg-slate-100'}`}>
                {chip === 'All Pakistan' ? 'All Pakistan (6)' : chip}
              </button>
            ))}
          </div>
        </section>

        {view === 'list' ? (
          <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleListings.map((listing) => (
              <Link key={listing.id} to={`/property/${listing.id}`} state={{ from: '/buy' }} className="flex h-full overflow-hidden rounded-lg border border-slate-300 bg-white text-inherit no-underline transition-shadow hover:shadow-md">
                <div className="flex w-full flex-col">
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                    <img src={listing.image} alt={listing.address} className="h-full w-full object-cover" />
                    <span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-bold ${listing.badgeStyle}`}>{listing.badge}</span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <h2 className="text-[22px] font-bold tabular-nums">{listing.price}</h2>
                        <span className="text-sm font-bold text-sky-700">{listing.city}</span>
                      </div>
                      <p className="mt-1 text-sm text-slate-600 tabular-nums">{listing.details}</p>
                      <p className="mt-1 text-base font-bold text-slate-900">{listing.address}</p>
                    </div>
                    <div className="flex items-center justify-between border-t border-slate-200 pt-3">
                      <span className="text-sm text-slate-600">{listing.status}</span>
                      <span className="text-sm font-bold text-blue-700">View details →</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </section>
        ) : (
          <section className="grid min-h-[420px] grid-cols-1 overflow-hidden rounded-lg border border-slate-300 bg-slate-100 lg:grid-cols-[2fr_1fr]">
            <div className="flex min-h-[420px] flex-col justify-between p-8">
              <div className="flex justify-between"><strong>Pakistan Society &amp; Sector Map</strong><span className="text-sm text-slate-600">{visibleListings.length} pinned properties</span></div>
              <div className="grid gap-3 sm:grid-cols-2">{visibleListings.map((listing) => <Link key={listing.id} to={`/property/${listing.id}`} state={{ from: '/buy' }} className="rounded border border-slate-300 bg-white p-3 text-left text-sm font-bold text-inherit no-underline">{listing.price.replace('PKR ', '')} · {listing.city}</Link>)}</div>
              <p className="text-sm text-slate-600">Select a property to view its photos, details, and agent contact information.</p>
            </div>
            <aside className="flex flex-col justify-between gap-6 border-t border-slate-300 bg-white p-6 lg:border-l lg:border-t-0">
              <div><p className="text-xs font-bold text-sky-700">Featured listing</p><h2 className="mt-2 text-xl font-bold">{propertyListings[0].address}</h2><p className="mt-2 text-xl font-bold text-blue-700">{propertyListings[0].price}</p><p className="mt-2 text-sm text-slate-600">{propertyListings[0].details}</p></div>
              <Link to={`/property/${propertyListings[0].id}`} state={{ from: '/buy' }} className="rounded bg-blue-800 py-3 text-center text-sm font-bold text-white no-underline">View property details</Link>
            </aside>
          </section>
        )}

        <nav aria-label="Listing pages" className="flex flex-col items-start justify-between gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center">
          <p className="text-sm text-slate-600">Showing 1–{visibleListings.length} of 14,820 listings</p>
          <div className="flex items-center gap-2">
            <button type="button" disabled className="cursor-not-allowed rounded border border-slate-300 bg-slate-100 px-3 py-1.5 text-sm font-bold text-slate-400">Previous</button>
            {[1, 2, 3].map((page) => <button key={page} type="button" onClick={() => notify(`Page ${page} opened.`)} className={`rounded px-3 py-1.5 text-sm font-bold ${page === 1 ? 'bg-blue-700 text-white' : 'border border-slate-300 bg-white text-slate-900'}`}>{page}</button>)}
            <button type="button" onClick={() => notify('Next page opened.')} className="rounded border border-slate-300 bg-white px-3 py-1.5 text-sm font-bold">Next</button>
          </div>
        </nav>
      </main>
      {toast && <div role="status" className="fixed bottom-6 right-6 z-50 flex max-w-sm items-center gap-4 rounded border border-slate-600 bg-slate-800 px-5 py-3 text-sm text-white shadow-xl"><span>{toast}</span><button type="button" onClick={() => setToast('')} className="font-bold text-blue-300">Dismiss</button></div>}
    </div>
  )
}

export default ListingPage
