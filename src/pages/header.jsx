import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import logoImage from '../assets/logo.png'

export default function Header({ savedCount = 0 }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 h-16 border-b border-slate-200 bg-white">
      <div className="relative mx-3 flex h-full items-center justify-between gap-2 sm:mx-6 sm:gap-6">
        <div className="flex min-w-0 items-center gap-2 sm:gap-8">
          <Link to="/" className="flex items-center gap-2 text-slate-950 no-underline">
            <img src={logoImage} alt="EstateHub" className="h-7 w-7 shrink-0 rounded object-cover sm:h-8 sm:w-8" />
            <span className="whitespace-nowrap text-[18px] font-bold sm:text-[24px]">EstateHub</span>
          </Link>
          <nav className="absolute left-[47%] hidden -translate-x-1/2 items-end gap-1 min-[720px]:flex xl:gap-10" aria-label="Primary modules">
            <NavLink to="/buy" className={({ isActive }) => `border-b-2 py-[21px] text-[10px] font-bold no-underline xl:text-sm ${isActive ? 'border-blue-700 text-blue-700' : 'border-transparent text-slate-600'}`}>Buy</NavLink>
            <NavLink to="/rent" className={({ isActive }) => `border-b-2 py-[21px] text-[10px] font-bold no-underline xl:text-sm ${isActive ? 'border-blue-700 text-blue-700' : 'border-transparent text-slate-600'}`}>Rent</NavLink>
            <NavLink to="/plots" className={({ isActive }) => `border-b-2 py-[21px] text-[10px] font-bold no-underline xl:text-sm ${isActive ? 'border-blue-700 text-blue-700' : 'border-transparent text-slate-600'}`}>Plots &amp; Societies</NavLink>
            <NavLink to="/finance" className={({ isActive }) => `border-b-2 py-[21px] text-[10px] font-bold no-underline xl:text-sm ${isActive ? 'border-blue-700 text-blue-700' : 'border-transparent text-slate-600'}`}>Home Finance</NavLink>
            <NavLink to="/area-rates" className={({ isActive }) => `border-b-2 py-[21px] text-[10px] font-bold no-underline xl:text-sm ${isActive ? 'border-blue-700 text-blue-700' : 'border-transparent text-slate-600'}`}>Area Rates</NavLink>
            <NavLink to="/agents" className={({ isActive }) => `border-b-2 py-[21px] text-[10px] font-bold no-underline xl:text-sm ${isActive ? 'border-blue-700 text-blue-700' : 'border-transparent text-slate-600'}`}>Agents</NavLink>
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button type="button" aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen((open) => !open)} className="grid h-9 w-9 place-items-center rounded border border-slate-300 bg-white text-slate-800 sm:h-10 sm:w-10 min-[720px]:hidden">
            <span className="material-symbols-outlined text-[22px]">{menuOpen ? 'close' : 'menu'}</span>
          </button>
          <Link to="/saved" className="flex h-9 items-center gap-1.5 rounded border border-slate-300 bg-white px-2 text-xs font-bold text-slate-900 no-underline sm:h-10 sm:gap-2 sm:px-3">
            <span className="material-symbols-outlined text-[18px] text-blue-700">bookmark</span>
            <span className="hidden sm:inline">Saved</span>
            <span className="grid h-5 min-w-5 place-items-center rounded-full bg-blue-700 px-1.5 text-xs text-white">{savedCount}</span>
          </Link>
          <Link to="/dashboard" className="hidden h-10 items-center gap-1.5 rounded border border-slate-300 bg-white px-3 text-xs font-bold text-slate-900 no-underline sm:flex">
            <span className="material-symbols-outlined text-[16px] text-blue-700">dashboard</span>
            Dashboard
          </Link>
          {/* <Link to="/post-property" className="hidden h-10 items-center rounded bg-blue-800 px-3 text-[10px] font-bold text-white no-underline hover:bg-blue-700 min-[720px]:flex xl:px-5 xl:text-sm">Post property</Link> */}
        </div>
        {menuOpen && (
          <nav id="mobile-navigation" aria-label="Mobile navigation" className="absolute left-0 right-0 top-full z-50 flex flex-col border border-slate-200 bg-white p-3 shadow-lg min-[720px]:hidden">
            {[
              ['/buy', 'Buy'],
              ['/rent', 'Rent'],
              ['/plots', 'Plots & Societies'],
              ['/finance', 'Home Finance'],
              ['/area-rates', 'Area Rates'],
              ['/agents', 'Agents'],
              ['/saved', `Saved properties (${savedCount})`],
              ['/dashboard', 'Dashboard'],
              ['/post-property', 'Post property'],
            ].map(([to, label]) => (
              <NavLink key={to} to={to} onClick={() => setMenuOpen(false)} className={({ isActive }) => `rounded px-3 py-3 text-sm font-bold no-underline ${isActive ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'}`}>
                {label}
              </NavLink>
            ))}
          </nav>
        )}
      </div>
    </header>
  )
}
