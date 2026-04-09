"use client"

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import React from "react"
import { useForm } from "react-hook-form";


interface IFormInput{
    username:string,
    email:string
}

const EmployeeSettingForm = ()=>{

    const {register,handleSubmit} = useForm<IFormInput>();

    const handleFormSubmit = (data:IFormInput)=>{
        console.log(data);
    }

    return (
        <div>
            <form onSubmit={handleSubmit(handleFormSubmit)}>
                <div className="grid w-full max-w-sm items-center gap-3">
                    <Label htmlFor="username">
                        Username
                    </Label>
                    <Input id="username" type="text" {...register("username")}/>
                </div>
                <div className="grid w-full max-w-sm items-center gap-3">
                    <Label htmlFor="email">
                        Email
                    </Label>
                    <Input id="email" type="text" {...register("username")}/>
                </div>

                <Button type="submit">
                    Save Changes
                </Button>


            </form>
        </div>
    )
}

export default EmployeeSettingForm;