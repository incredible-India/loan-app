function CheckItem({ title, children }) {
  return (
    <li className="flex gap-3">
      <span className="mt-1 inline-flex h-5 w-5 items-center justify-center rounded-full bg-green-100 text-green-600">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5">
          <path fillRule="evenodd" d="M2.25 12a9.75 9.75 0 1119.5 0 9.75 9.75 0 01-19.5 0zm14.03-2.28a.75.75 0 10-1.06-1.06L10.5 13.38l-1.72-1.72a.75.75 0 10-1.06 1.06l2.25 2.25a.75.75 0 001.06 0l5.25-5.25z" clipRule="evenodd" />
        </svg>
      </span>
      <div>
        <p className="font-semibold text-slate-900">{title}</p>
        <p className="text-sm text-slate-600">{children}</p>
      </div>
    </li>
  )
}

export default function HowToChoose() {
  return (
    <section className="card p-6">
      <h2 className="mb-2">How to Choose the Best Loan with Borrowly?</h2>
      <p className="text-sm text-slate-600 mb-5">
        Choosing the right loan should be simple, fast, and transparent. At Borrowly, we put everything you need
        to compare offers side-by-side — all in one app. Here's how Borrowly makes it easier than the rest:
      </p>
      <ul className="space-y-4">
        <CheckItem title="Compare Instantly in the App">
          Check pre-approved offers, interest rates, EMI options, and repayment timelines in minutes. Borrowly keeps
          everything in one place.
        </CheckItem>
        <CheckItem title="Faster Than Banks & NBFCs">
          Get instant decisions and quick disbursals — no waiting. With Borrowly, your KYC is 100% digital and hassle-free.
        </CheckItem>
        <CheckItem title="Transparent Costs, No Surprises">
          Upfront, all-inclusive pricing. See the full cost of your loan in advance — no hidden charges later.
        </CheckItem>
        <CheckItem title="Flexible to Match Your Needs">
          Pick a repayment tenure that fits your budget. Want to repay early? Borrowly allows low-cost or free prepayments to
          reduce your loan burden whenever you're ready.
        </CheckItem>
      </ul>
    </section>
  )
}
