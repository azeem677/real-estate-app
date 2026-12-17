import { useState } from 'react'
import { Link } from 'react-router-dom'
import houseOneImage from '../assets/house 1.avif'
import houseTwoImage from '../assets/house 2.jpg'

const societies = [
  { name: 'DHA Lahore (Phases 6–9)', status: 'Possession', detail: '5 Marla, 10 Marla & 1 Kanal plots · Underground utilities', price: 'From PKR 1.45 Cr', count: '2,140 plots' },
  { name: 'Bahria Town Islamabad', status: 'RDA Approved', detail: 'Phases 7 & 8 · Commercial & residential plots', price: 'From PKR 78 Lac', count: '1,890 plots' },
  { name: 'DHA Karachi (Phase 8)', status: 'Transfer Ready', detail: '300, 500 & 1,000 Sq Yd · Coastal & Zulfiqar zones', price: 'From PKR 4.20 Cr', count: '1,120 plots' },
]

const plots = [
  { society: 'DHA', city: 'Lahore', price: 'PKR 4.10 Crore', size: '1 Kanal (500 Sq Yd) · Residential Plot', address: 'Block L, DHA Phase 6, Lahore', status: 'Corner · Park facing', badge: 'Possession ready', badgeStyle: 'bg-green-700 text-white', image: 'https://lh3.googleusercontent.com/aida/ALJJyrBs_xF7eLyV-vn3gIjCpP7fQ0zWZ_7tYEjloVXGdS3q6lrMeq00HMR7BSZMUh33XYFkPw9ysJfnpIFKUB58UvqmZckn9_i_GZjohmJGeOMpKkwFVypf2DihRZJydlOuHX6jnkOujUXrbBK0rrUsfVDovj8l4DC5s1apN7OVOC6rNjB4FCFxOdJ7T09NTS3Td2mrWsTD56x3Ds31tgaaYIfBF702qKQeD7dSGPmH93lI02YrGDOu28ogTzS_FQ' },
  { society: 'Bahria Town', city: 'Rawalpindi', price: 'PKR 1.85 Crore', size: '10 Marla (250 Sq Yd) · Residential Plot', address: 'Sector E, Bahria Town Phase 8, Rawalpindi', status: '50 ft road · Gas & Elec', badge: 'Balloted', badgeStyle: 'bg-sky-200 text-sky-900', image: houseTwoImage },
  { society: 'Park View', city: 'Lahore', price: 'PKR 95 Lac', size: '5 Marla (125 Sq Yd) · Tulip Block', address: 'Park View City, Multan Road, Lahore', status: 'On-ground · Ready', badge: 'LDA Approved', badgeStyle: 'bg-green-700 text-white', image: houseOneImage },
  { society: 'DHA', city: 'Karachi', price: 'PKR 6.80 Crore', size: '500 Sq Yd · Residential Plot', address: 'Zone B, DHA Phase 8, Karachi', status: 'West open · Transfer ready', badge: 'Verified', badgeStyle: 'bg-green-700 text-white', image: 'https://lh3.googleusercontent.com/aida/ALJJyrDW_YnEnGomJ6nx3q2CldgO3dJDDxCEsRq9gpldnSGCfX413nhldOnU-YhSXHeqzzduvryUmUvmNODb8yPtAUGIJ-baja9qc8cY8XjVUlfyMZ8yyAAGKcKbXKKYkjhKZeXpjtOEzSdhYakazkY5TGv2snI7djBNTGdtdkSOTKDq2FkQ1sep-hKJzCmRjumPdAGriozy4oJq8fMkHEOCQ_Q1XV9FhXFw9Fi-H1ZQocp_Pa1DPgYb5A6L_bmabDTnqjc' },
  { society: 'CDA', city: 'Islamabad', price: 'PKR 2.65 Crore', size: '10 Marla · Executive Block', address: 'Gulberg Residencia, Islamabad', status: 'Main boulevard', badge: 'CDA Approved', badgeStyle: 'bg-sky-200 text-sky-900', image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80' },
  { society: 'DHA', city: 'Lahore', price: 'PKR 3.25 Crore', size: '1 Kanal (500 Sq Yd) · Block T', address: 'Block T, DHA Phase 7, Lahore', status: 'Near Ring Road', badge: 'Direct owner', badgeStyle: 'bg-white text-slate-900 border border-slate-300', image: houseTwoImage },
]

function plotProperty(plot, index) {
  return {
    ...plot,
    id: `plot-${index + 1}`,
    category: 'plot',
    details: plot.size,
    overview: `${plot.size} at ${plot.address}. ${plot.status}.`,
  }
}

export default function PlotsPage() {
  const [filter, setFilter] = useState('All Plots')
  const [view, setView] = useState('list')
  const [sort, setSort] = useState('Newest verified')
  const [toast, setToast] = useState('')

  const visiblePlots = [...plots]
    .filter((plot) => filter === 'All Plots' || filter === 'DHA' ? plot.society === 'DHA' || filter === 'All Plots' : plot.society === filter)
    .sort((a, b) => {
      if (sort === 'Price: Low to High') return parseFloat(a.price.match(/[\d.]+/)?.[0] || 0) - parseFloat(b.price.match(/[\d.]+/)?.[0] || 0)
      if (sort === 'Price: High to Low') return parseFloat(b.price.match(/[\d.]+/)?.[0] || 0) - parseFloat(a.price.match(/[\d.]+/)?.[0] || 0)
      return 0
    })

  const chips = ['All Plots', 'DHA', 'Bahria Town', 'CDA / Capital', '5 Marla', '10 Marla', '1 Kanal']

  return (
    <div className="min-h-screen bg-[#faf8ff] text-slate-900">
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 py-8">
        <section className="flex flex-col gap-4 border-b border-slate-200 pb-6">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="mb-1 text-sm font-medium text-sky-700">Pakistan · 9,240 verified plots &amp; 48 approved societies</p>
              <h1 className="text-[28px] font-bold leading-9 md:text-[36px]">Residential plots &amp; housing societies in Pakistan</h1>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => setToast('Plot alert created.')} className="flex items-center gap-2 rounded border border-blue-700 bg-slate-50 px-3 py-2 text-sm font-bold text-blue-700">
                <span className="material-symbols-outlined text-[18px]">notifications_active</span>Set plot alert
              </button>

              <label className="flex items-center gap-2 text-sm"><span className="font-bold text-slate-600">Sort</span><select value={sort} onChange={(event) => setSort(event.target.value)} className="rounded border border-slate-300 bg-white px-3 py-2 text-sm"><option>Newest verified</option><option>Price: Low to High</option><option>Price: High to Low</option><option>Plot Size: Marla / Kanal</option></select></label>

              <div className="flex rounded border border-slate-300 bg-slate-100 p-1">
                <button type="button" aria-pressed={view === 'list'} onClick={() => setView('list')} className={`flex items-center gap-1 rounded px-3 py-1.5 text-sm font-bold ${view === 'list' ? 'border border-slate-300 bg-white text-slate-950' : 'text-slate-500'}`}><span className="material-symbols-outlined text-[16px]">grid_view</span>List</button>
                <button type="button" aria-pressed={view === 'map'} onClick={() => setView('map')} className={`flex items-center gap-1 rounded px-3 py-1.5 text-sm font-bold ${view === 'map' ? 'border border-slate-300 bg-white text-slate-950' : 'text-slate-500'}`}><span className="material-symbols-outlined text-[16px]">map</span>Map</button>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">{chips.map((chip) => <button key={chip} type="button" onClick={() => setFilter(chip)} className={`rounded-full border px-3 py-1.5 text-sm font-bold ${filter === chip ? 'border-blue-700 bg-blue-700 text-white' : 'border-slate-300 bg-white text-slate-900 hover:bg-slate-100'}`}>{chip === 'All Plots' ? 'All Plots (6)' : chip}</button>)}</div>
        </section>

        <section className="flex flex-col gap-4">
          <div className="flex items-baseline justify-between gap-4"><h2 className="text-xl font-bold">Top NOC-approved housing societies</h2><span className="text-sm font-bold text-sky-700">LDA · CDA · SBCA verified</span></div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">{societies.map((society) => <article key={society.name} className="rounded-lg border border-slate-300 bg-white p-6"><div className="flex items-center justify-between gap-3"><h3 className="font-bold">{society.name}</h3><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${society.status === 'RDA Approved' ? 'bg-sky-200 text-sky-900' : 'bg-green-700 text-white'}`}>{society.status}</span></div><p className="mt-3 text-sm text-slate-600">{society.detail}</p><div className="mt-4 flex items-center justify-between border-t border-slate-200 pt-3 text-sm"><span>{society.price}</span><span className="font-bold text-blue-700">{society.count}</span></div></article>)}</div>
        </section>

        {view === 'list' ? (
          <section className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">{visiblePlots.map((plot) => { const index = plots.indexOf(plot); const property = plotProperty(plot, index); return <Link key={plot.address} to={`/property/${property.id}`} state={{ from: '/plots', property }} className="flex h-full flex-col overflow-hidden rounded-lg border border-slate-300 bg-white text-inherit no-underline transition-shadow hover:shadow-md"><div className="relative aspect-[16/10] overflow-hidden bg-slate-100"><img src={plot.image} alt={plot.address} className="h-full w-full object-cover" /><span className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-bold ${plot.badgeStyle}`}>{plot.badge}</span></div><div className="flex flex-1 flex-col justify-between gap-4 p-5"><div><div className="flex items-baseline justify-between gap-2"><h2 className="text-[22px] font-bold tabular-nums">{plot.price}</h2><span className="text-sm font-bold text-sky-700">{plot.city}</span></div><p className="mt-1 text-sm text-slate-600">{plot.size}</p><p className="mt-1 text-base font-bold">{plot.address}</p></div><div className="flex items-center justify-between border-t border-slate-200 pt-3"><span className="text-sm text-slate-600">{plot.status}</span><span className="text-sm font-bold text-blue-700">View plot →</span></div></div></Link> })}</section>
        ) : (
          <section className="grid min-h-[420px] grid-cols-1 overflow-hidden rounded-lg border border-slate-300 bg-slate-100 lg:grid-cols-[2fr_1fr]"><div className="flex min-h-[420px] flex-col justify-between p-8"><div className="flex justify-between"><strong>Pakistan Plot Map</strong><span className="text-sm text-slate-600">{visiblePlots.length} pinned plots</span></div><p className="text-sm text-slate-600">Select a pin to inspect society approval and possession status.</p></div><aside className="flex flex-col justify-between gap-6 border-t border-slate-300 bg-white p-6 lg:border-l lg:border-t-0"><div><p className="text-xs font-bold text-sky-700">Selected plot</p><h2 className="mt-2 text-xl font-bold">Block L, DHA Phase 6</h2><p className="mt-2 text-xl font-bold text-blue-700">PKR 4.10 Crore</p></div><button type="button" onClick={() => setToast('Plot visit request sent.')} className="rounded bg-blue-800 py-3 text-sm font-bold text-white">WhatsApp / Book visit</button></aside></section>
        )}

        <nav aria-label="Plot listing pages" className="flex flex-col items-start justify-between gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center"><p className="text-sm text-slate-600">Showing 1–{visiblePlots.length} of 9,240 verified plots</p><div className="flex items-center gap-2"><button type="button" disabled className="cursor-not-allowed rounded border border-slate-300 bg-slate-100 px-3 py-1.5 text-sm font-bold text-slate-400">Previous</button>{[1, 2, 3].map((page) => <button key={page} type="button" onClick={() => setToast(`Page ${page} opened.`)} className={`rounded px-3 py-1.5 text-sm font-bold ${page === 1 ? 'bg-blue-700 text-white' : 'border border-slate-300 bg-white text-slate-900'}`}>{page}</button>)}<button type="button" onClick={() => setToast('Next page opened.')} className="rounded border border-slate-300 bg-white px-3 py-1.5 text-sm font-bold">Next</button></div></nav>
      </main>

      {toast && <div role="status" className="fixed bottom-6 right-6 z-50 flex max-w-sm items-center gap-4 rounded border border-slate-600 bg-slate-800 px-5 py-3 text-sm text-white shadow-xl"><span>{toast}</span><button type="button" onClick={() => setToast('')} className="font-bold text-blue-300">Dismiss</button></div>}
    </div>
  )
}
