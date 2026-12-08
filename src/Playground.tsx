export function Playground() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Tokens</h1>
      <div className="mt-4 flex flex-wrap gap-2">
        <div className="rounded-lg bg-primary p-4 text-primary-foreground">Primary</div>
        <div className="rounded-lg bg-secondary p-4 text-secondary-foreground">Secondary</div>
        <div className="rounded-lg bg-destructive p-4 text-white">Destructive</div>
        <div className="rounded-lg bg-success p-4 text-success-foreground">Success</div>
        <div className="rounded-lg border bg-card p-4 text-card-foreground">Card</div>
      </div>
    </div>
  )
}