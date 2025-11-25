"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { SubmitHandler, useForm } from "react-hook-form";
import {
  type RegisterType,
  RegisterSchema,
} from "@/lib/zod-schema/register-schema";
import { useMutation } from "@tanstack/react-query";
import { registerAction } from "@/features/auth/auth.actions";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RegisterForm() {
  const [token, setToken] = useState("");
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isLoading },
  } = useForm<RegisterType>({
    resolver: zodResolver(RegisterSchema),
  });

  // register mutation
  const { mutate, error } = useMutation({
    mutationKey: ["register"],
    mutationFn: (registerDto: RegisterType) => registerAction(registerDto),
    onSuccess(data, variables, onMutateResult, context) {
      alert(JSON.stringify(data, null, 2));
      setToken(data?.token as string);
      localStorage.setItem("access_token", data?.token);
      return router.push("/auth/login");
    },
  });

  const registerSubmit: SubmitHandler<RegisterType> = (data: RegisterType) =>
    mutate(data);

  return (
    <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow">
      <h1 className="mb-4 text-2xl font-bold text-center">Sign Up {token}</h1>

      <form className="space-y-4" onSubmit={handleSubmit(registerSubmit)}>
        <input
          {...register("name")}
          type="text"
          placeholder="Name"
          className="w-full rounded-lg border p-2"
        />
        {errors?.name && (
          <p className="text-red-600">{errors?.name?.message}</p>
        )}

        <input
          {...register("email")}
          type="email"
          placeholder="Email"
          className="w-full rounded-lg border p-2"
        />
        {errors?.email && (
          <p className="text-red-600">{errors?.email?.message}</p>
        )}

        <input
          {...register("password")}
          type="password"
          placeholder="Password"
          className="w-full rounded-lg border p-2"
        />
        {errors?.password && (
          <p className="text-red-600">{errors?.password?.message}</p>
        )}

        <button
          type="submit"
          className="w-full rounded-lg bg-blue-600 p-2 text-white hover:bg-blue-700"
        >
          Sign Up
        </button>
      </form>

      <div className="my-4 text-center text-gray-500">OR</div>

      {/* Social logins */}
      {/* <button
        //   onClick={() => signIn("github", { callbackUrl: "/" })}
        className="mb-2 w-full rounded-lg bg-gray-800 p-2 text-white hover:bg-gray-900"
      >
        Continue with GitHub
      </button> */}
      {/* <button
        //   onClick={() => signIn("google", { callbackUrl: "/" })}
        className="w-full rounded-lg bg-red-500 p-2 text-white hover:bg-red-600"
      >
        Continue with Google
      </button> */}
    </div>
  );
}
