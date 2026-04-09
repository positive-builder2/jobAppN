import { getCurrentUser } from "@/actions/queries";
import { redirect } from "next/navigation";
import { toast } from "sonner";

const EmployeeDashBoard = async ()=>{

    const user = await getCurrentUser();

    if(user == null)
    {
        redirect('/login');
    }

    if(user.role !== 'employee')
    {
        redirect('/');
    }
     return (
        <div>
            <h1>Welcome Employee</h1>
        </div>
     )
}

export default EmployeeDashBoard;