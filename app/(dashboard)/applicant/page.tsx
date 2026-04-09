import { getCurrentUser } from "@/actions/queries";
import { redirect } from "next/navigation";
import { toast } from "sonner";

const ApplicantDashBoard = async  ()=>{

    const user = await getCurrentUser();
    
    if(user == null)
    {
            redirect('/login');
    }
    
    if(user.role !== 'applicant')
    {
        redirect('/');
    } 
     return (
        <div>
            <h1>Welcome Applicant!</h1>
        </div>
     )
}

export default ApplicantDashBoard;