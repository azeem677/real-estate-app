import { useMemo, useState } from 'react'

const cityBenchmarks = [
  { city: 'Lahore', trend: '+8.4% YoY', average: 'PKR 2.45 Cr', detail: '10 Marla avg · DHA & Bahria' },
  { city: 'Islamabad', trend: '+6.1% YoY', average: 'PKR 3.80 Cr', detail: '10 Marla avg · CDA & DHA' },
  { city: 'Karachi', trend: '+5.3% YoY', average: 'PKR 9.40 Cr', detail: '500 Sq Yd avg · DHA & Clifton' },
  { city: 'Rawalpindi', trend: '+7.2% YoY', average: 'PKR 1.72 Cr', detail: '10 Marla avg · Bahria Ph 7–8' },
]

const areaRows = [
  { society: 'DHA Phase 6', city: 'Lahore', five: 'PKR 1.85 Cr', ten: 'PKR 3.10 Cr', kanal: 'PKR 6.80 Cr', trend: '+8.4%', yield: '4.1%' },
  { society: 'Bahria Town Sector C', city: 'Lahore', five: 'PKR 92 Lac', ten: 'PKR 1.75 Cr', kanal: 'PKR 3.65 Cr', trend: '+7.2%', yield: '4.6%' },
  { society: 'Sector F-7/2', city: 'Islamabad', five: '—', ten: 'PKR 6.40 Cr', kanal: 'PKR 13.50 Cr', trend: '+6.1%', yield: '3.4%' },
  { society: 'DHA Phase 2', city: 'Islamabad', five: 'PKR 1.15 Cr', ten: 'PKR 2.25 Cr', kanal: 'PKR 4.40 Cr', trend: '+6.8%', yield: '4.2%' },
  { society: 'DHA Phase 8', city: 'Karachi', five: '—', ten: 'PKR 4.85 Cr', kanal: 'PKR 9.40 Cr', trend: '+5.3%', yield: '3.9%' },
  { society: 'Clifton Block 2', city: 'Karachi', five: 'PKR 2.60 Cr', ten: 'PKR 5.10 Cr', kanal: 'PKR 10.20 Cr', trend: '+4.9%', yield: '4.5%' },
  { society: 'Bahria Town Phase 8', city: 'Rawalpindi', five: 'PKR 78 Lac', ten: 'PKR 1.72 Cr', kanal: 'PKR 3.15 Cr', trend: '+7.5%', yield: '4.8%' },
  { society: 'Park View City', city: 'Lahore', five: 'PKR 95 Lac', ten: 'PKR 1.80 Cr', kanal: 'PKR 3.40 Cr', trend: '+9.1%', yield: '4.3%' },
]

export default function AreaRatesPage() {
  const [city, setCity] = useState('All Cities')
  const [propertyType, setPropertyType] = useState('Residential Plots')
  const [society, setSociety] = useState('DHA Phase 6, Lahore')
  const [plotSize, setPlotSize] = useState('10 Marla')
  const [toast, setToast] = useState('')

  const filteredBenchmarks = useMemo(
    () => city === 'All Cities' ? cityBenchmarks : cityBenchmarks.filter((item) => item.city === city),
    [city]
  )

  const filteredRows = useMemo(
    () => city === 'All Cities' ? areaRows : areaRows.filter((item) => item.city === city),
    [city]
  )

  const cityChips = ['All Cities', 'Lahore', 'Islamabad', 'Karachi', 'Rawalpindi']

  return (
    <div className="min-h-screen bg-[#faf8ff] text-slate-900">
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-8">
        <section className="border-b border-slate-200 pb-6">
          <p className="mb-2 text-sm font-bold text-sky-700">Pakistan · Updated Dec 2026 · Verified Market Index</p>
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <h1 className="text-[28px] font-bold leading-9 md:text-[36px]">Area rates &amp; per-marla price index in Pakistan</h1>
            <label className="flex items-center gap-2 text-sm"><span className="font-bold text-slate-600">Property type</span><select value={propertyType} onChange={(event) => setPropertyType(event.target.value)} className="rounded border border-slate-300 bg-white px-3 py-2 text-sm"><option>Residential Plots</option><option>Built Houses</option><option>Apartments (Per Sq Ft)</option></select></label>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">{cityChips.map((chip) => <button key={chip} type="button" onClick={() => setCity(chip)} className={`rounded-full border px-3 py-1.5 text-sm font-bold ${city === chip ? 'border-blue-700 bg-blue-700 text-white' : 'border-slate-300 bg-white text-slate-900'}`}>{chip}</button>)}</div>
        </section>

        <section className="flex flex-col gap-4">
          <div className="flex items-baseline justify-between gap-4"><h2 className="text-[26px] font-bold">City-wide benchmark rates</h2><span className="text-sm font-bold text-sky-700">10 Marla / 500 Sq Yd avg</span></div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredBenchmarks.map((item) => <article key={item.city} className="rounded-lg border border-slate-300 bg-white p-6"><div className="flex items-center justify-between"><h3 className="font-bold">{item.city}</h3><span className="rounded-full bg-green-700 px-2 py-1 text-xs font-bold text-white">{item.trend}</span></div><strong className="mt-5 block text-[26px] text-blue-800 tabular-nums">{item.average}</strong><p className="mt-1 text-sm text-slate-600">{item.detail}</p></article>)}
          </div>
        </section>

        <section className="flex flex-col gap-4">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline"><h2 className="text-[26px] font-bold">Society &amp; sector price breakdown (PKR)</h2><span className="text-sm text-slate-600">Based on 14,820 verified listings</span></div>
          <div className="overflow-x-auto rounded-lg border border-slate-300 bg-white">
            <table className="w-full min-w-[900px] border-collapse text-left">
              <thead className="bg-slate-100 text-sm text-slate-600"><tr><th className="px-4 py-3">Society / Sector</th><th className="px-4 py-3">City</th><th className="px-4 py-3">5 Marla / 125 Sq Yd</th><th className="px-4 py-3">10 Marla / 250 Sq Yd</th><th className="px-4 py-3">1 Kanal / 500 Sq Yd</th><th className="px-4 py-3">1-Yr Trend</th><th className="px-4 py-3">Rental Yield</th></tr></thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                {filteredRows.map((row) => <tr key={row.society} className="hover:bg-slate-50"><td className="px-4 py-3 font-bold">{row.society}</td><td className="px-4 py-3 text-slate-600">{row.city}</td><td className="px-4 py-3 tabular-nums">{row.five}</td><td className="px-4 py-3 tabular-nums">{row.ten}</td><td className="px-4 py-3 font-bold tabular-nums text-blue-700">{row.kanal}</td><td className="px-4 py-3 font-bold tabular-nums text-green-700">{row.trend}</td><td className="px-4 py-3 tabular-nums">{row.yield}</td></tr>)}
              </tbody>
            </table>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <article className="flex flex-col justify-between gap-5 rounded-lg border border-slate-300 bg-white p-8"><div><p className="text-sm font-bold text-sky-700">FBR &amp; DC Valuation Guide</p><h2 className="mt-2 text-[26px] font-bold">DC rate vs open market rate</h2><p className="mt-3 text-sm leading-6 text-slate-600">Stamp duty and transfer taxes in Punjab, ICT, and Sindh are calculated on official DC / FBR valuation tables, which typically sit 25–40% below open market PKR prices.</p></div><div className="flex items-center justify-between border-t border-slate-200 pt-4"><span className="text-sm text-slate-600">2026 FBR tables included</span><button type="button" onClick={() => setToast('FBR / DC schedule opened.')} className="text-sm font-bold text-blue-700">View FBR / DC schedule</button></div></article>

          <article className="flex flex-col justify-between gap-5 rounded-lg border border-slate-300 bg-white p-8"><div><p className="text-sm font-bold text-sky-700">Instant Market Estimate</p><h2 className="mt-2 text-[26px] font-bold">Check your plot or home rate</h2><div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2"><input value={society} onChange={(event) => setSociety(event.target.value)} aria-label="Society or sector" className="h-11 rounded border border-slate-300 px-3 text-sm" /><select value={plotSize} onChange={(event) => setPlotSize(event.target.value)} aria-label="Plot size" className="h-11 rounded border border-slate-300 px-3 text-sm"><option>5 Marla</option><option>10 Marla</option><option>1 Kanal</option><option>2 Kanal</option></select></div></div><button type="button" onClick={() => setToast(`Market rate checked for ${society}, ${plotSize}.`)} className="w-full rounded bg-blue-800 py-3 text-sm font-bold text-white">Check current market rate</button></article>
        </section>
      </main>

      {toast && <div role="status" className="fixed bottom-6 right-6 z-50 flex max-w-sm items-center gap-4 rounded border border-slate-600 bg-slate-800 px-5 py-3 text-sm text-white shadow-xl"><span>{toast}</span><button type="button" onClick={() => setToast('')} className="font-bold text-blue-300">Dismiss</button></div>}
    </div>
  )
}
