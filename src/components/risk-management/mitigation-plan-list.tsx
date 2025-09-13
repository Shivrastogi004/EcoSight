import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { FileText, MoreVertical, Trash2, Pencil, Download } from "lucide-react"

export function MitigationPlanList() {
    const mitigationPlans = [
        { title: "Flood Mitigation Plan Q3 2024", description: "Comprehensive strategy for flood-prone areas in Southeast Asia.", status: "Active", statusColor: "text-green-400 bg-green-900/50 border-green-500/30" },
        { title: "Wildfire Prevention Protocol", description: "Updated protocols for California and Australia for the upcoming dry season.", status: "In Review", statusColor: "text-yellow-400 bg-yellow-900/50 border-yellow-500/30" },
        { title: "Deforestation Reversal Initiative", description: "A 5-year plan for the Amazon Rainforest.", status: "Draft", statusColor: "text-gray-400 bg-gray-700/50 border-gray-500/30" },
        { title: "Drought Resilience Program", description: "Water conservation and management plan for the Sahel region.", status: "Archived", statusColor: "text-purple-400 bg-purple-900/50 border-purple-500/30" },
    ];
    
    return (
        <div className="space-y-4">
            {mitigationPlans.map((plan, index) => (
                <Card key={index} className="bg-muted/50 transition-all hover:bg-muted/80">
                    <CardContent className="p-4 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <FileText className="h-8 w-8 text-primary"/>
                            <div className="max-w-md">
                                <h3 className="font-semibold">{plan.title}</h3>
                                <p className="text-sm text-muted-foreground truncate">{plan.description}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <Badge variant="outline" className={plan.statusColor}>
                                {plan.status}
                            </Badge>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon">
                                        <MoreVertical className="h-4 w-4"/>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuItem>
                                        <Pencil className="mr-2 h-4 w-4" />
                                        Edit
                                    </DropdownMenuItem>
                                    <DropdownMenuItem>
                                        <Download className="mr-2 h-4 w-4" />
                                        Download
                                    </DropdownMenuItem>
                                    <DropdownMenuItem className="text-red-500">
                                        <Trash2 className="mr-2 h-4 w-4" />
                                        Delete
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
