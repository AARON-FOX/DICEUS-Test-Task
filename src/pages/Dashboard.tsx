import { Card } from '../components/ui/Card'
import { StatusBadge } from '../components/ui/StatusBadge'
import { Table } from '../components/ui/Table'
import type { Account, Column, WorkTask } from '../types'
import dashboardDataRaw from '../mock/dashboard.json'
import accountsDataRaw from '../mock/accounts.json'
import { GoalIndicator } from '../components/dashboard/GoalIndicator'
import { MarketIntelligence } from '../components/dashboard/MarketIntelligence'
import { LossRatioBadge } from '../components/ui/LossRatioBadge'
import { AppetiteBadge } from '../components/ui/AppetiteBadge'
import { useNavigate } from 'react-router-dom'

const dashboardData = dashboardDataRaw as WorkTask[]
const accountsData = accountsDataRaw as Account[]

const columns: Column<WorkTask>[] = [
  {
    header: 'Originator',
    accessor: (task) => (
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-full bg-blue-900 flex items-center justify-center text-[10px]">
          {task.initials}
        </div>
        <span>{task.originator}</span>
      </div>
    ),
  },
  {
    header: 'Client / Line',
    accessor: (task) => (
      <div>
        <div className="font-medium">{task.client}</div>
        <div className="text-xs text-gray-500">{task.line}</div>
      </div>
    ),
  },
  { header: 'Type', accessor: 'type' },
  {
    header: 'Status',
    accessor: (task) => <StatusBadge status={task.status} />,
  },
  { header: 'Created', accessor: 'created' },
  {
    header: '',
    accessor: () => <button className="text-gray-500 hover:text-white">ⓘ</button>,
    className: 'text-right',
  },
]

const accountColumns: Column<Account>[] = [
  {
    header: 'Account Name / Type',
    accessor: (acc) => (
      <div>
        <div className="font-medium text-white">{acc.name}</div>
        <div className="text-[11px] text-gray-500">{acc.type}</div>
      </div>
    ),
  },
  { header: 'Line', accessor: 'line' },
  { header: 'Broker', accessor: 'broker' },
  { header: 'Renewal Date', accessor: 'renewalDate' },
  {
    header: 'Premium',
    accessor: (acc) => <span className="text-blue-400 font-semibold">{acc.premium}</span>,
  },
  { header: 'Loss Ratio', accessor: (acc) => <LossRatioBadge value={acc.lossRatio} /> },
  { header: 'Appetite', accessor: (acc) => <AppetiteBadge level={acc.appetite} /> },
  {
    header: 'Status',
    accessor: (acc) => (
      <div className="flex items-center gap-1.5">
        <div
          className={`w-1.5 h-1.5 rounded-full ${acc.status === 'Active' ? 'bg-green-500' : 'bg-yellow-500'}`}
        />
        <span className="text-xs">{acc.status}</span>
      </div>
    ),
  },
  {
    header: 'Triage',
    accessor: (acc) => (
      <span className="px-2 py-0.5 border border-blue-500/50 rounded-3xl text-blue-400 text-[10px]">
        {acc.triage}
      </span>
    )
  },
  {
    header: 'Winnability',
    accessor: (acc) => (
      <div className="flex items-center gap-2">
        <div className="flex gap-0.5">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="w-1.5 h-1.5 rounded-full bg-blue-500" />
          ))}
        </div>
        <span className="text-[11px] text-blue-400 whitespace-nowrap">{acc.winnability}</span>
      </div>
    ),
  },
  {
    header: '',
    accessor: () => <button className="text-gray-500 hover:text-white">ⓘ</button>,
    className: 'text-right',
  },
]

const actionNames = [
  { id: '1', name: 'New Submission' },
  { id: '2', name: 'Quote Builder' },
  { id: '3', name: 'Risks Models' },
  { id: '4', name: 'Documents Upload' },
]

export const Dashboard = () => {
  const navigate = useNavigate()

  return (
    <div className="p-6 max-w-[1600px] mx-auto">
      <header className="mb-8">
        <h1 className="text-2xl font-bold">Hi Arthur, welcome! You have 12 open tasks.</h1>
      </header>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8">
          <Card title="Work Queue">
            <div className="flex gap-2 mb-4 border-b border-gray-800 pb-2">
              <button className="bg-blue-500 px-4 py-1 rounded-3xl">
                Assigned to me (12)
              </button>
              <button className="bg-gray-950 px-4 py-1 rounded-3xl">Pending Review (8)</button>
              <button className="bg-gray-950 px-4 py-1 rounded-3xl">Referrals (3)</button>
            </div>
            <Table columns={columns} data={dashboardData} />
          </Card>
        </div>

        <div className='col-span-12 lg:col-span-2'>
          <Card title="Portfolio goals">
            <GoalIndicator
              label="Portfolio Loss Ratio Target"
              currentValue="48.2%"
              targetValue="TG: 55%"
              percentage={48}
              type="gradient"
              statusText="−6.8% (GOOD)"
            />

            <GoalIndicator
              label="Renewal Retention"
              currentValue="88%"
              targetValue="TG: 85-90%"
              percentage={10}
              type="gradient"
              statusText="ON TARGET"
            />

            <GoalIndicator
              label="New Business Target"
              currentValue="$8.1M"
              targetValue="$12M"
              percentage={67}
              type="simple"
            />

            <GoalIndicator
              label="Annual GWP Target"
              currentValue="$26.4M"
              targetValue="$42M"
              percentage={63}
              type="simple"
            />
          </Card>
        </div>

        <div className="col-span-12 lg:col-span-2 space-y-3">
          <Card title="Quick actions">
            <div className="flex flex-col gap-3">
              {actionNames.map((action) => (
                <button key={action.id} className="bg-blue-600 hover:bg-blue-700 py-2 rounded-3xl">
                  {action.name}
                </button>
              ))}
            </div>
          </Card>

          <Card title="Market intelligence">
            <MarketIntelligence />
          </Card>
        </div>

        <div className="col-span-12">
          <Card>
            <div className="flex gap-5 items-center mb-6">
              <h2 className="text-xl font-bold">My accounts</h2>

              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Search accounts..."
                  className="bg-[#161b22] border border-gray-800 rounded-3xl px-3 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500 w-48"
                />

                <button className="px-3 py-1 border border-blue-500 rounded-3xl text-xs text-blue-500">Filter</button>
                <button className="px-3 py-1 border border-blue-500 rounded-3xl text-xs text-blue-500">Sort</button>
                <button className="px-3 py-1 border border-blue-500 rounded-3xl text-xs text-blue-500">Group</button>
                <button className="px-3 py-1 bg-blue-500 rounded-3xl text-xs font-bold">+ New</button>
              </div>
            </div>

            <Table
              columns={accountColumns}
              data={accountsData}
              onRowClick={(acc) => navigate(`/account/${acc.id}`)}
            />
          </Card>
        </div>
      </div>
    </div>
  )
}
