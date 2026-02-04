export const StatusBadge = ({ status }: { status: string }) => {
  const colors: Record<string, string> = {
    New: 'text-blue-400 bg-blue-400/10',
    'Pending Review': 'text-yellow-500 bg-yellow-500/10',
    Completed: 'text-green-500 bg-green-500/10',
  }

  return (
    <span
      className={`px-2 py-1 rounded-full text-[10px] font-medium ${colors[status] || 'bg-gray-500/10'}`}
    >
      ● {status}
    </span>
  )
}
