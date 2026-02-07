export type TaskStatus = 'New' | 'Pending Review' | 'Completed'

export interface WorkTask {
  id: string
  originator: string
  client: string
  line: string
  type: string
  status: TaskStatus
  created: string
  initials: string
}

export interface Column<T> {
  header: string
  accessor: keyof T | ((item: T) => React.ReactNode)
  className?: string
}

export interface MarketUpdate {
  id: string
  text: string
  color: 'red' | 'yellow' | 'blue'
}

export interface Account {
  id: string
  name: string
  type: string
  line: string
  broker: string
  renewalDate: string
  premium: string
  ratedPremium: string
  lossRatio: number
  appetite: 'High' | 'Medium' | 'Cautious'
  status: 'Active' | 'Under review'
  triage: number
  winnability: string
}
