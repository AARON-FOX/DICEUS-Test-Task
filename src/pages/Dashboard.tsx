import { Card } from '../components/ui/Card'
import { StatusBadge } from '../components/ui/StatusBadge'
import { Table } from '../components/ui/Table'
import type { Column, WorkTask } from '../types'
import dashboardDataRaw from '../mock/dashboard.json'
import { GoalIndicator } from '../components/dashboard/GoalIndicator'
import { MarketIntelligence } from '../components/dashboard/MarketIntelligence'

const dashboardData = dashboardDataRaw as WorkTask[]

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

const actionNames = [
  { id: '1', name: 'New Submission' },
  { id: '2', name: 'Quote Builder' },
  { id: '3', name: 'Risks Models' },
  { id: '4', name: 'Documents Upload' },
]

export const Dashboard = () => {
  return (
    <div className="p-6 max-w-[1600px] mx-auto space-y-6">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold">Hi Arthur, welcome! You have 12 open tasks.</h1>
      </header>

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <Card title="Work Queue">
            <div className="flex gap-4 mb-4 border-b border-gray-800 pb-2">
              <button className="text-blue-500 border-b border-blue-500 pb-2">
                Assigned to me (12)
              </button>
              <button className="text-gray-500">Pending Review (8)</button>
              <button className="text-gray-500">Referrals (3)</button>
            </div>
            <Table columns={columns} data={dashboardData} />
          </Card>
        </div>

        <div className="col-span-12 lg:col-span-4 space-y-6">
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
          <Card title="My accounts">
            <div className="h-64 border border-dashed border-gray-700 flex items-center justify-center">
              Accounts Table Placeholder
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
