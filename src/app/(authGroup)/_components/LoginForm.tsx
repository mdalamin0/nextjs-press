"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { loginAction } from "../_actions/authActions";
import { useActionState, useEffect } from "react";
import { toast } from "sonner";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
// import { useRouter } from "next/navigation";

const LoginForm = () => {
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirectTo") ?? "";

  const [state, action, pending] = useActionState(
    loginAction.bind(null, redirectTo),
    false,
  );
  // const router = useRouter() // for client side redirect

  useEffect(() => {
    if (!state) return;
    // if(state.success){
    //   // toast.success(state.message || "Logged in successfull!");
    //   // router.push("/dashboard")
    // }
    if (!state.success) {
      toast.error(state.message || "Loging failed!");
    }
  }, [state]);

  return (
    <form action={action} className="mt-10">
      <div className=" space-y-4">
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
        <Button type="submit" className="w-full">
          {pending ? "Submitting..." : "Login"}
        </Button>
        <p>
          Dont have an account?{" "}
          <Link href={"/register"}>
            <Button variant={"link"} className="cursor-pointer p-0">
              Sign up
            </Button>
          </Link>{" "}
        </p>
      </div>
    </form>
  );
};

export default LoginForm;
