import { useState } from 'react'
import { Link } from 'react-router-dom'
import houseOneImage from '../assets/house 1.avif'
import houseTwoImage from '../assets/house 2.jpg'

const rentalListings = [
  { city: 'Lahore', rent: 'PKR 2.85 Lac / mo', details: '1 Kanal · Full House · 5 Bed', address: 'Block K, DHA Phase 6, Lahore', status: '1 yr lease · Family', badge: 'Verified', badgeStyle: 'bg-green-700 text-white', image: houseOneImage },
  { city: 'Islamabad', rent: 'PKR 4.50 Lac / mo', details: '1 Kanal · Furnished · 5 Bed', address: 'Street 18, Sector F-7/2, Islamabad', status: 'Company / Expats', badge: 'Verified', badgeStyle: 'bg-green-700 text-white', image: houseTwoImage },
  { city: 'Karachi', rent: 'PKR 1.95 Lac / mo', details: '2,450 Sq Ft · Apartment · 3 Bed', address: 'Clifton Block 2, Karachi', status: 'Sea View · Lift', badge: 'New today', badgeStyle: 'bg-sky-200 text-sky-900', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80' },
  { city: 'Lahore', rent: 'PKR 1.15 Lac / mo', details: '10 Marla · 3 Bed · 3 Bath', address: 'Sector C, Bahria Town, Lahore', status: 'Separate meter', badge: 'Upper portion', badgeStyle: 'bg-sky-200 text-sky-900', image: houseTwoImage },
  { city: 'Islamabad', rent: 'PKR 1.45 Lac / mo', details: '10 Marla · Lower Portion · 3 Bed', address: 'Sector J, DHA Phase 2, Islamabad', status: 'Park facing · Car porch', badge: 'Verified', badgeStyle: 'bg-green-700 text-white', image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=80' },
  { city: 'Karachi', rent: 'PKR 3.90 Lac / mo', details: '500 Sq Yd · Full Bungalow · 5 Bed', address: 'Khayaban-e-Hilal, DHA Phase 8, Karachi', status: '2 mo security', badge: 'Ready to move', badgeStyle: 'bg-white text-slate-900 border border-slate-300', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80' },
]

function rentalProperty(listing, index) {
  return {
    ...listing,
    id: `rental-${index + 1}`,
    category: 'rental',
    price: listing.rent,
    size: listing.details.split(' · ')[0],
    overview: `${listing.details} available for rent at ${listing.address}. ${listing.status}.`,
  }
}

export default function RentPage() {
  const [city, setCity] = useState('All Rentals')
  const [view, setView] = useState('list')
  const [sort, setSort] = useState('Newest verified')
  const [toast, setToast] = useState('')

  const cityFiltered = city === 'All Rentals'
    ? rentalListings
    : rentalListings.filter((listing) => listing.city === city)

  const visibleListings = [...cityFiltered].sort((a, b) => {
    if (sort === 'Rent: Low to High') return parseFloat(a.rent.match(/[\d.]+/)?.[0] || 0) - parseFloat(b.rent.match(/[\d.]+/)?.[0] || 0)
    if (sort === 'Rent: High to Low') return parseFloat(b.rent.match(/[\d.]+/)?.[0] || 0) - parseFloat(a.rent.match(/[\d.]+/)?.[0] || 0)
    return 0
  })

  const notify = (message) => setToast(message)
  const chips = ['All Rentals', 'Lahore', 'Islamabad', 'Karachi', 'Upper / Lower Portion', 'Furnished']

  return (
    <div className="min-h-screen bg-[#faf8ff] text-slate-900">
      <main id="top" className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 py-8">
        <section className="flex flex-col gap-4 border-b border-slate-200 pb-6">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-1 text-sm font-medium text-sky-700">Pakistan · 6,410 verified rental listings</p>
              <h1 className="text-[28px] font-bold leading-9 md:text-[36px]">Houses, portions &amp; apartments for rent in Pakistan</h1>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => notify('Rent alert created.')} className="flex items-center gap-2 rounded border border-blue-700 bg-slate-50 px-3 py-2 text-sm font-bold text-blue-700"><span className="material-symbols-outlined text-[18px]">notifications_active</span>Set rent alert</button>
              <label className="flex items-center gap-2 text-sm"><span className="font-bold text-slate-600">Sort</span><select value={sort} onChange={(event) => setSort(event.target.value)} className="rounded border border-slate-300 bg-white px-3 py-2 text-sm"><option>Newest verified</option><option>Rent: Low to High</option><option>Rent: High to Low</option><option>Area: Marla / Kanal</option></select></label>
              <div className="flex rounded border border-slate-300 bg-slate-100 p-1"><button type="button" aria-pressed={view === 'list'} onClick={() => setView('list')} className={`flex items-center gap-1 rounded px-3 py-1.5 text-sm font-bold ${view === 'list' ? 'border border-slate-300 bg-white text-slate-950' : 'text-slate-500'}`}><span className="material-symbols-outlined text-[16px]">grid_view</span>List</button><button type="button" aria-pressed={view === 'map'} onClick={() => setView('map')} className={`flex items-center gap-1 rounded px-3 py-1.5 text-sm font-bold ${view === 'map' ? 'border border-slate-300 bg-white text-slate-950' : 'text-slate-500'}`}><span className="material-symbols-outlined text-[16px]">map</span>Map</button></div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">{chips.map((chip) => <button key={chip} type="button" onClick={() => ['All Rentals', 'Lahore', 'Islamabad', 'Karachi'].includes(chip) ? setCity(chip) : notify(`${chip} filter applied.`)} className={`rounded-full border px-3 py-1.5 text-sm font-bold ${city === chip ? 'border-blue-700 bg-blue-700 text-white' : 'border-slate-300 bg-white text-slate-900 hover:bg-slate-100'}`}>{chip === 'All Rentals' ? 'All Rentals (6)' : chip}</button>)}</div>
        </section>

        {view === 'list' ? (
          <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleListings.map((listing) => {
              const listingIndex = rentalListings.indexOf(listing)
              const property = rentalProperty(listing, listingIndex)
              return (
              <Link key={listing.address} to={`/property/${property.id}`} state={{ from: '/rent', property }} className="flex h-full flex-col overflow-hidden rounded-lg border border-slate-300 bg-white text-inherit no-underline transition-shadow hover:shadow-md">
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100"><img src={listing.image} alt={listing.address} className="h-full w-full object-cover" /><span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-bold ${listing.badgeStyle}`}>{listing.badge}</span></div>
                <div className="flex flex-1 flex-col justify-between gap-4 p-5"><div><div className="flex items-baseline justify-between gap-2"><h2 className="text-[22px] font-bold tabular-nums">{listing.rent}</h2><span className="text-sm font-bold text-sky-700">{listing.city}</span></div><p className="mt-1 text-sm text-slate-600">{listing.details}</p><p className="mt-1 text-base font-bold text-slate-900">{listing.address}</p></div><div className="flex items-center justify-between border-t border-slate-200 pt-3"><span className="text-sm text-slate-600">{listing.status}</span><span className="text-sm font-bold text-blue-700">View details →</span></div></div>
              </Link>
              )
            })}
          </section>
        ) : (
          <section className="grid min-h-[420px] grid-cols-1 overflow-hidden rounded-lg border border-slate-300 bg-slate-100 lg:grid-cols-[2fr_1fr]"><div className="flex min-h-[420px] flex-col justify-between p-8"><div className="flex justify-between"><strong>Pakistan Rental Map</strong><span className="text-sm text-slate-600">{visibleListings.length} pinned rentals</span></div><div className="grid gap-3 sm:grid-cols-2">{visibleListings.map((listing) => { const index = rentalListings.indexOf(listing); const property = rentalProperty(listing, index); return <Link key={listing.address} to={`/property/${property.id}`} state={{ from: '/rent', property }} className="rounded border border-slate-300 bg-white p-3 text-left text-sm font-bold text-inherit no-underline">{listing.rent.replace('PKR ', '')} · {listing.city}</Link> })}</div></div><aside className="flex flex-col justify-between gap-6 border-t border-slate-300 bg-white p-6 lg:border-l lg:border-t-0"><div><p className="text-xs font-bold text-sky-700">Selected rental</p><h2 className="mt-2 text-xl font-bold">Block K, DHA Phase 6</h2><p className="mt-2 text-xl font-bold text-blue-700">PKR 2.85 Lac / mo</p></div><button type="button" onClick={() => notify('Visit request sent.')} className="rounded bg-blue-800 py-3 text-sm font-bold text-white">WhatsApp / Book visit</button></aside></section>
        )}

        <nav aria-label="Rental listing pages" className="flex flex-col items-start justify-between gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center"><p className="text-sm text-slate-600">Showing 1–{visibleListings.length} of 6,410 rental listings</p><div className="flex items-center gap-2"><button type="button" disabled className="cursor-not-allowed rounded border border-slate-300 bg-slate-100 px-3 py-1.5 text-sm font-bold text-slate-400">Previous</button>{[1, 2, 3].map((page) => <button key={page} type="button" onClick={() => notify(`Page ${page} opened.`)} className={`rounded px-3 py-1.5 text-sm font-bold ${page === 1 ? 'bg-blue-700 text-white' : 'border border-slate-300 bg-white text-slate-900'}`}>{page}</button>)}<button type="button" onClick={() => notify('Next page opened.')} className="rounded border border-slate-300 bg-white px-3 py-1.5 text-sm font-bold">Next</button></div></nav>
      </main>

      {toast && <div role="status" className="fixed bottom-6 right-6 z-50 flex max-w-sm items-center gap-4 rounded border border-slate-600 bg-slate-800 px-5 py-3 text-sm text-white shadow-xl"><span>{toast}</span><button type="button" onClick={() => setToast('')} className="font-bold text-blue-300">Dismiss</button></div>}
    </div>
  )
}
