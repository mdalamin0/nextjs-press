"use client"

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import { registerAction } from '../_actions/authActions';
import { useActionState, useEffect } from 'react';
import { toast } from 'sonner';

const RegisterForm = () => {
  const [state, action, pending] = useActionState(registerAction, false);

 useEffect(() => {
  if(!state) return;
    if(!state.success){
        toast.error(state.message || "Register failed!")
      }
      // jodi server side theke redirect hoye jai tahole ar ei toast er dorkar nai
    // if(state.success){
    //     toast.success(state.message || "Loging successfull!") 
    //   }
 }, [state])
  return (
    <form action={action} className="mt-10">
      <div className=" space-y-5">
        <Input type="text" name="name" placeholder="Enter your name" required />
        <Input
          type="email"
          name="email"
          placeholder="Enter your email"
          required
        />
        <Input
          type="password"
          name="password"
          placeholder="Enter your password"
          required
        />
        <Input
          type="text"
          name="photoUrl"
          placeholder="Enter your photo url"
        />
        <Button type="submit" className="w-full">
          {pending ? "Submitting..." : "Sign Up"}
        </Button>
        <p>
          Already have an account?{" "}
          <Link href={"/login"}>
            <Button variant={"link"} className="cursor-pointer p-0">
              Login
            </Button>
          </Link>
        </p>
      </div>
    </form>
  );
};

export default RegisterForm;