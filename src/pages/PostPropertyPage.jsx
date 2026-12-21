import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const steps = [
  ['1', 'Choose type', 'property-type'],
  ['2', 'Add details', 'property-details'],
  ['3', 'Photos & pin', 'property-photos'],
  ['4', 'Review', 'property-review'],
  ['5', 'Verification', 'property-verification'],
]

function Field({ label, children }) {
  return (
    <label className="flex min-w-0 flex-col gap-1.5 text-xs font-bold text-slate-700">
      {label}
      {children}
    </label>
  )
}

const inputClass = 'h-11 w-full rounded border border-slate-300 bg-white px-3 text-sm font-normal text-slate-900 outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700'

export default function PostPropertyPage() {
  const formRef = useRef(null)
  const [draftMessage, setDraftMessage] = useState('')
  const [review, setReview] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const [photoCount, setPhotoCount] = useState(0)

  const saveDraft = () => {
    const formData = new FormData(formRef.current)
    const fields = Object.fromEntries(
      Array.from(formData.entries()).filter(([name, value]) => name !== 'photos' && typeof value === 'string'),
    )

    try {
      localStorage.setItem('estatehub-property-draft', JSON.stringify(fields))
      setDraftMessage('Draft saved in this browser.')
    } catch (error) {
      console.error('Unable to save the property draft.', error)
      setDraftMessage('Draft could not be saved. Check your browser storage settings.')
    }
  }

  const openReview = (event) => {
    event.preventDefault()
    const entries = Array.from(new FormData(formRef.current).entries())
      .filter(([name, value]) => name !== 'photos' && typeof value === 'string')
    setReview(Object.fromEntries(entries))
    setSubmitted(false)
  }

  return (
    <main className="min-h-screen bg-[#faf8ff] text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link to="/dashboard" className="text-sm font-bold text-slate-700 no-underline">← Back to dashboard</Link>
          <Link to="/" className="hidden text-lg font-bold text-slate-900 no-underline sm:block">EstateHub</Link>
          <button type="button" onClick={saveDraft} className="rounded border border-slate-300 bg-white px-3 py-2 text-xs font-bold">Save draft</button>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <p className="text-xs font-bold text-sky-700">Pakistan · Verified listings</p>
        <div className="mt-1 flex flex-wrap items-end justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Post a property in Pakistan</h1>
            <p className="mt-2 text-sm text-slate-600">Share accurate details so buyers and renters can find your property.</p>
          </div>
          {draftMessage && <p role="status" className="text-sm font-medium text-green-700">{draftMessage}</p>}
        </div>

        <nav aria-label="Property submission steps" className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-5">
          {steps.map(([number, label, target], index) => (
            <a key={number} href={`#${target}`} className={`rounded border px-3 py-2 text-xs font-bold no-underline ${index === 0 ? 'border-blue-800 bg-blue-800 text-white' : 'border-slate-300 bg-white text-slate-700 hover:border-blue-700'}`}>
              {number}. {label}
            </a>
          ))}
        </nav>

        <form ref={formRef} onSubmit={openReview} className="mt-5 flex flex-col gap-5">
          <section id="property-type" className="scroll-mt-24 rounded-lg border border-slate-200 bg-white p-5 sm:p-7">
            <h2 className="text-xl font-bold">1. Choose type &amp; society</h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="Purpose">
                <select name="purpose" className={inputClass} defaultValue="For Sale">
                  <option>For Sale</option>
                  <option>For Rent</option>
                </select>
              </Field>
              <Field label="Property category">
                <select name="category" className={inputClass} defaultValue="House / Bungalow">
                  <option>House / Bungalow</option>
                  <option>Apartment / Flat</option>
                  <option>Residential Plot</option>
                  <option>Commercial Property</option>
                  <option>Office</option>
                </select>
              </Field>
              <Field label="City">
                <select name="city" className={inputClass} defaultValue="Lahore">
                  <option>Lahore</option>
                  <option>Islamabad</option>
                  <option>Karachi</option>
                  <option>Rawalpindi</option>
                  <option>Other</option>
                </select>
              </Field>
              <Field label="Society / area">
                <input required name="society" className={inputClass} placeholder="e.g. DHA Phase 6" />
              </Field>
              <Field label="Block / street">
                <input required name="block" className={inputClass} placeholder="e.g. Block K, Street 14" />
              </Field>
            </div>
          </section>

          <section id="property-details" className="scroll-mt-24 rounded-lg border border-slate-200 bg-white p-5 sm:p-7">
            <h2 className="text-xl font-bold">2. Add price &amp; size</h2>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <Field label="Demand price (PKR)">
                <input required name="price" type="number" min="1" step="any" className={inputClass} placeholder="e.g. 7.25 Crore (enter amount)" />
              </Field>
              <Field label="Area size">
                <input required name="area" type="number" min="1" step="any" className={inputClass} placeholder="e.g. 10" />
              </Field>
              <Field label="Area unit">
                <select name="areaUnit" className={inputClass} defaultValue="Marla">
                  <option>Marla</option>
                  <option>Kanal</option>
                  <option>Square feet</option>
                  <option>Square yards</option>
                </select>
              </Field>
              <Field label="Bedrooms">
                <input name="bedrooms" type="number" min="0" className={inputClass} placeholder="e.g. 4" />
              </Field>
              <Field label="Bathrooms">
                <input name="bathrooms" type="number" min="0" className={inputClass} placeholder="e.g. 5" />
              </Field>
              <Field label="Verified phone (+92)">
                <input required name="phone" type="tel" className={inputClass} placeholder="+92 300 8421904" />
              </Field>
            </div>
            <Field label="Property description">
              <textarea required name="description" rows="4" className="mt-4 w-full rounded border border-slate-300 bg-white px-3 py-2 text-sm font-normal outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700" placeholder="Mention possession status, corner / park facing, solar / UPS, nearby mosques or schools..." />
            </Field>
          </section>

          <section id="property-photos" className="scroll-mt-24 rounded-lg border border-slate-200 bg-white p-5 sm:p-7">
            <h2 className="text-xl font-bold">3. Add photos &amp; map pin</h2>
            <p className="mt-1 text-sm text-slate-600">Upload clear exterior and interior photos for verification.</p>
            <label className="mt-4 flex min-h-44 cursor-pointer flex-col items-center justify-center rounded border border-dashed border-blue-300 bg-[#f7f7ff] p-6 text-center hover:bg-blue-50">
              <span className="material-symbols-outlined text-3xl text-blue-700">add_photo_alternate</span>
              <span className="mt-2 text-sm font-bold">Choose property photos</span>
              <span className="mt-1 text-xs text-slate-600">Select image files from your device</span>
              <input required name="photos" type="file" accept="image/*" multiple onChange={(event) => setPhotoCount(event.target.files?.length || 0)} className="sr-only" />
            </label>
            {photoCount > 0 && <p className="mt-2 text-sm font-medium text-green-700">{photoCount} photo{photoCount === 1 ? '' : 's'} selected</p>}
            <div className="mt-4">
              <Field label="Map pin or Google Maps link">
                <input required name="mapPin" className={inputClass} placeholder="Paste a Google Maps link or enter location coordinates" />
              </Field>
            </div>
          </section>

          <section id="property-review" className="scroll-mt-24 rounded-lg border border-slate-200 bg-white p-5 sm:p-7">
            <h2 className="text-xl font-bold">4. Review your information</h2>
            <p className="mt-2 text-sm text-slate-600">Preview the information you entered before preparing it for verification.</p>
            {review && (
              <div className="mt-4 rounded border border-slate-200 bg-slate-50 p-4">
                <h3 className="font-bold">{review.category} · {review.purpose}</h3>
                <p className="mt-1 text-sm text-slate-700">{review.society}, {review.city} · {review.block}</p>
                <p className="mt-1 text-sm font-bold text-blue-800">PKR {review.price} · {review.area} {review.areaUnit}</p>
                <p className="mt-2 text-sm text-slate-600">{review.description}</p>
                <p className="mt-2 text-xs text-slate-500">{photoCount} photos selected · Map pin: {review.mapPin}</p>
                {!submitted && <button type="button" onClick={() => setSubmitted(true)} className="mt-4 rounded bg-blue-800 px-4 py-2.5 text-sm font-bold text-white">Prepare for verification</button>}
                {submitted && <p role="status" className="mt-4 text-sm font-medium text-green-700">Your property details are ready. This demo does not publish listings or send them to a verification service.</p>}
              </div>
            )}
          </section>

          <section id="property-verification" className="scroll-mt-24 rounded-lg border border-slate-200 bg-white p-5 sm:p-7">
            <h2 className="text-xl font-bold">5. Verification</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">Listings require phone and photo verification before going live. Make sure your contact number is correct and photos show the actual property.</p>
          </section>

          <div className="flex flex-col items-start justify-between gap-3 border-t border-slate-200 py-4 sm:flex-row sm:items-center">
            <p className="max-w-xl text-xs leading-5 text-slate-600">After submission, our team completes photo and phone verification before a listing goes live.</p>
            <button type="submit" className="w-full rounded bg-blue-800 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700 sm:w-auto">Preview &amp; submit for verification</button>
          </div>
        </form>
      </div>
    </main>
  )
}
