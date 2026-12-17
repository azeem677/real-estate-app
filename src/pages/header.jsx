import { Link, NavLink } from 'react-router-dom'
import logoImage from '../assets/logo.png'

export default function Header({ savedCount = 3, onSavedClick }) {
  return (
    <header className="sticky top-0 z-40 h-16 border-b border-slate-200 bg-white">
      <div className="relative mx-6 flex h-full items-center justify-between gap-6">
        <div className="flex items-center gap-8">
          <Link to="/" className="flex items-center gap-2 text-slate-950 no-underline">
            <img src={logoImage} alt="EstateHub" className="h-8 w-8 rounded object-cover" />
            <span className="text-[24px] font-bold">EstateHub</span>
          </Link>
          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-end gap-10 lg:flex" aria-label="Primary modules">
            <NavLink to="/buy" className={({ isActive }) => `border-b-2 py-[21px] text-sm font-bold no-underline ${isActive ? 'border-blue-700 text-blue-700' : 'border-transparent text-slate-600'}`}>Buy</NavLink>
            <NavLink to="/rent" className={({ isActive }) => `border-b-2 py-[21px] text-sm font-bold no-underline ${isActive ? 'border-blue-700 text-blue-700' : 'border-transparent text-slate-600'}`}>Rent</NavLink>
            <NavLink to="/plots" className={({ isActive }) => `border-b-2 py-[21px] text-sm font-bold no-underline ${isActive ? 'border-blue-700 text-blue-700' : 'border-transparent text-slate-600'}`}>Plots &amp; Societies</NavLink>
            <NavLink to="/finance" className={({ isActive }) => `border-b-2 py-[21px] text-sm font-bold no-underline ${isActive ? 'border-blue-700 text-blue-700' : 'border-transparent text-slate-600'}`}>Home Finance</NavLink>
            <NavLink to="/area-rates" className={({ isActive }) => `border-b-2 py-[21px] text-sm font-bold no-underline ${isActive ? 'border-blue-700 text-blue-700' : 'border-transparent text-slate-600'}`}>Area Rates</NavLink>
          
          </nav>
        </div>

        <div className="flex items-center gap-3">
          <button type="button" onClick={() => onSavedClick?.(`${savedCount} homes in Saved Homes.`)} className="flex h-10 items-center gap-2 rounded border border-slate-300 bg-white px-3 text-xs font-bold text-slate-900">
            <span className="material-symbols-outlined text-[18px] text-blue-700">bookmark</span>
            <span className="hidden sm:inline">Saved</span>
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-blue-700 px-1.5 text-xs text-white">{savedCount}</span>
          </button>
          <Link to="/post-property" className="hidden h-10 items-center rounded bg-blue-800 px-5 text-sm font-bold leading-10 text-white no-underline sm:flex">Post property</Link>
        </div>
      </div>
    </header>
  )
}
