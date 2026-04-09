"use server"
import {db} from "@/config/db";
import { applicant, employee, users } from "@/drizzle/schema";

import argon from "argon2"
import { eq,or } from "drizzle-orm";
import { registerSchema } from "./schema/schema";
import { createSessionAndSetCookies } from "./session";

export const registrationAction = async (data:{
    name:string,
    username:string,
    email:string,
    password:string,
    role:"applicant"|"employee"
})=>{
    const {data:validatedData,error} = registerSchema.safeParse(data);
    if(error) return {status:"ERROR",message:error.issues[0].message}
    const {name,username,email,password,role} = validatedData;


    const [user] = await db
    .select()
    .from(users)
    .where(or(eq(users.email,email),eq(users.username,username)));

    if(user)
    {
        if(user.email === email)
        {
            return {
                status:"Error.!",
            message:"Email ALready Registered!"
            }
        }
        else if(user.username === username)
        {
            return {
                status:"Error.!",
            message:"Username Already Exists!"
            }
        }
    }
    const hashedPassword = await argon.hash(password)

    await db.transaction(async (tx)=>{

    
    try 
    {
        const [result] = await tx.insert(users).values({name:name,username:username,email:email,password:hashedPassword,role:role});

        console.log(result)

        

        if(role === "applicant")
        {
            await tx.insert(applicant).values({id:result.insertId});
        }
        else if(role === "employee")
        {
            await tx.insert(employee).values({id:result.insertId});
        }
        await createSessionAndSetCookies(result.insertId,tx)
        return {
            status:"SUCCESS",
            message:"Registration Successful"
        }
    }
    catch(err)
    {
        return {
            status:"Error.!",
            message:"Unknown Error Occured Please try Again!"
        }
    }
    });
}