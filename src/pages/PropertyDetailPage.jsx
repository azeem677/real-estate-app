import { useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { getPropertyById } from '../data/propertyListings.js'
import { toggleSavedProperty, useSavedProperties } from '../data/savedProperties.js'
import houseOneImage from '../assets/house 1.avif'
import houseTwoImage from '../assets/house 2.jpg'

export default function PropertyDetailPage() {
  const { propertyId } = useParams()
  const location = useLocation()
  const property = getPropertyById(propertyId) || location.state?.property
  const [requestSent, setRequestSent] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')
  const savedProperties = useSavedProperties()

  if (!property) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-7xl flex-col items-start justify-center gap-4 px-6 py-12">
        <h1 className="text-3xl font-bold">Property not found</h1>
        <p className="text-slate-600">This property may have been removed or the link may be incorrect.</p>
        <Link to="/buy" className="font-bold text-blue-700 no-underline">Back to listings</Link>
      </main>
    )
  }

  const backPath = location.state?.from || '/buy'
  const photos = [property.image, houseTwoImage, houseOneImage]
  const isSaved = savedProperties.some((savedProperty) => savedProperty.id === property.id)

  const handleSave = () => {
    try {
      const saved = toggleSavedProperty(property)
      setSaveMessage(saved ? 'Property saved to your shortlist.' : 'Property removed from your shortlist.')
    } catch {
      setSaveMessage('Could not update saved properties. Check browser storage settings and try again.')
    }
  }

  return (
    <main className="min-h-screen bg-[#faf8ff] text-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <Link to={backPath} className="text-sm font-bold text-slate-700 no-underline hover:text-blue-700">← Back to listings</Link>
          <button type="button" onClick={handleSave} aria-pressed={isSaved} className="rounded border border-slate-300 bg-white px-4 py-2 text-sm font-bold">
            {isSaved ? '♥ Saved' : '♡ Save listing'}
          </button>
        </div>
        {saveMessage && <p role="status" className="mb-4 text-sm font-medium text-slate-600">{saveMessage}</p>}

        <section aria-label="Property photos" className="grid gap-3 overflow-hidden rounded-lg md:grid-cols-[2fr_1fr]">
          <img src={photos[0]} alt={`${property.address} exterior`} className="h-64 w-full object-cover sm:h-96" />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
            <img src={photos[1]} alt="Property interior" className="h-32 w-full object-cover sm:h-[186px] md:h-[186px]" />
            <img src={photos[2]} alt="Property living space" className="h-32 w-full object-cover sm:h-[186px] md:h-[186px]" />
          </div>
        </section>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(300px,0.9fr)]">
          <div className="flex flex-col gap-6">
            <section className="border-b border-slate-200 pb-5">
              <div className="mb-2 flex flex-wrap gap-2">
                <span className="rounded-full bg-green-700 px-3 py-1 text-xs font-bold text-white">{property.badge}</span>
                <span className="rounded-full bg-sky-200 px-3 py-1 text-xs font-bold text-sky-900">{property.status}</span>
              </div>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h1 className="max-w-3xl text-2xl font-bold leading-tight sm:text-3xl">{property.details.split(' · ').slice(0, 2).join(' ')} in {property.address}</h1>
                <p className="whitespace-nowrap text-xl font-bold text-blue-800">{property.price}</p>
              </div>
              <p className="mt-2 text-sm text-slate-600">{property.address}</p>
            </section>

            <section aria-label="Property highlights" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ['Plot size', property.size],
                ['Bedrooms', property.details.match(/\d+ Bed/)?.[0]?.replace(' Bed', '') || '—'],
                ['Bathrooms', property.details.match(/\d+ Bath/)?.[0]?.replace(' Bath', '') || '—'],
                ['Listing ID', property.id.toUpperCase()],
              ].map(([label, value]) => (
                <div key={label} className="rounded border border-slate-200 bg-white p-3">
                  <p className="text-xs text-slate-500">{label}</p>
                  <p className="mt-1 break-words text-sm font-bold">{value}</p>
                </div>
              ))}
            </section>

            <section className="rounded-lg border border-slate-200 bg-white p-5 sm:p-6">
              <h2 className="text-xl font-bold">Property overview</h2>
              <p className="mt-3 text-sm leading-6 text-slate-700">{property.overview}</p>
            </section>

            <section className="rounded-lg border border-slate-200 bg-white p-5 sm:p-6">
              <h2 className="text-xl font-bold">Specifications &amp; society details</h2>
              <dl className="mt-4 grid grid-cols-1 gap-x-8 sm:grid-cols-2">
                {[
                  ['City & society', `${property.city} · ${property.address.split(',').slice(0, -1).join(',')}`],
                  ['Property type', property.category === 'condo' ? 'Apartment' : property.category === 'rental' ? 'Rental' : property.category === 'plot' ? 'Plot' : 'House'],
                  ['Area', property.size],
                  ['Possession / status', property.status],
                  ['Bedrooms & baths', property.details.match(/\d+ Bed · \d+ Bath/)?.[0] || property.details],
                  ['Listing', property.badge],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between gap-4 border-t border-slate-100 py-3 text-sm">
                    <dt className="text-slate-500">{label}</dt>
                    <dd className="text-right font-bold">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          <aside className="rounded-lg border border-slate-200 bg-white p-5 lg:sticky lg:top-20">
            <p className="text-xs font-bold text-sky-700">Verified EstateHub advisor</p>
            <h2 className="mt-1 text-lg font-bold">Hamza Tariq</h2>
            <p className="mt-1 text-sm text-slate-600">{property.city} property advisor · 4.9 ★</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <a href="https://wa.me/923008421904" className="rounded bg-green-700 py-2.5 text-center text-sm font-bold text-white no-underline">WhatsApp</a>
              <a href="tel:+923008421904" className="rounded border border-slate-300 py-2.5 text-center text-sm font-bold text-slate-900 no-underline">Call advisor</a>
            </div>
            <form onSubmit={(event) => { event.preventDefault(); setRequestSent(true) }} className="mt-5 border-t border-slate-200 pt-4">
              <h3 className="text-lg font-bold">Book a site visit</h3>
              <label className="mt-3 flex flex-col gap-1 text-xs font-bold">
                Preferred date
                <input required type="date" min={new Date().toISOString().slice(0, 10)} className="h-10 rounded border border-slate-300 px-3 text-sm font-normal" />
              </label>
              <label className="mt-3 flex flex-col gap-1 text-xs font-bold">
                Your mobile number
                <input required type="tel" placeholder="+92 300 1234567" className="h-10 rounded border border-slate-300 px-3 text-sm font-normal" />
              </label>
              <button type="submit" className="mt-3 w-full rounded bg-blue-800 py-2.5 text-sm font-bold text-white">Send visit request</button>
              {requestSent && <p role="status" className="mt-3 text-sm font-medium text-green-700">Your visit request is ready. The advisor will contact you to confirm.</p>}
            </form>
          </aside>
        </div>
      </div>
    </main>
  )
}
