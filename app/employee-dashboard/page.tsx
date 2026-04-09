import { getCurrentUser } from "@/actions/queries";
import { StatsCard } from "@/features/employee/employee-stats";
import { redirect } from "next/navigation";


const EmployeeDashboard = async ()=>{
    const user = await getCurrentUser();

    if(!user) redirect("/login");
    return (
        <div>
            <h1>
        Welcome ,Employee - {user?.name}
    </h1>
    <StatsCard/>
        </div>
    )
}

export default EmployeeDashboard;