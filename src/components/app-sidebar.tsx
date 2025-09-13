"use client";

import {
    Sidebar,
    SidebarHeader,
    SidebarContent,
    SidebarFooter,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
    SidebarGroup,
    SidebarGroupLabel
} from "@/components/ui/sidebar";
import { EcoSightLogo } from "@/components/ecosight-logo";
import { Home, Globe, BarChart, ShieldCheck, Settings, LifeBuoy, LogOut } from "lucide-react";
import { usePathname } from 'next/navigation';
import Link from "next/link";
import { signOutAction } from "@/app/auth/actions";
import { useRouter } from "next/navigation";

export default function AppSidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const menuItems = [
        { href: "/dashboard", icon: <Home />, label: "Dashboard" },
        { href: "/dashboard/global-view", icon: <Globe />, label: "Global View" },
        { href: "/dashboard/analytics", icon: <BarChart />, label: "Analytics" },
        { href: "/dashboard/risk-management", icon: <ShieldCheck />, label: "Risk Management" },
    ];
    
    const accountMenuItems = [
        { href: "/dashboard/settings", icon: <Settings />, label: "Settings" },
        { href: "/dashboard/support", icon: <LifeBuoy />, label: "Support" },
    ]

    const handleLogout = async () => {
        await signOutAction();
        router.push('/login');
    }

    return (
        <Sidebar collapsible="icon">
            <SidebarHeader>
                <EcoSightLogo />
            </SidebarHeader>
            <SidebarContent>
                <SidebarMenu>
                    {menuItems.map((item) => (
                         <SidebarMenuItem key={item.href}>
                            <Link href={item.href}>
                                <SidebarMenuButton isActive={pathname === item.href} tooltip={item.label}>
                                    {item.icon}
                                    <span>{item.label}</span>
                                </SidebarMenuButton>
                            </Link>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarContent>
            <SidebarFooter>
                <SidebarGroup>
                    <SidebarGroupLabel>Account</SidebarGroupLabel>
                    <SidebarMenu>
                        {accountMenuItems.map((item) => (
                            <SidebarMenuItem key={item.href}>
                                <Link href={item.href}>
                                    <SidebarMenuButton isActive={pathname === item.href} tooltip={item.label}>
                                        {item.icon}
                                        <span>{item.label}</span>
                                    </SidebarMenuButton>
                                </Link>
                            </SidebarMenuItem>
                        ))}
                        <SidebarMenuItem>
                           <SidebarMenuButton tooltip="Logout" onClick={handleLogout}>
                                <LogOut />
                                <span>Logout</span>
                           </SidebarMenuButton>
                        </SidebarMenuItem>
                    </SidebarMenu>
                </SidebarGroup>
            </SidebarFooter>
        </Sidebar>
    );
}
