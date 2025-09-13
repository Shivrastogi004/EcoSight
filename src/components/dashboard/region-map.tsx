import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import Image from 'next/image';
import { Button } from "@/components/ui/button";
import { Loader2, Maximize, MountainSnow } from "lucide-react";
import { Skeleton } from "../ui/skeleton";

export function RegionMap({ region, image, isGenerating }: { region: string, image: string | null, isGenerating: boolean }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline">Region Overview</CardTitle>
                <CardDescription>Selected Area: {region}</CardDescription>
            </CardHeader>
            <CardContent className="relative aspect-video">
                 {isGenerating && (
                    <Skeleton className="h-full w-full rounded-md flex items-center justify-center">
                      <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    </Skeleton>
                 )}
                 {!isGenerating && image && (
                    <Image
                        src={image}
                        alt={`Map of ${region}`}
                        data-ai-hint="satellite map"
                        fill
                        className="rounded-md object-cover"
                        key={image}
                    />
                 )}
                 {!isGenerating && !image && (
                    <div className="h-full w-full rounded-md bg-muted/50 flex flex-col items-center justify-center">
                        <MountainSnow className="h-12 w-12 text-muted-foreground" />
                        <p className="mt-2 text-sm text-muted-foreground">No map generated</p>
                    </div>
                 )}
                <Button variant="secondary" size="icon" className="absolute top-2 right-2 h-8 w-8 bg-background/50 backdrop-blur-sm">
                    <Maximize className="h-4 w-4"/>
                    <span className="sr-only">Expand Map</span>
                </Button>
            </CardContent>
        </Card>
    );
}
