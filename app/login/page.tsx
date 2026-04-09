"use client"
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { SelectTrigger, SelectValue, SelectContent, SelectGroup, SelectLabel, SelectItem } from "@/components/ui/select";
import { UserCheck } from "lucide-react";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { toast } from "sonner";
import { loginAction } from "@/actions/loginAction";
import { useForm } from "react-hook-form";
import { loginSchema, LoginUserData } from "@/actions/schema/schema";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";

interface LoginFormData{
    username:string,
    password:string,
}


const Login = ()=>{
    

    const {
        register,
        handleSubmit,
        formState:{errors},
    } = useForm({
        resolver:zodResolver(loginSchema)
    })

    const onSubmit = async (data:LoginUserData)=>{
        const result = await loginAction(data)
        console.log("Form Data:",data);

        if(result.status === "Success")
        {
            toast.success(result.message)
        }
        else{
            toast.error(result.message)
        }
    }

    const [showConfirmPassword,setShowConfirmPassword] = useState(false)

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
                    <form onSubmit={handleSubmit(onSubmit)} >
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

                        <div >
                            <Label htmlFor="confirmpassword">Password
                            </Label>
                            <div className="flex items-center gap-2">
                                <Input
                            id="password"
                            type={showConfirmPassword?"text":"password"}
                            required
                            {...register("password")}
                            placeholder="password"
                            className={`${
                                errors.password?"border-destructive":""
                            }`}
                            ></Input>
                            <Button 
                            type="button"
                            onClick={()=>setShowConfirmPassword(prev => !prev)}
                            className="text-gray-500">
                                {showConfirmPassword?"🫣":"👁"}
                            </Button>
                            </div>
                            {errors.password&&(
                                <p className="text-sm text-destructive">
                                    {errors.password.message}
                                </p>
                            )}
                            
                        </div>
                        <Button type="submit" className="w-full">
                            Login
                        </Button>
                    </form>
                </CardContent>
                <CardFooter className="felx flex-col items-center gap-2">
                    <p>
                        Dont have an account?{" "}
                        <Link
                        href={"/register"}
                        className="text-primary hover:underline">
                            Register here
                        </Link>
                    </p>
                </CardFooter>
            </Card>
        </div>
    )

}


export default Login;