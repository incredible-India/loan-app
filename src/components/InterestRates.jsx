export default function InterestRates() {
  const rows = [
    { bank: 'HDFC Bank Personal Loan', rate: '10.50% – 24.00%' },
    { bank: 'ICICI Bank Personal Loan', rate: '10.99% – 22.00%' },
    { bank: 'Axis Bank Personal Loan', rate: '10.49% – 24.00%' },
    { bank: 'Kotak Mahindra Bank Personal Loan', rate: '10.99% – 24.00%' },
    { bank: 'IDFC FIRST Bank Personal Loan', rate: '10.49% – 24.00%' },
  ]
  return (
    <section className="card p-6">
      <h2 className="mb-1">Personal Loan Interest Rates 2025</h2>
      <p className="text-sm text-slate-600 mb-5">
        The interest rate on a personal loan is determined by the applicant's credit profile and the lender's
        policies, which may include factors such as credit risk-based pricing, cost of funds, and internal
        guidelines.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 border border-slate-100 rounded-xl overflow-hidden">
        <div className="col-span-2 divide-y">
          {rows.map((r, i) => (
            <div key={i} className="flex items-center justify-between p-4">
              <span className="text-slate-800 text-sm font-medium">{r.bank}</span>
            </div>
          ))}
        </div>
        <div className="bg-slate-50 border-l border-slate-100">
          <div className="p-3 text-xs font-semibold text-slate-600 uppercase tracking-wide">
            Interest Rates (p.a.)
          </div>
          <div className="divide-y">
            {rows.map((r, i) => (
              <div key={i} className="p-4 text-sm font-semibold text-slate-900">{r.rate}</div>
            ))}
          </div>
        </div>
      </div>

      <p className="text-sm text-slate-600 mt-4">
        <span className="font-medium text-slate-800">Also Check:</span> The latest personal loan interest rates of all Banks & NBFCs.
      </p>
    </section>
  )
}
