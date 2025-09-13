import { Leaf } from 'lucide-react';

export function EcoSightLogo() {
  return (
    <div className="flex items-center gap-2 p-2">
        <div className="p-2 rounded-lg bg-primary text-primary-foreground">
             <Leaf className="h-6 w-6" />
        </div>
      <span className="font-headline text-xl font-bold tracking-wider text-foreground group-data-[collapsible=icon]:hidden">
        EcoSight
      </span>
    </div>
  );
}
