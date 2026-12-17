import { useState } from 'react'
import { Link } from 'react-router-dom'
import { toggleSavedProperty, useSavedProperties } from '../data/savedProperties.js'

const tabs = ['Saved Listings', 'Price Alerts', 'Scheduled Visits']

export default function SavedPropertiesPage() {
  const savedProperties = useSavedProperties()
  const [activeTab, setActiveTab] = useState(tabs[0])
  const [message, setMessage] = useState('')

  const removeSavedProperty = (property) => {
    try {
      toggleSavedProperty(property)
      setMessage(`${property.address} removed from saved properties.`)
    } catch {
      setMessage('Could not update saved properties. Check browser storage settings and try again.')
    }
  }

  return (
    <main className="min-h-screen bg-[#faf8ff] text-slate-900">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6">
        <section className="flex flex-col gap-4 border-b border-slate-200 pb-5">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-medium text-sky-700">Your shortlist · Saved on this device</p>
              <h1 className="mt-1 text-3xl font-bold sm:text-4xl">Saved properties &amp; price alerts</h1>
            </div>
            <Link to="/buy" className="inline-flex items-center justify-center gap-2 self-start rounded border border-blue-700 bg-white px-4 py-2 text-sm font-bold text-blue-700 no-underline hover:bg-blue-50 md:self-auto">
              <span className="material-symbols-outlined text-base">add</span>
              Browse more listings
            </Link>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Saved items">
            {tabs.map((tab) => (
              <button key={tab} type="button" role="tab" aria-selected={activeTab === tab} onClick={() => setActiveTab(tab)} className={`rounded-full border px-3 py-1.5 text-sm font-bold ${activeTab === tab ? 'border-blue-800 bg-blue-800 text-white' : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'}`}>
                {tab}{tab === 'Saved Listings' ? ` (${savedProperties.length})` : ' (0)'}
              </button>
            ))}
          </div>
        </section>

        {message && <p role="status" className="text-sm font-medium text-slate-600">{message}</p>}

        {activeTab === 'Saved Listings' ? (
          <>
            <section aria-labelledby="saved-listings-heading" className="flex flex-col gap-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 id="saved-listings-heading" className="text-xl font-bold">Shortlisted properties</h2>
                <span className="text-sm text-slate-600">{savedProperties.length} saved {savedProperties.length === 1 ? 'item' : 'items'}</span>
              </div>

              {savedProperties.length ? (
                <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {savedProperties.map((property) => (
                    <article key={property.id} className="flex h-full flex-col overflow-hidden rounded border border-slate-300 bg-white">
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                        <img src={property.image} alt={property.address} className="h-full w-full object-cover" />
                        <span className="absolute left-3 top-3 rounded-full bg-green-700 px-2.5 py-1 text-xs font-bold text-white">{property.badge || 'Saved'}</span>
                        <button type="button" aria-label={`Remove ${property.address} from saved`} onClick={() => removeSavedProperty(property)} className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full border border-slate-300 bg-white text-blue-700">
                          <span className="material-symbols-outlined text-[18px]">bookmark</span>
                        </button>
                      </div>
                      <div className="flex flex-1 flex-col justify-between gap-4 p-4">
                        <div>
                          <div className="flex items-baseline justify-between gap-2">
                            <h3 className="text-lg font-bold tabular-nums">{property.price || property.rent}</h3>
                            <span className="text-xs font-bold text-sky-700">{property.category === 'rental' ? 'Rent' : 'Buy'} · {property.city}</span>
                          </div>
                          <p className="text-sm text-slate-600">{property.details || property.size}</p>
                          <p className="mt-1 text-sm font-bold">{property.address}</p>
                          {property.status && <p className="mt-2 text-xs text-slate-600">{property.status}</p>}
                        </div>
                        <div className="flex items-center justify-between gap-2 border-t border-slate-200 pt-3">
                          <a href="https://wa.me/923008421904" className="rounded bg-green-700 px-3 py-1.5 text-xs font-bold text-white no-underline">WhatsApp</a>
                          <Link to={`/property/${property.id}`} state={{ from: '/saved', property }} className="text-sm font-bold text-blue-700 no-underline hover:underline">View details</Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="rounded border border-slate-300 bg-white px-6 py-12 text-center">
                  <span className="material-symbols-outlined text-4xl text-slate-400">bookmark_border</span>
                  <h3 className="mt-3 text-lg font-bold">No saved properties yet</h3>
                  <p className="mt-2 text-sm text-slate-600">Save a property from its card or detail page and it will appear here.</p>
                  <Link to="/buy" className="mt-4 inline-flex rounded bg-blue-800 px-4 py-2.5 text-sm font-bold text-white no-underline">Browse properties</Link>
                </div>
              )}
            </section>

            {savedProperties.length > 0 && (
              <section aria-labelledby="saved-comparison-heading" className="flex flex-col gap-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h2 id="saved-comparison-heading" className="text-xl font-bold">Quick comparison</h2>
                  <span className="text-sm font-medium text-sky-700">{savedProperties.length} shortlisted {savedProperties.length === 1 ? 'property' : 'properties'}</span>
                </div>
                <div className="overflow-x-auto rounded border border-slate-300 bg-white">
                  <table className="w-full min-w-[680px] border-collapse text-left text-sm">
                    <thead className="bg-slate-100 text-xs text-slate-600">
                      <tr>
                        <th className="px-4 py-3">Property</th>
                        <th className="px-4 py-3">City &amp; area</th>
                        <th className="px-4 py-3">Size</th>
                        <th className="px-4 py-3">Price</th>
                        <th className="px-4 py-3">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {savedProperties.map((property) => (
                        <tr key={property.id} className="border-t border-slate-200">
                          <td className="px-4 py-3 font-bold">{property.address.split(',')[0]}</td>
                          <td className="px-4 py-3 text-slate-600">{property.city} · {property.address.split(',').slice(0, -1).join(',')}</td>
                          <td className="px-4 py-3">{property.size}</td>
                          <td className="px-4 py-3 font-bold text-blue-700">{property.price || property.rent}</td>
                          <td className="px-4 py-3 text-green-700">{property.badge || property.status}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}
          </>
        ) : (
          <section className="rounded border border-slate-300 bg-white px-6 py-12 text-center">
            <h2 className="text-lg font-bold">No {activeTab.toLowerCase()} yet</h2>
            <p className="mt-2 text-sm text-slate-600">Items in this section will appear here when you create or schedule them.</p>
          </section>
        )}
      </div>
    </main>
  )
}
