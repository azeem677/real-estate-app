import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import houseImage from '../assets/house 1.avif'
import { startSession } from '../data/auth.js'

export default function LoginPage() {
  const [activeTab, setActiveTab] = useState('login')
  const [message, setMessage] = useState('')
  const location = useLocation()
  const navigate = useNavigate()

  const selectTab = (tab) => {
    setActiveTab(tab)
    setMessage('')
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    startSession()
    navigate(location.state?.from?.pathname || '/', { replace: true })
  }

  return (
    <main className="grid min-h-screen grid-cols-[minmax(320px,42%)_1fr] bg-[#faf8ff] font-sans text-[#1a1b23] max-[620px]:grid-cols-1">
      <aside className="flex min-h-screen flex-col justify-between bg-[#2e3039] p-[18px] text-[#f0f0fb] max-[620px]:min-h-0 max-[420px]:p-4">
        <Link className="inline-flex self-start items-center gap-[7px] text-sm text-inherit no-underline" to="/" aria-label="EstateHub home">
          <span className="grid size-[17px] place-items-center rounded-[2px] bg-[#1d2434]" aria-hidden="true">
            <span className="size-1 rounded-full bg-[#d3b85d]" />
          </span>
          <span>EstateHub</span>
        </Link>

        <div className="my-9 w-full max-w-[520px] self-center max-[620px]:my-8 max-[620px]:mb-5 max-[420px]:my-6 max-[420px]:mb-3">
          <img
            className="aspect-[1.65] w-full rounded-[3px] object-cover max-[620px]:max-h-[260px]"
            src={houseImage}
            alt="Modern home with a landscaped garden"
          />
          <h1 className="mt-4 text-lg font-semibold leading-[1.3]">Sign in with your email.</h1>
          <p className="mt-1 max-w-[460px] text-xs leading-[1.5] text-[#dedee8]">Use your email address to sync saved properties, set PKR price alerts, or post verified listings.</p>
        </div>

        <p className="font-mono text-[10px] tracking-[.04em] text-[#dedee8] max-[620px]:hidden">
          Lahore <span className="mx-[5px] text-[#aeb0bf]">·</span> Islamabad <span className="mx-[5px] text-[#aeb0bf]">·</span> Karachi <span className="mx-[5px] text-[#aeb0bf]">·</span> Rawalpindi
        </p>
      </aside>

      <section className="grid min-h-screen min-w-0 place-items-center p-7 max-[620px]:min-h-0 max-[620px]:px-[18px] max-[620px]:pt-7 max-[620px]:pb-10 max-[420px]:px-4" aria-label="Account access">
        <div className="w-full max-w-[440px] rounded-[3px] border border-[#dedde8] bg-white p-[22px] max-[420px]:p-[18px]">
          <h2 className="text-lg font-semibold leading-[1.35]">{activeTab === 'login' ? 'Email login' : 'Create your account'}</h2>
          <p className="mt-0.5 text-[11px] leading-[1.5] text-[#434655]">
            {activeTab === 'login'
              ? 'Saved listings and price alerts sync automatically to your email account.'
              : 'Join EstateHub to save listings and connect with property seekers.'}
          </p>

          <div className="mt-4 grid grid-cols-2 border-b border-[#dedde8]" role="tablist" aria-label="Account options">
            <button
              id="login-tab"
              type="button"
              role="tab"
              aria-selected={activeTab === 'login'}
              aria-controls="auth-form"
              className={`min-h-8 border-0 border-b-2 bg-transparent px-1 pb-2 text-[11px] font-semibold ${activeTab === 'login' ? 'border-[#0037b0] text-[#0037b0]' : 'border-transparent text-[#1a1b23]'}`}
              onClick={() => selectTab('login')}
            >
              Email login
            </button>
            <button
              id="signup-tab"
              type="button"
              role="tab"
              aria-selected={activeTab === 'signup'}
              aria-controls="auth-form"
              className={`min-h-8 border-0 border-b-2 bg-transparent px-1 pb-2 text-[11px] font-semibold ${activeTab === 'signup' ? 'border-[#0037b0] text-[#0037b0]' : 'border-transparent text-[#1a1b23]'}`}
              onClick={() => selectTab('signup')}
            >
              Signup (Seller / Agent)
            </button>
          </div>

          <form id="auth-form" className="mt-[14px] flex flex-col gap-[9px]" onSubmit={handleSubmit}>
            {activeTab === 'signup' && (
              <label className="flex flex-col gap-[5px]">
                <span className="text-[10px] font-semibold">Full name</span>
                <input className="h-[33px] w-full rounded-[2px] border border-[#dedde8] bg-white px-[9px] text-[11px] text-[#1a1b23] outline-none focus:border-[#0037b0] focus:ring-1 focus:ring-[#0037b0]" autoComplete="name" name="name" placeholder="Your name" required />
              </label>
            )}
            <label className="flex flex-col gap-[5px]">
              <span className="text-[10px] font-semibold">Email address</span>
              <input className="h-[33px] w-full rounded-[2px] border border-[#dedde8] bg-white px-[9px] text-[11px] text-[#1a1b23] outline-none focus:border-[#0037b0] focus:ring-1 focus:ring-[#0037b0]" autoComplete="email" name="email" type="email" placeholder="you@example.com" required />
            </label>
            <label className="flex flex-col gap-[5px]">
              <span className="flex items-center justify-between text-[10px] font-semibold">
                Password
                {activeTab === 'login' && (
                  <button
                    className="border-0 bg-transparent p-0 text-[10px] font-normal text-[#0037b0]"
                    type="button"
                    onClick={() => setMessage('Password reset is not available yet.')}
                  >
                    Forgot password?
                  </button>
                )}
              </span>
              <input className="h-[33px] w-full rounded-[2px] border border-[#dedde8] bg-white px-[9px] text-[11px] text-[#1a1b23] outline-none focus:border-[#0037b0] focus:ring-1 focus:ring-[#0037b0]" autoComplete={activeTab === 'login' ? 'current-password' : 'new-password'} name="password" type="password" placeholder="Enter your password" required />
            </label>
            <button className="mt-px min-h-[34px] rounded-[2px] border-0 bg-[#0037b0] text-[11px] font-semibold text-white hover:bg-[#1d4ed8]" type="submit">
              {activeTab === 'login' ? 'Sign in & sync saved listings' : 'Create account'}
            </button>
            {message && <p className="text-[11px] leading-[1.4] text-[#434655]" role="status">{message}</p>}
          </form>
        </div>
      </section>
    </main>
  )
}
