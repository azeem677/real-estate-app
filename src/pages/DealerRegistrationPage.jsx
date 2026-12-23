import { useState } from 'react'
import { Link } from 'react-router-dom'

const steps = ['Agency details', 'Email & CNIC', 'Office documents', 'Admin approval']

const initialForm = {
  dealerName: 'Tariq Mahmood',
  agencyName: 'Park View Associates',
  email: 'tariq@parkviewassociates.pk',
  phone: '+92 300 4819204',
  city: 'Lahore',
  societies: 'DHA Phase 6, Gulberg III',
  cnic: '35202-4819204-3',
  officeAddress: 'Plaza 14, CCA Sector C, DHA Phase 6',
}

const inputClass = 'h-7 w-full rounded border border-[#c4c5d7] bg-white px-2 text-[9px] font-normal text-[#1a1b23] outline-none focus:border-[#0037b0] focus:ring-1 focus:ring-[#0037b0]'
const maxFileSize = 5 * 1024 * 1024
const initialFeedback = 'Verification updates will be sent to your business email.'

function FileUpload({ id, name, title, icon, files, onChange, multiple = false }) {
  const fileNames = files.length > 0 ? files.map((file) => file.name).join(', ') : 'JPG or PDF up to 5 MB'

  return (
    <label htmlFor={id} className="flex min-h-[46px] cursor-pointer items-center gap-2 rounded border border-dashed border-[#c4c5d7] bg-[#f3f2fe] px-2.5 py-2 hover:border-[#0037b0]">
      <span className="material-symbols-outlined shrink-0 text-[16px] text-[#0037b0]" aria-hidden="true">{icon}</span>
      <span className="min-w-0">
        <span className="block text-[8px] font-semibold leading-3">{title}</span>
        <span className="block truncate text-[8px] leading-3 text-[#434655]">{fileNames}</span>
      </span>
      <input
        id={id}
        name={name}
        type="file"
        required
        multiple={multiple}
        accept=".jpg,.jpeg,.pdf,image/jpeg,application/pdf"
        onChange={onChange}
        className="sr-only"
      />
    </label>
  )
}

export default function DealerRegistrationPage() {
  const [form, setForm] = useState(initialForm)
  const [documents, setDocuments] = useState({ cnic: [], office: [] })
  const [submitted, setSubmitted] = useState(false)
  const [feedback, setFeedback] = useState(initialFeedback)

  const updateForm = (event) => {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
    setSubmitted(false)
    setFeedback(initialFeedback)
  }

  const updateDocuments = (event) => {
    const { name, files } = event.target
    const selectedFiles = Array.from(files ?? [])
    setDocuments((currentDocuments) => ({ ...currentDocuments, [name]: selectedFiles }))
    setSubmitted(false)
    setFeedback(initialFeedback)
  }

  const submitApplication = (event) => {
    event.preventDefault()

    if (documents.cnic.length < 2) {
      setFeedback('Upload both the front and back of your CNIC before submitting.')
      return
    }

    const allFiles = [...documents.cnic, ...documents.office]
    if (allFiles.some((file) => file.size > maxFileSize)) {
      setFeedback('Each document must be 5 MB or smaller. Select smaller files and try again.')
      return
    }

    setSubmitted(true)
    setFeedback(`Application for ${form.agencyName} is ready for admin review. Email delivery and document review need a connected backend.`)
  }

  const activeStep = submitted ? 3 : 0

  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-4 text-[#1a1b23] sm:px-6 sm:py-5">
      <section className="flex flex-col gap-3 border-b border-[#c4c5d7] pb-3">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="font-mono text-[9px] font-semibold tracking-wide text-[#006399]">Agency Onboarding · Email &amp; KYC Verification</p>
            <h1 className="mt-0.5 text-[22px] font-semibold leading-tight tracking-tight sm:text-[26px]">Register as a verified dealer</h1>
          </div>
          <Link to="/agents" className="inline-flex items-center gap-1 text-[9px] font-semibold text-[#0037b0] no-underline hover:underline">
            <span aria-hidden="true">←</span>
            Back to Verified Agents
          </Link>
        </div>

        <ol aria-label="Dealer registration progress" className="grid grid-cols-2 gap-1 min-[720px]:grid-cols-4">
          {steps.map((step, index) => (
            <li
              key={step}
              aria-current={index === activeStep ? 'step' : undefined}
              className={`min-h-7 rounded px-2 py-1.5 text-[8px] font-semibold leading-3 sm:text-[9px] ${index === activeStep ? 'bg-[#0037b0] text-white' : index < activeStep ? 'border border-emerald-700 bg-emerald-50 text-emerald-800' : 'border border-[#c4c5d7] bg-white text-[#1a1b23]'}`}
            >
              {index + 1}. {step}
            </li>
          ))}
        </ol>
      </section>

      <section className="grid grid-cols-1 items-start gap-3 min-[720px]:grid-cols-12">
        <form onSubmit={submitApplication} className="flex flex-col gap-3 rounded border border-[#c4c5d7] bg-white p-3.5 min-[720px]:col-span-8">
          <div>
            <h2 className="text-[15px] font-medium leading-5">Agency &amp; dealer information</h2>
            <p className="mt-0.5 text-[8px] leading-3 text-[#434655] sm:text-[9px]">
              Provide your business email, CNIC, and office details. Our verification team reviews applications within 24 hours.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2 min-[520px]:grid-cols-2">
            <label className="flex min-w-0 flex-col gap-1 text-[8px] font-semibold">
              Dealer full name
              <input name="dealerName" value={form.dealerName} onChange={updateForm} required autoComplete="name" className={inputClass} />
            </label>
            <label className="flex min-w-0 flex-col gap-1 text-[8px] font-semibold">
              Agency / Estate name
              <input name="agencyName" value={form.agencyName} onChange={updateForm} required className={inputClass} />
            </label>
            <label className="flex min-w-0 flex-col gap-1 text-[8px] font-semibold">
              Business email address
              <input name="email" type="email" value={form.email} onChange={updateForm} required autoComplete="email" className={inputClass} />
            </label>
            <label className="flex min-w-0 flex-col gap-1 text-[8px] font-semibold">
              WhatsApp / buyer inquiry number
              <input name="phone" type="tel" value={form.phone} onChange={updateForm} required autoComplete="tel" pattern="\+?[0-9 ()-]{10,20}" title="Enter a valid phone number" className={`${inputClass} font-mono`} />
            </label>
            <label className="flex min-w-0 flex-col gap-1 text-[8px] font-semibold">
              City
              <select name="city" value={form.city} onChange={updateForm} className={`${inputClass} pr-1`}>
                <option>Lahore</option>
                <option>Islamabad</option>
                <option>Karachi</option>
                <option>Rawalpindi</option>
              </select>
            </label>
            <label className="flex min-w-0 flex-col gap-1 text-[8px] font-semibold">
              Primary societies covered
              <input name="societies" value={form.societies} onChange={updateForm} required className={inputClass} />
            </label>
            <label className="flex min-w-0 flex-col gap-1 text-[8px] font-semibold">
              CNIC number
              <input name="cnic" value={form.cnic} onChange={updateForm} required pattern="[0-9]{5}-[0-9]{7}-[0-9]" title="Use the format 35202-4819204-3" className={`${inputClass} font-mono`} />
            </label>
            <label className="flex min-w-0 flex-col gap-1 text-[8px] font-semibold">
              Office address
              <input name="officeAddress" value={form.officeAddress} onChange={updateForm} required className={inputClass} />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-2 min-[520px]:grid-cols-2">
            <FileUpload
              id="dealer-cnic-files"
              name="cnic"
              title="CNIC front & back"
              icon="badge"
              files={documents.cnic}
              onChange={updateDocuments}
              multiple
            />
            <FileUpload
              id="dealer-office-file"
              name="office"
              title="Office registration / letterhead"
              icon="storefront"
              files={documents.office}
              onChange={updateDocuments}
            />
          </div>

          <div className="flex flex-col gap-2 border-t border-[#c4c5d7] pt-2 min-[520px]:flex-row min-[520px]:items-center min-[520px]:justify-between">
            <p role="status" aria-live="polite" className={`text-[8px] leading-3 sm:text-[9px] ${submitted ? 'text-emerald-700' : 'text-[#434655]'}`}>{feedback}</p>
            <button type="submit" className="min-h-8 shrink-0 rounded bg-[#0037b0] px-3 text-[9px] font-bold text-white hover:bg-[#1d4ed8]">
              Submit for verification
            </button>
          </div>
        </form>

        <aside aria-label="Verified dealer benefits" className="rounded border border-[#c4c5d7] bg-white p-3 min-[720px]:col-span-4">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="text-[8px] font-semibold text-[#006399]">Badge preview</p>
              <h2 className="truncate text-[11px] font-semibold">{form.agencyName || 'Your agency name'}</h2>
              <p className="truncate text-[8px] text-[#434655]">{form.societies || 'Primary societies'} · {form.city}</p>
            </div>
            <span className="shrink-0 rounded-full bg-emerald-700 px-2 py-0.5 text-[8px] font-bold text-white">Verified</span>
          </div>

          <ul className="mt-2.5 flex flex-col gap-1.5 border-t border-[#e0e1f4] pt-2.5 text-[8px] leading-3 text-[#434655]">
            <li className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[11px] text-emerald-700" aria-hidden="true">check_circle</span>
              Verified Dealer badge on every listing
            </li>
            <li className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[11px] text-emerald-700" aria-hidden="true">check_circle</span>
              Direct WhatsApp &amp; site-visit leads
            </li>
            <li className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[11px] text-emerald-700" aria-hidden="true">check_circle</span>
              Featured placement in Agents directory
            </li>
            <li className="flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[11px] text-[#0037b0]" aria-hidden="true">schedule</span>
              24-hour email &amp; KYC review SLA
            </li>
          </ul>
        </aside>
      </section>
    </main>
  )
}
