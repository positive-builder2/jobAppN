import { logoutUserAction } from "@/actions/loginAction";

import { Button } from "@/components/ui/button";
import { getCurrentUser } from "@/actions/queries";

export default async  function Home() {

  const user = await getCurrentUser();
  console.log(user);
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <h1>
        Welcome Back {user?.role}
        <Button onClick={logoutUserAction}>
          Logout
        </Button>
      </h1>
        
    </div>
  );
}
