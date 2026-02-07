import { useParams, Link } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { AccountStatus } from '../components/accounts/AccountStatus'

export const AccountPage = () => {
  const { id } = useParams<{ id: string }>()

  return (
    <div className="p-6 max-w-[1600px] mx-auto space-y-6">
      <nav className="text-xs text-gray-500 mb-2">
        <Link to="/dashboard" className="hover:text-blue-400">
          Dashboard
        </Link>{' '}
        /
        <Link to="/accounts" className="hover:text-blue-400 mx-1">
          Accounts
        </Link>{' '}
        /<span className="text-blue-400">Maritime Logistics Corp</span>
      </nav>

      <div className="flex justify-between items-start">
        <div className="flex gap-4">
          <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center overflow-hidden">
            <img src="https://via.placeholder.com/100" alt="logo" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Maritime Logistics Corp</h1>
            <div className="flex gap-6 mt-2 text-sm text-gray-400">
              <div>
                <p className="text-[10px] uppercase">Broker</p>
                <p className="text-white">Marsh McLennan</p>
              </div>
              <div>
                <p className="text-[10px] uppercase">Underwriter</p>
                <p className="text-white">Kate Johnson</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-yellow-500/10 border border-yellow-500/30 p-3 rounded-lg flex gap-4">
          <div className="text-yellow-500 font-bold">⚠ Needs Attention</div>
          <div className="text-xs text-gray-300">
            <p>Maintenance Required: 04/12/2025</p>
            <button className="text-blue-400 underline">View details</button>
          </div>
        </div>
      </div>

      {/* Performance Metrics Rows */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        <Card>
          <p className="text-[10px] text-gray-500 uppercase font-bold">Winnability</p>
          <p className="text-2xl font-bold mt-1">Very Strong</p>
          <div className="flex gap-1 mt-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-2 h-2 rounded-full bg-blue-500" />
            ))}
          </div>
        </Card>

        <Card>
          <p className="text-[10px] text-gray-500 uppercase font-bold">Loss Ratio</p>
          <div className="flex items-baseline gap-2">
            <p className="text-2xl font-bold mt-1">25%</p>
            <p className="text-xs text-green-400">vs 42% target</p>
          </div>
          <button className="text-[10px] text-blue-400 mt-2 underline">View history →</button>
        </Card>

        <Card>
          <p className="text-[10px] text-gray-500 uppercase font-bold">Premium Growth</p>
          <div className="flex items-baseline gap-2">
            <p className="text-2xl font-bold mt-1">12.4%</p>
            <p className="text-xs text-gray-400">YoY Increase</p>
          </div>
          <p className="text-[10px] text-gray-500 mt-1">$1.2M vs $1.1M Target</p>
        </Card>

        <Card>
          <p className="text-[10px] text-gray-500 uppercase font-bold">Exposure Distribution</p>
          <div className="space-y-1 mt-2">
            <div className="flex justify-between text-[10px] uppercase">
              <span>Marine Cargo</span>
              <span>72.4%</span>
            </div>
            <div className="w-full h-1 bg-gray-800 rounded-full overflow-hidden">
              <div className="bg-blue-500 h-full w-[72%]" />
            </div>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-7">
          <AccountStatus currentStep="Quote" />
        </div>

        <div className="col-span-12 lg:col-span-5">
          <Card title="Compliance & Documentation">
            <div className="grid grid-cols-2 gap-2">
              <div className="flex items-center gap-2 text-green-400 text-sm">
                ✓ KYC verification
              </div>
              <div className="flex items-center gap-2 text-green-400 text-sm">
                ✓ Regulatory Approval
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Здесь будут Winnability, Communication и т.д. */}
    </div>
  )
}
