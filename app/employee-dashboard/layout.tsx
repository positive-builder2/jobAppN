import { getCurrentUser } from "@/actions/queries"
import { redirect } from "next/navigation";
import React from "react"
import EmployeeSidebar from "@/features/employee/employee-sidebar";

export default async function DashboardLayout({
    children,
}:Readonly<{
    children:React.ReactNode
}>){
    const user =  await getCurrentUser();
    console.log("User data:",user);

    if(!user) redirect("/login");

    if(user.role !== "employee") redirect("/dashboard");

    return(
        <div className="flex min-h-screen bg-background">
            {<EmployeeSidebar/>}
            <main className="container mx-auto mt-5 ml-70 mr-5">{children}</main>
        </div>
    )
}