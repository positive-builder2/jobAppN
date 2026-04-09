import {cache} from "react"
import { cookies } from "next/headers"
import { validateSessionAndGetUser } from "./session";


export const getCurrentUser = cache(async ()=>{
    const cookieStore = await cookies();
    const session  = cookieStore.get("session")?.value

    if(!session) return null;

    const user = await validateSessionAndGetUser(session);
    return user;
})