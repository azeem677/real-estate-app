import { useMemo, useState } from 'react'

const banks = [
  { name: 'Meezan Bank', tag: 'Islamic', tagStyle: 'bg-green-700 text-white', plan: 'Easy Home · Diminishing Musharakah', rate: '14.25%', limit: 'PKR 15 Cr', tenure: 'Up to 25 yrs' },
  { name: 'HBL HomeLoan', tag: 'Conventional', tagStyle: 'bg-sky-200 text-sky-900', plan: 'Ready houses, flats & construction', rate: '14.75%', limit: 'PKR 12 Cr', tenure: 'Up to 20 yrs' },
  { name: 'Bank Alfalah', tag: 'Islamic / Conv', tagStyle: 'bg-sky-200 text-sky-900', plan: 'Fast-track DHA & Bahria approvals', rate: '14.50%', limit: 'PKR 10 Cr', tenure: 'Up to 20 yrs' },
  { name: 'MCB Islamic', tag: 'ROA / NRP', tagStyle: 'bg-green-700 text-white', plan: 'Roshan Apna Ghar for Overseas', rate: '14.40%', limit: 'PKR 10 Cr', tenure: 'Up to 20 yrs' },
]

export default function HomeFinancePage() {
  const [residentType, setResidentType] = useState('Resident Pakistani')
  const [purpose, setPurpose] = useState('Home Purchase')
  const [propertyCrore, setPropertyCrore] = useState(3.5)
  const [downPayment, setDownPayment] = useState(30)
  const [tenure, setTenure] = useState(20)
  const [financeType, setFinanceType] = useState('Islamic')
  const [profitRate, setProfitRate] = useState(14.5)
  const [toast, setToast] = useState('')

  const calculation = useMemo(() => {
    const price = propertyCrore * 100
    const downAmount = price * downPayment / 100
    const financed = price - downAmount
    const monthlyRate = profitRate / 100 / 12
    const payments = tenure * 12
    const monthly = financed * (monthlyRate * Math.pow(1 + monthlyRate, payments)) / (Math.pow(1 + monthlyRate, payments) - 1)
    const income = monthly * 2

    return { price, downAmount, financed, monthly, income }
  }, [propertyCrore, downPayment, tenure, profitRate])

  const crores = (lacAmount) => `${(lacAmount / 100).toFixed(2)} Crore`

  return (
    <div className="min-h-screen bg-[#faf8ff] text-slate-900">
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-8">
        <section className="border-b border-slate-200 pb-6">
          <p className="mb-2 text-sm font-bold text-sky-700">Pakistan · Islamic &amp; Conventional Home Financing</p>
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div><h1 className="text-[28px] font-bold leading-9 md:text-[36px]">Home finance calculator &amp; bank plans in Pakistan</h1><p className="mt-2 max-w-3xl text-base text-slate-600">Estimate monthly PKR installments and compare Shariah-compliant Diminishing Musharakah and conventional bank plans.</p></div>
            <div className="flex shrink-0 rounded border border-slate-300 bg-slate-100 p-1"><button type="button" onClick={() => setResidentType('Resident Pakistani')} className={`rounded px-3 py-1.5 text-sm font-bold ${residentType === 'Resident Pakistani' ? 'bg-blue-800 text-white' : 'text-slate-600'}`}>Resident Pakistani</button><button type="button" onClick={() => setResidentType('Roshan Apna Ghar')} className={`rounded px-3 py-1.5 text-sm font-bold ${residentType === 'Roshan Apna Ghar' ? 'bg-blue-800 text-white' : 'text-slate-600'}`}>Roshan Apna Ghar (NRP)</button></div>
          </div>
        </section>

        <section className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-6 rounded-lg border border-slate-300 bg-white p-8 lg:col-span-7">
            <div className="flex items-center justify-between gap-4"><h2 className="text-[26px] font-bold">Calculate your monthly installment</h2><span className="rounded-full bg-sky-200 px-3 py-1 text-xs font-bold text-sky-900">SBP KIBOR aligned</span></div>

            <div className="flex flex-wrap gap-2">{['Home Purchase', 'Plot + Construction', 'Home Renovation'].map((item) => <button key={item} type="button" onClick={() => setPurpose(item)} className={`rounded-full border px-3 py-1.5 text-sm font-bold ${purpose === item ? 'border-blue-700 bg-blue-700 text-white' : 'border-slate-300 bg-white text-slate-900'}`}>{item}</button>)}</div>

            <div className="flex flex-col gap-5">
              <label className="flex flex-col gap-2"><div className="flex items-baseline justify-between text-xs font-bold"><span className="text-slate-600">Property price (PKR)</span><strong>PKR {propertyCrore.toFixed(2)} Crore</strong></div><input type="range" min="1" max="15" step="0.25" value={propertyCrore} onChange={(event) => setPropertyCrore(Number(event.target.value))} className="accent-blue-700" /><div className="flex justify-between text-xs text-slate-500"><span>PKR 1 Cr</span><span>PKR 8 Cr</span><span>PKR 15 Cr</span></div></label>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1 text-xs font-bold"><span className="text-slate-600">Down payment (%)</span><select value={downPayment} onChange={(event) => setDownPayment(Number(event.target.value))} className="h-11 rounded border border-slate-300 bg-white px-3 text-sm"><option value="20">20% (PKR 70 Lac)</option><option value="30">30% (PKR 1.05 Crore)</option><option value="40">40% (PKR 1.40 Crore)</option><option value="50">50% (PKR 1.75 Crore)</option></select></label>
                <label className="flex flex-col gap-1 text-xs font-bold"><span className="text-slate-600">Tenure (Years)</span><select value={tenure} onChange={(event) => setTenure(Number(event.target.value))} className="h-11 rounded border border-slate-300 bg-white px-3 text-sm"><option value="10">10 Years</option><option value="15">15 Years</option><option value="20">20 Years</option><option value="25">25 Years</option></select></label>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="flex flex-col gap-1 text-xs font-bold"><span className="text-slate-600">Financing type</span><select value={financeType} onChange={(event) => { setFinanceType(event.target.value); setProfitRate(event.target.value === 'Islamic' ? 14.5 : 14.75) }} className="h-11 rounded border border-slate-300 bg-white px-3 text-sm"><option value="Islamic">Islamic (Diminishing Musharakah)</option><option value="Conventional">Conventional (1-Yr KIBOR + 2.5%)</option></select></label>
                <label className="flex flex-col gap-1 text-xs font-bold"><span className="text-slate-600">Markup / Profit rate (% / yr)</span><input type="number" min="5" max="25" step="0.25" value={profitRate} onChange={(event) => setProfitRate(Number(event.target.value))} className="h-11 rounded border border-slate-300 bg-white px-3 text-sm tabular-nums" /></label>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-6 rounded-lg border border-slate-300 bg-white p-8 lg:col-span-5">
            <div className="flex flex-col gap-5">
              <div className="rounded-lg border border-slate-300 bg-slate-50 p-6"><p className="text-xs font-bold text-slate-500">Estimated monthly installment</p><strong className="mt-2 block text-[36px] text-blue-800 tabular-nums">PKR {(calculation.monthly / 100000).toFixed(2)} Lac / mo</strong><p className="mt-1 text-sm text-slate-600">{financeType} {financeType === 'Islamic' ? 'Diminishing Musharakah' : 'Bank Financing'} · {tenure} years</p></div>
              <dl className="divide-y divide-slate-200 border-y border-slate-200"><div className="flex items-center justify-between py-3 text-sm"><dt className="text-slate-600">Bank financed amount</dt><dd className="font-bold tabular-nums">PKR {crores(calculation.financed)}</dd></div><div className="flex items-center justify-between py-3 text-sm"><dt className="text-slate-600">Your down payment ({downPayment}%)</dt><dd className="font-bold tabular-nums">PKR {crores(calculation.downAmount)}</dd></div><div className="flex items-center justify-between py-3 text-sm"><dt className="text-slate-600">Min. household income</dt><dd className="font-bold tabular-nums">PKR {(calculation.income / 100000).toFixed(2)} Lac / mo</dd></div><div className="flex items-center justify-between py-3 text-sm"><dt className="text-slate-600">Legal &amp; valuation fee</dt><dd className="font-bold tabular-nums">PKR 25,000</dd></div></dl>
            </div>

            <div className="flex flex-col gap-2"><button type="button" onClick={() => setToast('OTP eligibility check started.')} className="w-full rounded bg-blue-800 px-4 py-3 text-sm font-bold text-white">Check eligibility via +92 OTP</button><button type="button" onClick={() => setToast('WhatsApp bank finance desk opened.')} className="flex w-full items-center justify-center gap-2 rounded border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold"><span className="material-symbols-outlined text-[18px] text-blue-700">chat</span>WhatsApp bank finance desk</button></div>
          </div>
        </section>

        <section className="flex flex-col gap-4"><div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline"><h2 className="text-[26px] font-bold">Compare Pakistani bank home finance plans</h2><span className="text-sm font-bold text-sky-700">Rates updated Dec 2026</span></div><div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">{banks.map((bank) => <article key={bank.name} className="flex flex-col justify-between gap-5 rounded-lg border border-slate-300 bg-white p-6"><div><div className="flex items-center justify-between gap-2"><h3 className="font-bold">{bank.name}</h3><span className={`rounded-full px-2 py-1 text-xs font-bold ${bank.tagStyle}`}>{bank.tag}</span></div><p className="mt-2 text-sm text-slate-600">{bank.plan}</p></div><dl className="flex flex-col gap-2 border-t border-slate-200 pt-4 text-sm"><div className="flex justify-between"><dt className="text-slate-600">Rate</dt><dd className="font-bold">{bank.rate}</dd></div><div className="flex justify-between"><dt className="text-slate-600">Max limit</dt><dd className="font-bold">{bank.limit}</dd></div><div class="flex justify-between"><dt className="text-slate-600">Tenure</dt><dd className="font-bold">{bank.tenure}</dd></div></dl><button type="button" onClick={() => setToast(`${bank.name} pre-approval request opened.`)} className="text-left text-sm font-bold text-blue-700">Request pre-approval</button></article>)}</div></section>

        <section className="grid grid-cols-1 gap-6 md:grid-cols-2"><article className="rounded-lg border border-slate-300 bg-white p-8"><h2 className="text-[26px] font-bold">Required documents (Salaried &amp; Business)</h2><ul className="mt-5 flex flex-col gap-3 text-sm text-slate-600"><li className="flex gap-2"><span className="text-blue-700">✓</span>Valid CNIC / NICOP copy and 2 passport-size photographs</li><li className="flex gap-2"><span class="text-blue-700">✓</span>Last 6 months bank statement + 3 months salary slips (or NTN &amp; tax returns)</li><li className="flex gap-2"><span className="text-blue-700">✓</span>Property title copy (DHA Allotment, Fard, or Registered Sale Deed)</li></ul></article><article className="rounded-lg border border-slate-300 bg-white p-8"><h2 className="text-[26px] font-bold">Eligibility criteria in Pakistan</h2><ul className="mt-5 flex flex-col gap-3 text-sm text-slate-600"><li className="flex gap-2"><span className="text-blue-700">✓</span>Age 21 to 60 years (65 years for self-employed professionals)</li><li className="flex gap-2"><span className="text-blue-700">✓</span>Minimum monthly net income PKR 1.50 Lac+ (co-applicant income allowed)</li><li className="flex gap-2"><span className="text-blue-700">✓</span>Approved societies only (DHA, Bahria Town, CDA sectors, LDA/SBCA approved)</li></ul></article></section>
      </main>

      {toast && <div role="status" className="fixed bottom-6 right-6 z-50 flex max-w-sm items-center gap-4 rounded border border-slate-600 bg-slate-800 px-5 py-3 text-sm text-white shadow-xl"><span>{toast}</span><button type="button" onClick={() => setToast('')} className="font-bold text-blue-300">Dismiss</button></div>}
    </div>
  )
}
