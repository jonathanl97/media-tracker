"use server";

import {
  SignupFormSchema,
  SignupFormDataErrors,
  LoginFormSchema,
  LoginFormDataErrors,
} from "./definitions";
import * as z from "zod";
import { auth } from "../lib/auth";
import { isAPIError } from "better-auth/api";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

//fix typing and returns for signup and login actions
export async function onSignupAction(
  state: SignupFormDataErrors,
  formData: FormData,
) {
  const validatedFields = SignupFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!validatedFields.success) {
    return z.flattenError(validatedFields.error);
  }

  const { name, email, password } = validatedFields.data;

  try {
    const response = await auth.api.signUpEmail({
      body: {
        name,
        email,
        password,
      },
      asResponse: true,
    });

    console.log(response);
    //return response;
  } catch (error) {
    if (isAPIError(error)) {
      console.log(error.message, error.status);
    }
  }

  return {
    formErrors: [""],
    fieldErrors: {
      name: [""],
      email: [""],
      password: [""],
    },
  };
}

export async function onLoginAction(
  state: LoginFormDataErrors,
  formData: FormData,
) {
  const validatedFields = LoginFormSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!validatedFields.success) {
    return z.flattenError(validatedFields.error);
  }

  const { email, password } = validatedFields.data;
  const callbackURL = "/";

  try {
    const response = await auth.api.signInEmail({
      body: {
        email,
        password,
        callbackURL,
      },
      asResponse: true,
    });

    console.log(response);
    //return response;
  } catch (error) {
    if (isAPIError(error)) {
      console.log(error.message, error.status);
    }
  }

  return {
    formErrors: [""],
    fieldErrors: {
      email: [""],
      password: [""],
    },
  };
}

export async function onSignOutAction() {
  try {
    await auth.api.signOut({
      headers: await headers(),
    });
    redirect("/login");
  } catch (error) {
    if (isAPIError(error)) {
      console.log(error.message, error.status);
    }
  }
}
