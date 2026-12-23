"use client";

import Link from "next/link";
import { useActionState } from "react";
import { onLoginAction } from "../lib/actions";
import { LoginFormDataErrors } from "../lib/definitions";

const initialState: LoginFormDataErrors = {
  formErrors: [""],
  fieldErrors: {
    email: [""],
    password: [""],
  },
};

//add clientside validation with zod

export default function LoginForm() {
  const [state, formAction, pending] = useActionState(
    onLoginAction,
    initialState,
  );

  return (
    <form
      action={formAction}
      className="bg-element mx-auto flex w-7/8 flex-col items-center justify-between rounded-2xl p-4 sm:w-87.5 md:w-100 lg:w-112.5"
    >
      <h2 className="mb-2">Login</h2>
      <div className="m-2 flex w-3/4 flex-col">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="Email"
          className="h-8 rounded-full bg-mauve-50 px-2 text-mauve-950"
        ></input>
      </div>
      {state?.fieldErrors.email && <p>{state.fieldErrors.email}</p>}

      <div className="m-2 flex w-3/4 flex-col">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          placeholder="Password"
          className="h-8 rounded-full bg-mauve-50 px-2 text-mauve-950"
        ></input>
      </div>
      {state?.fieldErrors.password && <p>{state.fieldErrors.password}</p>}

      <button
        disabled={pending}
        type="submit"
        className="bg-primary-400 hover:bg-primary-600 m-2 cursor-pointer rounded-full px-4 py-2"
      >
        Login
      </button>
      <Link href={"/signup"} className="hover:text-primary-400 m-2">
        Don't have an account?
      </Link>
    </form>
  );
}
