"use client";

import Link from "next/link";
import { useActionState } from "react";
import { onSignupAction } from "../lib/actions";
import { SignupFormDataErrors } from "../lib/definitions";
import { ExclamationCircleIcon } from "@heroicons/react/24/outline";

const initialState: SignupFormDataErrors = {
  formErrors: [""],
  fieldErrors: {
    name: [""],
    email: [""],
    password: [""],
  },
};

//add clientside validation with zod

export default function SignupForm() {
  const [state, formAction, pending] = useActionState(
    onSignupAction,
    initialState,
  );

  return (
    <form
      action={formAction}
      className="bg-element mx-auto flex w-7/8 flex-col items-center justify-between rounded-2xl p-4 sm:w-87.5 md:w-100 lg:w-112.5"
    >
      <h2 className="mb-2">Sign up</h2>
      <div className="m-2 flex w-3/4 flex-col">
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          placeholder="Name"
          className="h-8 rounded-full bg-mauve-50 px-2 text-mauve-950"
        ></input>
      </div>
      {state?.fieldErrors.name && <p>{state.fieldErrors.name}</p>}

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

      {/* Make colours dynamic, add light/dark variations */}
      {state?.fieldErrors.password && (
        <div className="flex w-3/4 flex-col rounded-xl bg-mauve-950 p-2 text-red-400">
          {state.fieldErrors.password.map((errors, index) => (
            <p className="flex flex-row flex-wrap" key={index}>
              <ExclamationCircleIcon className="size-6" />
              {errors}
            </p>
          ))}
        </div>
      )}

      <button
        disabled={pending}
        type="submit"
        className="bg-primary-400 hover:bg-primary-600 m-2 cursor-pointer rounded-full px-4 py-2"
      >
        Sign up
      </button>
      <Link href={"/login"} className="hover:text-primary-400 m-0">
        Already have an account?
      </Link>
    </form>
  );
}
