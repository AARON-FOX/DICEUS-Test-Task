import { Card } from '../ui/Card'

const steps = ['Submitted', 'Review', 'Quote', 'Bind', 'Issue', 'Renew']

export const AccountStatus = ({ currentStep }: { currentStep: string }) => {
  const currentIndex = steps.indexOf(currentStep)

  return (
    <Card title="Account Status">
      <div className="relative flex justify-between items-center mt-4 px-4">

        <div className="absolute top-1/2 left-10 right-10 h-[2px] bg-gray-800 -translate-y-1/2 z-0" />

        <div
          className="absolute top-1/2 left-10 h-[2px] bg-green-500 -translate-y-1/2 z-0 transition-all duration-700"
          style={{ width: `${(currentIndex / (steps.length - 1)) * 85}%` }}
        />

        {steps.map((step, index) => {
          const isCompleted = index < currentIndex
          const isActive = index === currentIndex

          return (
            <div key={step} className="relative z-10 flex flex-col items-center">
              <div className={`
                w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors duration-300
                ${isCompleted ? 'bg-green-500 border-green-500' : isActive ? 'bg-[#161b22] border-green-500' : 'bg-[#161b22] border-gray-700'}
              `}>
                {(isCompleted || isActive) && (
                  <div className={`w-2 h-2 rounded-full ${isCompleted ? 'bg-white' : 'bg-green-500'}`} />
                )}
              </div>

              <span className={`mt-2 text-[10px] font-medium uppercase tracking-wider ${isActive ? 'text-white' : 'text-gray-500'}`}>
                {step}
              </span>
            </div>
          )
        })}
      </div>
    </Card>
  )
}
