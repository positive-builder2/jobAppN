import { RollerCoaster } from "lucide-react"
import {z} from "zod"

export const registerSchema = z.object({
    name:z.string()
    .trim()
    .min(2,"Must be Atleast 2char long")
    .max(255,"Name must not Exceed 255 characters"),

    username:z.string()
    .trim()
    .min(3,"Username must be Atleast 3 character Long")
    .max(255,"Username must not exceed 255 characters")
    .regex(
        /^[a-zA-Z0-9_-]+$/,
        "Username can only contain letters,numbers"
    ),

    email:z.
    email("Please Enter a valid Email Adddress")
    .trim()
    .max(255,"Email Address Must not Exceed 255 characters")
    .toLowerCase(),

    password:
    z.string()
    .min(8,"Password Must be atleast 8 characters long")
    .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        "Password must contain at least one lowercase, one uppercase, and one number"
    ),

    role:z
    .enum(["applicant","employee"],{
        error:"Role Must be Applicant or Employee"
    })
    .default("applicant")

})

export type registerUserData= z.infer<typeof registerSchema>;

export const registerSchemawithConfirmPassword = registerSchema
.extend({
    confirmPassword:z.string(),
})
.refine((data) => data.password === data.confirmPassword,{
    message:"Passwords don't match",
    path:["confirmPassword"]
});

export type RegisterUserDataWithConfirmData = z.infer<typeof registerSchemawithConfirmPassword>

export const loginSchema = z.object({
    username:z.string()
    .trim()
    .min(3,"Username must be Atleast 3 character Long")
    .max(255,"Username must not exceed 255 characters")
    .regex(
        /^[a-zA-Z0-9_-]+$/,
        "Username can only contain letters,numbers"
    ),
    password:
    z.string()
    .min(8,"Password Must be atleast 8 characters long")
    .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
        "Password must contain at least one lowercase, one uppercase, and one number"
    ),
})

export type LoginUserData = z.infer<typeof loginSchema>;