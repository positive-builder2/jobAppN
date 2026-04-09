"use client"
import { CardContent, CardDescription, CardHeader, CardTitle,Card, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { UserCheck } from "lucide-react";
import React, { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod";
import { registrationAction } from "@/actions/registrationAction";
import { toast } from "sonner";
import { useForm } from "react-hook-form";
import { registerSchemawithConfirmPassword, registerUserData,RegisterUserDataWithConfirmData } from "@/actions/schema/schema";
import Link from "next/link";
import { useRouter } from "next/navigation";


{/*interface RegistrationFormData{
    name:string,
    username:string,
    email:string
    password:string,
    confirmpassword:string,
    role:"applicant"|"employee"
}*/}

const Registration = ()=>{
    {/*const [formData,setFormData] = useState<RegistrationFormData>({
        name:"",
        username:"",
        email:"",
        password:"",
        confirmpassword:"",
        role:"applicant"
    });*/}

    const {
        register,
        handleSubmit,
        setValue,
        formState:{errors},
    } = useForm({
        resolver:zodResolver(registerSchemawithConfirmPassword)
    })

    {/*const handleChange = (e :React.ChangeEvent<HTMLInputElement>)=>{
        const {name,value} = e.target
        setFormData(prev=>({
            ...prev,
            [name]:value
        }));
    };*/}
    const router = useRouter();
    const [showConfirmPassword,setShowConfirmPassword] = useState(false)

    const onSubmit = async (data:RegisterUserDataWithConfirmData)=>{

        const result = await registrationAction(data);

        if(result.status === "SUCCESS")
        {
            toast.success(result.message)
            if(data.role === 'employee')
            {
                router.push('/employee')
            }
            else if(data.role === 'applicant')
            {
                router.push('applicant')
            }
        }
        else toast.error(result.message) 
    }

    return (
        <div className="min-h-screen bg-background flex items-center justify-center">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <div className="mx-auto w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                        <UserCheck className="w-8 h-8 text-primary-foreground"/>
                    </div>
                    <CardTitle className="text-2xl">
                        Join Our Job Portal
                    </CardTitle>
                    <CardDescription>
                        Create Your Account and get Started
                    </CardDescription>
                </CardHeader>


                <CardContent>
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <div>
                            <Label htmlFor="name">Full name
                            </Label>
                            <Input
                            id="name"
                            required
                            {...register("name")}
                            placeholder="Enter Your Name"
                            className={`${
                                errors.name?"border-destructive":""
                            }`}>
                            </Input>
                        </div>
                        {errors.name&&(
                            <p className="text-sm text-destructive">
                                {errors.name.message}
                            </p>
                        )}
                        <div>
                            <Label htmlFor="username">Username
                            </Label>
                            <Input
                            id="username"
                            required
                            {...register("username")}
                            placeholder="Enter Your Username"
                            className={`${
                                errors.username?"border-destructive":""
                            }`}
                            ></Input>
                        </div>
                        {errors.username&&(
                            <p className="text-sm text-destructive">
                                {errors.username.message}
                            </p>
                        )}
                        <div
                        >
                            <Label htmlFor="email">Email
                            </Label>
                            <Input
                            id="email"
                            required
                            {...register("email")}
                            placeholder="Enter Your Email"
                            className={`${
                                errors.email?"border-destructive":""
                            }`}
                            ></Input>
                        </div>
                        {errors.email&&(
                            <p className="text-sm text-destructive">
                                {errors.email.message}
                            </p>
                        )}
                        <div>
                            <Label htmlFor="password">Password
                            </Label>
                            <Input
                            id="password"
                            required
                            {...register("password")}
                            placeholder="password"
                            className={`${
                                errors.password?"border-destructive":""
                            }`}
                            ></Input>
                        </div>
                        {errors.password&&(
                            <p className="text-sm text-destructive">
                                {errors.password.message}
                            </p>
                        )}

                        <div className="">
                            <Label htmlFor="confirmpassword">confirm password
                            </Label>
                            <div className="flex items-center gap-2">
                                <Input
                            id="confirmpassword"
                            type={showConfirmPassword?"text":"password"}
                            placeholder="Confirm password"
                            required
                            {...register("confirmPassword")}
                            className={`${
                                errors.confirmPassword?"border-destructive":""
                            }`}
                            ></Input>
                            <Button 
                            type="button"
                            onClick={()=>setShowConfirmPassword(prev => !prev)}
                            className="text-gray-500">
                                {showConfirmPassword?"🫣":"👁"}
                            </Button>
                            </div>
                        </div>
                        {errors.confirmPassword&&(
                            <p className="text-sm text-destructive">
                                {errors.confirmPassword.message}
                            </p>
                        )}

                        <div>
                            <Label htmlFor="role">
                                Select Role
                            </Label>
                            <Select required
                            onValueChange={(value)=>setValue("role",value as "applicant"|"employee")}
                            >
                                <SelectTrigger className="w-full max-w-wd">
                                    <SelectValue placeholder="Select a Fruit"/>
                                    <SelectContent>
                                        <SelectGroup>
                                            <SelectLabel>
                                                Role
                                            </SelectLabel>
                                            <SelectItem value="applicant">Applicant</SelectItem>
                                            <SelectItem value="employee">Employee</SelectItem>
                                        </SelectGroup>
                                    </SelectContent>
                                </SelectTrigger>
                            </Select>
                        </div>
                        {errors.role&&(
                            <p className="text-sm text-destructive">
                                {errors.role.message}
                            </p>
                        )}

                        <Button type={"submit"} className="w-full">
                            Register
                        </Button>
                    </form>
                </CardContent>
                <CardFooter className="felx flex-col items-center gap-2">
                    <p>
                        Already have an account?{" "}
                        <Link
                        href={"/login"}
                        className="text-primary hover:underline">
                            Login Here
                        </Link>
                    </p>
                </CardFooter>
            </Card>
        </div>
    )
}

export default Registration;