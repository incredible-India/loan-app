export default function FeesTable() {
  const rows = [
    { band: '₹5,000 – ₹20,000', proc: '1.0% (min ₹100)', disb: '0.7%', rate: '24% p.a.', late: '₹200 + 2%/month' },
    { band: '₹20,000 – ₹60,000', proc: '1.0% (min ₹150)', disb: '0.7%', rate: '19.8% p.a.', late: '₹250 + 2%/month' },
    { band: '₹60,000 – ₹1,00,000', proc: '1.2% (min ₹200)', disb: '0.7%', rate: '18.0% p.a.', late: '₹300 + 2%/month' },
    { band: '₹1,00,000 – ₹2,00,000', proc: '1.5% (min ₹300)', disb: '0.7%', rate: '16.5% p.a.', late: '₹350 + 2%/month' },
  ]
  return (
    <section className="card p-6">
      <div className="mb-2"><span className="chip">Fees & Charges</span></div>
      <h2 className="mb-4">Transparent Fees</h2>
      <p className="text-sm text-slate-600 mb-6">
        See how Borrowly stacks up against traditional banks when it comes to speed, documents, costs, and flexibility.
      </p>

      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Loan Amount</th>
              <th>Processing Fee</th>
              <th>Disbursement Fee</th>
              <th>Interest Rate</th>
              <th>Late Penalty</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            {rows.map((r, i) => (
              <tr key={i} className={i !== rows.length - 1 ? 'table-row' : ''}>
                <td className="font-medium text-slate-900">{r.band}</td>
                <td>{r.proc}</td>
                <td>{r.disb}</td>
                <td>{r.rate}</td>
                <td>{r.late}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
