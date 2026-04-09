"use server"
import {db} from "@/config/db"
import {eq} from "drizzle-orm"
import {users} from "@/drizzle/schema"
import argon from "argon2"
import { loginSchema } from "./schema/schema"
import { createSessionAndSetCookies, invalidateSession } from "./session"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"
import crypto from "crypto"

export const loginAction = async (data:{
    username:string,
    password:string
})=>{
    const {data:validatedData,error} = loginSchema.safeParse(data);
    if(error) return {status:"ERROR",message:error.issues[0].message}
    const {username,password} = validatedData;
    try 
    {
        const [user] = await db.
    select().
    from(users)
    .where(eq(users.username,username))

    if(!user)
    {
        return {
            status:"Error",
            message:"Invalid Email or Password"
        }
    }
    const validPassword = await argon.verify(user.password,password)
    if(!validPassword)
    {
        return {
            status:"Error",
            message:"Invalid Email or Password"
        }
    }

    await createSessionAndSetCookies(user.id);
    console.log("User is",user);

    return {
        status:"Success",
        message:"Logon Successfully"
    }

    }
    catch(err)
    {
        console.log(err);
        return {
            status:"Error",
            message:"Unknow Error ..."
        }
    }
}

//logout

export const logoutUserAction = async ()=>{
    const cookieStore = await cookies();
    const session = cookieStore.get("session")?.value;

    if(!session) return redirect('/login');

    const hashedToken = crypto
    .createHash("sha-256")
    .update("session")
    .digest("hex")

    await invalidateSession(hashedToken);
    cookieStore.delete("session");

    return redirect("/login");
}