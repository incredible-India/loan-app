const lenders = [
  'HDFC', 'ICICI', 'Axis', 'Kotak', 'Bajaj', 'Tata', 'IDFC', 'IndusInd', 'YES'
]

export default function LendersWidget() {
  return (
    <aside className="card p-6">
      <h3 className="text-lg font-semibold text-slate-900">Find Trusted Personal Loan Lenders</h3>
      <div className="mt-4 grid grid-cols-3 gap-3">
        {lenders.map((l, idx) => (
          <div key={idx} className="flex flex-col items-center justify-center gap-2 p-3 border rounded-lg hover:shadow-sm">
            <div className="h-10 w-10 rounded-full bg-blue-100 text-brand grid place-content-center font-semibold">
              {l[0]}
            </div>
            <div className="text-xs font-medium text-slate-700">{l}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 text-right">
        <a href="#" className="text-sm font-medium">View all</a>
      </div>
    </aside>
  )
}
