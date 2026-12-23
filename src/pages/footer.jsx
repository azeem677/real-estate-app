import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-slate-700 bg-slate-800 text-slate-100">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-10 md:flex-row md:items-center">
        <div>
          <strong className="text-xl">EstateHub Pakistan</strong>
          <p className="mt-1 text-sm text-slate-300">Main Boulevard, Gulberg III, Lahore · Blue Area, Islamabad · Clifton, Karachi</p>
        </div>
        <nav className="flex flex-wrap gap-6 text-sm font-bold" aria-label="Footer">
          <a href="#listings" className="text-slate-100 no-underline">Buy &amp; Rent</a>
          <a href="#mortgage" className="text-slate-100 no-underline">Home Finance</a>
          <a href="#valuation" className="text-slate-100 no-underline">Property Valuation</a>
          <a href="#insights" className="text-slate-100 no-underline">Area Rates</a>
          <Link to="/agents" className="text-slate-100 no-underline">Verified Dealers</Link>
        </nav>
      </div>
    </footer>
  )
}
