import { Link } from 'react-router-dom'
import logoImage from '../assets/logo.png'

const navigation = [
  ['overview', '/admin-dashboard', 'Overview', 'dashboard'],
  ['verification-queue', '/admin-dashboard/verification-queue', 'Verification queue', 'fact_check'],
  ['verified-dealers', '/admin-dashboard/verified-dealers', 'Verified dealers (142)', 'domain'],
  ['agent-leads', '/admin-dashboard/agent-leads', 'WhatsApp & call leads', 'chat'],
 
]

export default function AdminDashboardSidebar({ activePage, pendingCount }) {
  return (
    <aside className="flex shrink-0 flex-col bg-[#2e3039] px-4 py-4 text-[#f0f0fb] min-[720px]:min-h-screen min-[720px]:w-[180px] min-[720px]:px-4 min-[720px]:py-6">
      <div className="flex items-center gap-2.5">
        <img src={logoImage} alt="" width={32} height={32} className="size-8 shrink-0 rounded object-cover" />
        <div>
          <p className="text-[16px] font-bold leading-5">EstateHub</p>
          <p className="text-[10px] leading-3 text-[#c4c5d7]">Pakistan Ops</p>
        </div>
      </div>

      <nav aria-label="Admin dashboard navigation" className="mt-6 grid grid-cols-2 gap-1 min-[720px]:flex min-[720px]:flex-col">
        {navigation.map(([id, to, label, icon]) => {
          const isActive = activePage === id
          const className = `flex min-h-8 items-center gap-1.5 rounded px-2 text-left text-[10px] font-semibold no-underline transition-colors ${isActive ? 'bg-[#0037b0] text-white' : 'text-[#f0f0fb] hover:bg-[#434655]'}`

          return (
            <Link
              key={id}
              to={to}
              aria-current={isActive ? 'page' : undefined}
              className={className}
            >
              <span className="material-symbols-outlined text-[14px]">{icon}</span>
              <span className="min-w-0 flex-1">{label}</span>
              {id === 'verification-queue' && (
                <span className={`grid size-4 shrink-0 place-items-center rounded-full text-[9px] ${isActive ? 'bg-white text-[#0037b0]' : 'bg-[#0037b0] text-white'}`}>
                  {pendingCount}
                </span>
              )}
            </Link>
          )
        })}
      </nav>

      <div className="mt-6 flex items-center gap-2.5 border-t border-[#434655] pt-4 min-[720px]:mt-auto">
        <span className="grid size-8 shrink-0 place-items-center rounded bg-[#434655] text-[10px] font-bold">AS</span>
        <div className="min-w-0">
          <p className="truncate text-[10px] font-semibold">Ayesha Siddiqui</p>
          <p className="text-[9px] text-[#c4c5d7]">Verification Lead</p>
        </div>
      </div>
      <Link to="/" className="mt-3 text-[9px] text-[#f0f0fb] no-underline hover:underline">← Back to EstateHub</Link>
    </aside>
  )
}
