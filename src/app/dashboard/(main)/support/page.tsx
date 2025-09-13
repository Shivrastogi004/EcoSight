import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { LifeBuoy, BookOpen, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function SupportPage() {
  return (
    <>
      <DashboardHeader title="Support" />
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
          <div className="space-y-8">
             <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="text-primary" />
                  Contact Support
                </CardTitle>
                <CardDescription>Have a question? Our team is here to help.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="first-name">First Name</Label>
                    <Input id="first-name" placeholder="Jane" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="last-name">Last Name</Label>
                    <Input id="last-name" placeholder="Doe" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="j.doe@ecocorp.com" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="Please describe your issue..." />
                </div>
                <Button className="w-full">Send Message</Button>
              </CardContent>
            </Card>
          </div>
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="text-primary" />
                  Knowledge Base
                </CardTitle>
                 <CardDescription>Find answers to common questions and tutorials.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Input placeholder="Search documentation..." />
                <div className="space-y-2">
                    <Button variant="link" className="p-0 h-auto">Getting Started with EcoSight</Button>
                    <Button variant="link" className="p-0 h-auto">How to Interpret Risk Predictions</Button>
                    <Button variant="link" className="p-0 h-auto">Managing Your Account</Button>
                    <Button variant="link" className="p-0 h-auto">API Integration Guide</Button>
                </div>
              </CardContent>
            </Card>
             <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <LifeBuoy className="text-primary" />
                  System Status
                </CardTitle>
                 <CardDescription>Check the current status of our services.</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center gap-4">
                 <div className="h-4 w-4 rounded-full bg-green-500 animate-pulse"></div>
                 <p className="font-semibold text-green-400">All Systems Operational</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </>
  );
}
