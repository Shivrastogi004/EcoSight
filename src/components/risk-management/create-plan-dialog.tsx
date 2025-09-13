"use client"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ListChecks } from "lucide-react"

export function CreatePlanDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button><ListChecks className="mr-2"/> Create New Plan</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Create New Mitigation Plan</DialogTitle>
          <DialogDescription>
            Define a new strategy to address a potential environmental risk.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Plan Title
            </Label>
            <Input id="name" placeholder="e.g., California Wildfire Protocol" className="col-span-3" />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="description" className="text-right">
              Description
            </Label>
            <Textarea id="description" placeholder="Describe the plan's objectives and scope." className="col-span-3" />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">Save Plan</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
