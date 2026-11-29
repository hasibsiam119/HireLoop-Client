import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from "@/components/ui/sidebar"
import {  useSession } from "@/lib/auth-client"


const menuItemsByRole ={
    admin:[],
    recruiter:[],
    seeker:[]
}

export function DashboardSidebar() {
    const {data:session, isPending} =useSession()
    const role = session?.user?.role || "seeker"
    return (
        <Sidebar>
            <SidebarHeader />
            <SidebarContent>
                <SidebarGroup />
                <SidebarMenu>
                    {
                    // menuItemsByRole[role].map((project) => (
                    //     <SidebarMenuItem key={item.id}>
                    //         <SidebarMenuButton render={<a href={item.url} />}>
                    //             <item.icon />
                    //             <span>{item.name}</span>
                    //         </SidebarMenuButton>
                    //     </SidebarMenuItem>
                    // ))
                    
                    }
                </SidebarMenu>
                <SidebarGroup />
            </SidebarContent>
            <SidebarFooter />
        </Sidebar>
    )
}