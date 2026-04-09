import { Bookmark, Briefcase, Building, CreditCard, Icon, LayoutDashboard, Plus, Settings, User } from "lucide-react";
import React from "react"
import Link from "next/link";

const base = "/employee-dashboard/";

const navigationItems = [
    {name:"Overview",icon:LayoutDashboard,href: base+'/'},
    {name:"Employee Profile",icon:User},
    {name:"Post a Job",icon:Plus},
    {name:"My Jobs",icon:Briefcase},
    {name:"Saved Candidate",icon:Bookmark},
    {name:"Plans & Building",icon:CreditCard},
    {name:"All Companies",icon:Building},
    {name:"Settings",icon:Settings,href:base+"/settings"},
];


const EmployeeSidebar = ()=>{
    return (
        <div className="w-64 bg-card border-r border-border fixed bottom-0 top-0">
            <div className="p-6">
                <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                    Employee Dashboard
                </h2>
            </div>
        
        <div>
            {
                navigationItems.map((currNav)=>{
                    return (
                        <Link 
                        key={currNav.name} 
                        href={currNav.href || "#"}
                        className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-lg transition">
                            {currNav.name}
                        </Link>
                    )
                })
            }
        </div>
        </div>
    )
}

export default EmployeeSidebar;