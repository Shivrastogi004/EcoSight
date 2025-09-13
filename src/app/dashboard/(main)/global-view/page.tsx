import { DashboardHeader } from "@/components/dashboard/dashboard-header";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Globe, Flame, Waves, Wind, LandPlot } from "lucide-react";
import Image from "next/image";

export default function GlobalViewPage() {
  const liveFeed = [
    {
      id: 1,
      icon: <Flame className="h-6 w-6 text-red-500" />,
      title: "Wildfire Alert: California, USA",
      description: "Multiple new wildfires detected in Northern California. High risk level.",
      time: "5m ago",
      color: "bg-red-500/10 border-red-500/30",
    },
    {
      id: 2,
      icon: <Waves className="h-6 w-6 text-blue-500" />,
      title: "Flood Warning: Mekong Delta, Vietnam",
      description: "River levels have exceeded the warning threshold. Moderate risk.",
      time: "32m ago",
      color: "bg-blue-500/10 border-blue-500/30",
    },
    {
       id: 3,
       icon: <Wind className="h-6 w-6 text-yellow-500" />,
       title: "Air Quality Alert: New Delhi, India",
       description: "AQI has reached 'Unhealthy' levels. Advisory issued.",
       time: "1h ago",
       color: "bg-yellow-500/10 border-yellow-500/30",
    },
    {
      id: 4,
      icon: <LandPlot className="h-6 w-6 text-gray-500" />,
      title: "Seismic Activity: Andes, Peru",
      description: "Minor tremor (3.4M) detected. Low risk of damage.",
      time: "2h ago",
      color: "bg-gray-500/10 border-gray-500/30",
    }
  ];

  return (
    <>
      <DashboardHeader title="Global View" />
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-none grid grid-cols-1 lg:grid-cols-3 gap-6">
           <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Globe className="text-primary" />
                  Global Risk Hotspots
                </CardTitle>
                <CardDescription>
                    Real-time visualization of environmental risks across the world.
                </CardDescription>
              </CardHeader>
              <CardContent className="relative aspect-video">
                <Image 
                  src="https://picsum.photos/seed/world/1200/600"
                  alt="World map with risk hotspots"
                  data-ai-hint="world map"
                  fill
                  className="rounded-md object-cover"
                />
              </CardContent>
            </Card>
           </div>
           <div className="lg:col-span-1">
                <Card>
                    <CardHeader>
                        <CardTitle>Live Global Feed</CardTitle>
                        <CardDescription>Real-time environmental event updates.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {liveFeed.map((item) => (
                           <div key={item.id} className={`flex items-start gap-4 p-3 rounded-lg border ${item.color}`}>
                                <div className="p-2 bg-background rounded-full">{item.icon}</div>
                                <div className="flex-1">
                                    <p className="font-semibold">{item.title}</p>
                                    <p className="text-sm text-muted-foreground">{item.description}</p>
                                </div>
                                <span className="text-xs text-muted-foreground">{item.time}</span>
                           </div>
                        ))}
                    </CardContent>
                </Card>
           </div>
        </div>
      </main>
    </>
  );
}
