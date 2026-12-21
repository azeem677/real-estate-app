import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import houseOneImage from '../assets/house 1.avif'
import { propertyListings } from '../data/propertyListings.js'
import { toggleSavedProperty, useSavedProperties } from '../data/savedProperties.js'

const whatsappUrl = (phone, message) => `https://wa.me/${phone}?text=${encodeURIComponent(message)}`

const listings = propertyListings.filter((listing) => [
  'islamabad-f7-sector',
  'karachi-clifton-block-2',
  'bahria-town-lahore-sector-c',
].includes(listing.id))

const areas = [
  ['DHA Lahore', '+8.4% YoY', 'PKR 6.80 Cr', '1 Kanal avg · 3,420 listings'],
  ['F-7 Islamabad', '+6.1% YoY', 'PKR 13.5 Cr', '1 Kanal avg · 610 listings'],
  ['DHA Karachi', '+5.3% YoY', 'PKR 9.40 Cr', '500 Sq Yd avg · 2,180 listings'],
  ['Bahria Town', '+7.2% YoY', 'PKR 3.65 Cr', '10 Marla avg · 4,110 listings'],
]

export default function HomePage() {
  const [searchMode, setSearchMode] = useState('buy')
  const [view, setView] = useState('grid')
  const [filter, setFilter] = useState('all')
  const [toast, setToast] = useState('')
  const [price, setPrice] = useState(350)
  const [down, setDown] = useState(30)
  const [rate, setRate] = useState(14.5)
  const [term, setTerm] = useState(20)
  const [valuationAddress, setValuationAddress] = useState('10 Marla, DHA Phase 8, Lahore')
  const savedProperties = useSavedProperties()

  const mortgage = useMemo(() => {
    const financed = price * (1 - down / 100)
    const monthlyRate = rate / 100 / 12
    const payments = term * 12
    const monthly = financed * (monthlyRate * Math.pow(1 + monthlyRate, payments)) / (Math.pow(1 + monthlyRate, payments) - 1)
    return { financed, downAmount: price * down / 100, monthly }
  }, [price, down, rate, term])

  const visibleListings = listings.filter((listing) => filter === 'all' || listing.category === filter)

  const saveProperty = (listing) => {
    try {
      const saved = toggleSavedProperty(listing)
      setToast(saved ? `${listing.address} saved.` : `${listing.address} removed from saved.`)
    } catch {
      setToast('Could not update saved properties. Check browser storage settings and try again.')
    }
  }

  return (
    <div className="min-h-screen bg-[#faf8ff] text-slate-900">
      <main id="top">
        <section className="border-b border-slate-200 bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-6 py-12 lg:grid-cols-12">
            <div className="flex flex-col gap-6 lg:col-span-7">
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <span className="rounded-full bg-sky-200 px-3 py-1 text-xs font-bold text-sky-900">Lahore · Islamabad · Karachi</span>
                  <span className="text-sm text-slate-500">14,820 verified listings</span>
                </div>
                <h1 className="max-w-3xl text-4xl font-bold leading-tight text-slate-950 md:text-[52px] md:leading-[58px]">Verified homes, plots, and trusted dealers across Pakistan.</h1>
                <p className="mt-4 max-w-2xl text-base leading-6 text-slate-600">Search DHA, Bahria Town, and prime city sectors in PKR. Compare Marla and Kanal sizes, set instant price alerts, and connect with verified agents via WhatsApp or call.</p>
              </div>

              <div className="flex flex-col gap-4 rounded-lg border border-slate-300 bg-[#faf8ff] p-6">
                <div className="flex gap-6 border-b border-slate-300">
                  {['buy', 'rent', 'plots'].map((mode) => (
                    <button key={mode} type="button" onClick={() => setSearchMode(mode)} className={`pb-3 text-sm font-bold border-b-2 ${searchMode === mode ? 'border-blue-700 text-blue-700' : 'border-transparent text-slate-500'}`}>{mode[0].toUpperCase() + mode.slice(1)}</button>
                  ))}
                </div>
                <form className="grid grid-cols-1 items-end gap-4 md:grid-cols-12" onSubmit={(event) => { event.preventDefault(); setToast(`Searching ${searchMode} listings in DHA Phase 6, Lahore.`) }}>
                  <label className="flex flex-col gap-1 md:col-span-5"><span className="text-xs font-bold">City or housing society</span><div className="relative"><span className="material-symbols-outlined absolute left-3 top-2.5 text-[20px] text-slate-400">search</span><input type="search" defaultValue="DHA Phase 6, Lahore" className="h-11 w-full rounded border border-slate-300 bg-white pl-10 pr-3 text-sm outline-none focus:border-blue-700" /></div></label>
                  <label className="flex flex-col gap-1 md:col-span-3"><span className="text-xs font-bold">Max budget (PKR)</span><select defaultValue="750" className="h-11 rounded border border-slate-300 bg-white px-3 text-sm"><option value="250">Up to 2.5 Crore</option><option value="750">Up to 7.5 Crore</option><option value="1500">Up to 15 Crore</option><option value="any">Any budget</option></select></label>
                  <label className="flex flex-col gap-1 md:col-span-2"><span className="text-xs font-bold">Area size</span><select defaultValue="kanal" className="h-11 rounded border border-slate-300 bg-white px-3 text-sm"><option>5 Marla</option><option>10 Marla</option><option>1 Kanal</option><option>2 Kanal+</option></select></label>
                  <button type="submit" className="h-11 rounded bg-blue-800 text-sm font-bold text-white md:col-span-2">Search</button>
                </form>
              </div>
            </div>

            <Link to="/property/dha-lahore-block-k" state={{ from: '/' }} className="overflow-hidden rounded-lg border border-slate-300 bg-white text-inherit no-underline transition-shadow hover:shadow-md lg:col-span-5">
              <div className="relative aspect-[16/10] overflow-hidden"><img src={houseOneImage} alt="Modern house in DHA Phase 6, Lahore" className="h-full w-full object-cover" /><span className="absolute left-3 top-3 rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-bold">Featured · Phone &amp; Photo Verified</span></div>
              <div className="p-6"><div className="flex items-baseline justify-between"><h2 className="text-[22px] font-bold">PKR 7.25 Crore</h2><span className="text-sm font-bold text-sky-700">DHA Phase 6, Lahore</span></div><p className="mt-2 text-sm text-slate-600">1 Kanal (500 Sq Yd) · 5 Bed · 6 Bath · Brand New</p><div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-4"><strong className="text-sm">Block K, DHA Phase 6, Lahore</strong><span className="text-sm font-bold text-blue-700">View details →</span></div></div>
            </Link>
          </div>
        </section>

        <section id="listings" className="mx-auto max-w-7xl px-6 py-12">
          <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div><h2 className="text-3xl font-bold">Featured homes &amp; apartments</h2><p className="mt-1 text-sm text-slate-600">Photo- and phone-verified inventory across Lahore, Islamabad, and Karachi.</p></div>
            <div className="flex flex-col items-end gap-3"><div className="flex flex-wrap gap-2">{[['all', 'All properties'], ['house', 'Houses'], ['condo', 'Apartments']].map(([key, label]) => <button key={key} type="button" onClick={() => setFilter(key)} className={`rounded-full border px-3 py-1.5 text-sm font-bold ${filter === key ? 'border-blue-700 bg-blue-700 text-white' : 'border-slate-300 bg-white text-slate-900'}`}>{label}</button>)}</div><div className="flex rounded border border-slate-300 bg-slate-100 p-1"><button type="button" onClick={() => setView('grid')} className={`flex items-center gap-1 rounded px-3 py-1.5 text-sm font-bold ${view === 'grid' ? 'border border-slate-300 bg-white' : 'text-slate-500'}`}><span className="material-symbols-outlined text-[16px]">grid_view</span>List</button><button type="button" onClick={() => setView('map')} className={`flex items-center gap-1 rounded px-3 py-1.5 text-sm font-bold ${view === 'map' ? 'border border-slate-300 bg-white' : 'text-slate-500'}`}><span className="material-symbols-outlined text-[16px]">map</span>Map</button></div></div>
          </div>

          {view === 'grid' ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {visibleListings.map((listing) => (
                <div key={listing.id} className="relative">
                  <Link to={`/property/${listing.id}`} state={{ from: '/' }} className="block h-full text-inherit no-underline">
                    <article className="flex h-full flex-col overflow-hidden rounded-lg border border-slate-300 bg-white transition-shadow hover:shadow-md">
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <img src={listing.image} alt={listing.address} className="h-full w-full object-cover" />
                      </div>
                      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                        <div>
                          <div className="flex items-baseline justify-between">
                            <h3 className="text-[22px] font-bold">{listing.price}</h3>
                            <span className={`rounded-full px-2 py-1 text-xs font-bold ${listing.badge === 'Verified' ? 'bg-green-700 text-white' : 'bg-sky-200 text-sky-900'}`}>{listing.badge}</span>
                          </div>
                          <p className="mt-1 text-sm text-slate-600">{listing.details}</p>
                          <p className="mt-1 font-bold">{listing.address}</p>
                        </div>
                        <div className="flex items-center justify-between border-t border-slate-200 pt-3">
                          <span className="text-sm text-slate-600">{listing.size}</span>
                          <span className="text-sm font-bold text-blue-700">View details →</span>
                        </div>
                      </div>
                    </article>
                  </Link>
                  <button type="button" aria-label={`${savedProperties.some((saved) => saved.id === listing.id) ? 'Remove' : 'Save'} ${listing.address}`} aria-pressed={savedProperties.some((saved) => saved.id === listing.id)} onClick={() => saveProperty(listing)} className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded border border-slate-300 bg-white">
                    <span className="material-symbols-outlined text-[20px]">{savedProperties.some((saved) => saved.id === listing.id) ? 'bookmark' : 'bookmark_border'}</span>
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid min-h-[380px] grid-cols-1 overflow-hidden rounded-lg border border-slate-300 lg:grid-cols-12"><div className="flex min-h-[380px] flex-col justify-between bg-slate-100 p-8 lg:col-span-8"><strong>Pakistan Society &amp; Sector Map</strong><p className="text-sm text-slate-600">Select a property pin to view society and agent details.</p></div><aside className="flex flex-col justify-between gap-6 p-6 lg:col-span-4"><div><p className="text-xs font-bold text-sky-700">Selected on map</p><h3 className="mt-2 text-xl font-bold">Block K, DHA Phase 6</h3><p className="mt-2 text-xl font-bold text-blue-700">PKR 7.25 Crore</p></div><a href={whatsappUrl('923008421904', 'Assalam-o-Alaikum Hamza, I am interested in Block K, DHA Phase 6.')} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center rounded bg-blue-800 py-3 text-sm font-bold text-white no-underline hover:bg-blue-700">WhatsApp / Book visit</a></aside></div>
          )}
        </section>

        <section className="border-y border-slate-200 bg-slate-100">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-12 lg:grid-cols-12">
            <div id="mortgage" className="rounded-lg border border-slate-300 bg-white p-8 lg:col-span-7"><h2 className="text-3xl font-bold">Home finance calculator (PKR)</h2><p className="mt-1 text-sm text-slate-600">Estimate monthly Islamic or conventional bank installments.</p><div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-12"><div className="flex flex-col gap-4 md:col-span-7"><label className="flex flex-col gap-2"><div className="flex justify-between text-xs font-bold"><span>Property price (Crore PKR)</span><strong>PKR {(price / 100).toFixed(2)} Crore</strong></div><input type="range" min="100" max="1500" step="25" value={price} onChange={(event) => setPrice(Number(event.target.value))} /></label><div className="grid grid-cols-2 gap-4"><label className="flex flex-col gap-1 text-xs font-bold"><span>Down payment (%)</span><input type="number" min="15" max="80" value={down} onChange={(event) => setDown(Math.min(Math.max(Number(event.target.value), 15), 80))} className="h-10 rounded border border-slate-300 px-3" /></label><label className="flex flex-col gap-1 text-xs font-bold"><span>Markup rate (% / yr)</span><input type="number" min="5" max="28" step="0.25" value={rate} onChange={(event) => setRate(Math.min(Math.max(Number(event.target.value), 5), 28))} className="h-10 rounded border border-slate-300 px-3" /></label></div><label className="flex flex-col gap-1 text-xs font-bold"><span>Financing tenure</span><select value={term} onChange={(event) => setTerm(Number(event.target.value))} className="h-10 rounded border border-slate-300 px-3"><option value="20">20 years</option><option value="15">15 years</option><option value="10">10 years</option></select></label></div><div className="rounded border border-slate-300 bg-slate-50 p-6 md:col-span-5"><p className="text-xs font-bold text-slate-500">Estimated monthly installment</p><strong className="mt-2 block text-[22px] text-blue-800">PKR {mortgage.monthly.toFixed(2)} Lac / mo</strong><dl className="mt-4 flex flex-col gap-2 border-t border-slate-300 pt-4 text-sm"><div className="flex justify-between"><dt>Financed amount</dt><dd>{(mortgage.financed / 100).toFixed(2)} Crore</dd></div><div className="flex justify-between"><dt>Down payment</dt><dd>{(mortgage.downAmount / 100).toFixed(2)} Crore</dd></div></dl></div></div></div>
            <div id="valuation" className="flex flex-col justify-between rounded-lg border border-slate-300 bg-white p-8 lg:col-span-5"><div><h2 className="text-3xl font-bold">Free property valuation</h2><p className="mt-1 text-sm text-slate-600">Check current market rates for any Pakistani housing society.</p></div><form className="mt-6 flex flex-col gap-4" onSubmit={(event) => { event.preventDefault(); setToast(`Updated valuation for ${valuationAddress}.`) }}><label className="flex flex-col gap-1 text-xs font-bold"><span>Society, phase, and plot size</span><input type="text" value={valuationAddress} onChange={(event) => setValuationAddress(event.target.value)} className="h-11 rounded border border-slate-300 px-3 text-sm" /></label><div className="rounded border border-slate-300 bg-slate-50 p-4"><p className="text-xs font-bold text-sky-700">Estimated market range</p><strong className="mt-1 block text-[22px]">PKR 4.10 – 4.45 Crore</strong><p className="mt-1 text-sm text-slate-600">+9.2% annual appreciation · High buyer demand</p></div><button type="submit" className="h-11 rounded bg-blue-800 text-sm font-bold text-white">Check current value</button></form></div>
          </div>
        </section>

        <section id="insights" className="mx-auto max-w-7xl px-6 py-12"><div className="mb-6 flex items-end justify-between"><div><h2 className="text-3xl font-bold">Top areas &amp; market rates</h2><p className="mt-1 text-sm text-slate-600">Average 10 Marla &amp; 1 Kanal prices across Pakistan.</p></div><span className="text-sm text-slate-500">Updated Dec 2026</span></div><div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">{areas.map(([name, change, priceValue, detail]) => <a key={name} href="#listings" className="rounded-lg border border-slate-300 bg-white p-6 no-underline"><div className="flex items-center justify-between"><h3 className="font-bold text-slate-900">{name}</h3><span className="text-xs font-bold text-green-700">{change}</span></div><strong className="mt-6 block text-[22px] text-slate-900">{priceValue}</strong><p className="mt-1 text-sm text-slate-600">{detail}</p></a>)}</div></section>

        <section id="agents" className="border-t border-slate-200 bg-white"><div className="mx-auto max-w-7xl px-6 py-12"><div className="mb-6"><h2 className="text-3xl font-bold">Verified property advisors</h2><p className="mt-1 text-sm text-slate-600">Connect via WhatsApp, direct call, or schedule a site visit.</p></div><div className="grid grid-cols-1 gap-6 md:grid-cols-2"><article className="rounded-lg border border-slate-300 bg-white p-6"><h3 className="text-lg font-bold">Hamza Tariq</h3><p className="text-sm text-sky-700">DHA Phases 5–8 &amp; Gulberg, Lahore</p><p className="mt-1 text-sm text-slate-600">+92 300 8421904 · 4.9 ★</p><div className="mt-4 grid grid-cols-2 gap-2"><a href={whatsappUrl('923008421904', 'Assalam-o-Alaikum Hamza, I found your profile on EstateHub and would like to know more about your property services.')} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center rounded bg-green-700 py-2 text-sm font-bold text-white no-underline hover:bg-green-800">WhatsApp</a><button type="button" onClick={() => setToast('Call request sent to Hamza.')} className="rounded border border-slate-300 py-2 text-sm font-bold">Call / Book visit</button></div></article><article className="rounded-lg border border-slate-300 bg-white p-6"><h3 className="text-lg font-bold">Ayesha Siddiqui</h3><p className="text-sm text-sky-700">F-6, F-7 &amp; DHA Phase 2, Islamabad</p><p className="mt-1 text-sm text-slate-600">+92 321 5190842 · 5.0 ★</p><div className="mt-4 grid grid-cols-2 gap-2"><a href={whatsappUrl('923215190842', 'Assalam-o-Alaikum Ayesha, I found your profile on EstateHub and would like to know more about your property services.')} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center rounded bg-green-700 py-2 text-sm font-bold text-white no-underline hover:bg-green-800">WhatsApp</a><button type="button" onClick={() => setToast('Call request sent to Ayesha.')} className="rounded border border-slate-300 py-2 text-sm font-bold">Call / Book visit</button></div></article></div></div></section>
      </main>

      {toast && <div role="status" className="fixed bottom-6 right-6 z-50 flex max-w-sm items-center gap-4 rounded border border-slate-600 bg-slate-800 px-5 py-3 text-sm text-white shadow-xl"><span>{toast}</span><button type="button" onClick={() => setToast('')} className="font-bold text-blue-300">Dismiss</button></div>}
    </div>
  )
}
