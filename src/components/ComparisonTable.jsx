export default function ComparisonTable() {
  return (
    <section className="card p-6">
      <div className="mb-2"><span className="chip">Comparison Table</span></div>
      <h2 className="mb-4">Borrowly vs Banks</h2>
      <p className="text-sm text-slate-600 mb-6">
        See how Borrowly stacks up against traditional banks when it comes to speed, documents, costs, and flexibility.
      </p>

      <div className="overflow-x-auto">
        <table className="table">
          <thead>
            <tr>
              <th>Feature</th>
              <th>Borrowly</th>
              <th>Banks</th>
            </tr>
          </thead>
          <tbody className="bg-white">
            <tr className="table-row">
              <td className="font-medium text-slate-900">Loan Approval</td>
              <td>Instant (minutes)</td>
              <td>3 – 7 working days</td>
            </tr>
            <tr className="table-row">
              <td className="font-medium text-slate-900">Documents</td>
              <td>PAN, Aadhaar, Income Proof</td>
              <td>Many docs, collateral</td>
            </tr>
            <tr className="table-row">
              <td className="font-medium text-slate-900">Fees</td>
              <td>0.50% – 2.5%</td>
              <td>1% – 3%</td>
            </tr>
            <tr className="table-row">
              <td className="font-medium text-slate-900">Transparency</td>
              <td>100% upfront</td>
              <td>Hidden fine print</td>
            </tr>
            <tr>
              <td className="font-medium text-slate-900">Flexibility</td>
              <td>Free/low-cost prepayment</td>
              <td>Penalty, lock-in</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  )
}
