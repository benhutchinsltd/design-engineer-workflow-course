type BadgeProps = {
  label: string
  tone: "neutral" | "success" | "warning"
}

function Badge({ label, tone }: BadgeProps) {
  const tones = {
    neutral: "bg-gray-100 text-gray-800",
    success: "bg-green-100 text-green-800",
    warning: "bg-yellow-100 text-yellow-800",
  }
  return (
    <span className={`rounded-full px-3 py-1 text-sm font-medium ${tones[tone]}`}>
      {label}
    </span>
  )
}

export function Playground() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Playground</h1>
      <p>Hello from React.</p>
      <div className="flex gap-2">
        <Badge label="Finished" tone="success" />
        <Badge label="Due soon" tone="warning" />
        <Badge label="Draft" tone="neutral" />
        <Badge label="Done" tone="success" />
        </div>
    </div>
  )
}

