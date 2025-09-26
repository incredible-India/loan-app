export default function ApplyCard() {
  return (
    <aside className="card p-6 flex flex-col">
      <h3 className="text-lg font-semibold text-slate-900">Avail Personal Loan For All Your Needs</h3>
      <div className="mt-4 flex-1 grid grid-cols-3 gap-3">
        <div className="rounded-lg border p-3 text-center">
          <div className="mx-auto h-12 w-12 rounded-full bg-orange-100 grid place-content-center">💳</div>
          <p className="mt-2 text-xs font-medium text-slate-700">Shopping</p>
        </div>
        <div className="rounded-lg border p-3 text-center">
          <div className="mx-auto h-12 w-12 rounded-full bg-blue-100 grid place-content-center">🎓</div>
          <p className="mt-2 text-xs font-medium text-slate-700">Education</p>
        </div>
        <div className="rounded-lg border p-3 text-center">
          <div className="mx-auto h-12 w-12 rounded-full bg-green-100 grid place-content-center">🏠</div>
          <p className="mt-2 text-xs font-medium text-slate-700">Home</p>
        </div>
        <div className="rounded-lg border p-3 text-center">
          <div className="mx-auto h-12 w-12 rounded-full bg-violet-100 grid place-content-center">🚗</div>
          <p className="mt-2 text-xs font-medium text-slate-700">Vehicle</p>
        </div>
        <div className="rounded-lg border p-3 text-center">
          <div className="mx-auto h-12 w-12 rounded-full bg-pink-100 grid place-content-center">💼</div>
          <p className="mt-2 text-xs font-medium text-slate-700">Business</p>
        </div>
        <div className="rounded-lg border p-3 text-center">
          <div className="mx-auto h-12 w-12 rounded-full bg-yellow-100 grid place-content-center">✈️</div>
          <p className="mt-2 text-xs font-medium text-slate-700">Travel</p>
        </div>
      </div>
      <button className="mt-5 h-11 rounded-lg bg-green-500 text-white font-semibold shadow hover:bg-green-600">Apply Now</button>
    </aside>
  )
}
