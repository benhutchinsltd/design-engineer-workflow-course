import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function Playground() {
  return (
    <div className="mx-auto grid max-w-md gap-8 p-6">
      <h1 className="text-2xl font-bold">Components</h1>

      <section className="grid gap-2">
        <h2 className="font-semibold">Buttons</h2>
        <div className="flex flex-wrap gap-2">
          <Button>Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="success">Success</Button>
          <Button disabled>Disabled</Button>
          <Button size="xl">Extra large</Button>
        </div>
      </section>

      <section className="grid gap-2">
        <h2 className="font-semibold">Badges</h2>
        <div className="flex flex-wrap gap-2">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
        </div>
      </section>

      <section className="grid gap-3">
        <h2 className="font-semibold">Form</h2>
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="name@example.com" />
        <div className="flex items-center gap-2">
          <Checkbox id="terms" />
          <Label htmlFor="terms">I agree to the terms</Label>
        </div>
        <Button>Submit</Button>
      </section>

      <section className="grid gap-2">
        <h2 className="font-semibold">Card</h2>
        <Card>
          <CardHeader>
            <CardTitle>Weekly summary</CardTitle>
            <CardDescription>Five tasks done, two to go.</CardDescription>
          </CardHeader>
          <CardContent>Card content goes here.</CardContent>
        </Card>
      </section>

      <section className="grid gap-2">
        <h2 className="font-semibold">Alert</h2>
        <Alert>
          <AlertTitle>Heads up</AlertTitle>
          <AlertDescription>You can change this later.</AlertDescription>
        </Alert>
      </section>

      <section className="grid gap-2">
        <h2 className="font-semibold">Tabs</h2>
        <Tabs defaultValue="account">
          <TabsList>
            <TabsTrigger value="account">Account</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
          </TabsList>
          <TabsContent value="account">Account settings go here.</TabsContent>
          <TabsContent value="password">Password settings go here.</TabsContent>
        </Tabs>
      </section>

      <section className="grid gap-2">
        <h2 className="font-semibold">Dialog</h2>
        <Dialog>
          <DialogTrigger render={<Button variant="outline" />}>
            Open dialog
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Are you sure?</DialogTitle>
              <DialogDescription>This can't be undone.</DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      </section>
    </div>
  )
}