import InterestRates from './components/InterestRates'
import LendersWidget from './components/LendersWidget'
import HowToChoose from './components/HowToChoose'
import ApplyCard from './components/ApplyCard'
import ComparisonTable from './components/ComparisonTable'
import FeesTable from './components/FeesTable'

function App() {
  return (
    <div className="min-h-screen">
      <main className="mx-auto max-w-6xl px-4 py-8 space-y-8">
        {/* Row 1 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <InterestRates />
          </div>
          <LendersWidget />
        </div>

        {/* Row 2 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <HowToChoose />
          </div>
          <ApplyCard />
        </div>

        {/* Row 3 - full width sections */}
        <ComparisonTable />
        <FeesTable />
      </main>
    </div>
  )
}

export default App
