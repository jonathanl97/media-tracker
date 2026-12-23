import * as z from "zod";
import {
  createSearchParamsCache,
  parseAsString,
  parseAsInteger,
} from "nuqs/server";

export const SignupFormSchema = z.object({
  name: z.string({ error: "Name must be longer than 2 letters." }).min(2),
  email: z.email({ error: "Please enter a valid email address." }).trim(),
  password: z
    .string()
    .min(8, { error: "Must be longer than 8 characters." })
    .max(50, { error: "Cannot be longer than 50 characters." })
    .regex(/[a-zA-Z]/, { error: "Must contain at least one letter." })
    .regex(/[0-9]/, { error: "Must contain at least one number." })
    .regex(/[^a-zA-Z0-9]/, {
      error: "Must contain at least one special character.",
    })
    .trim(),
});

export type SignupFormDataErrors = z.core.$ZodFlattenedError<
  z.output<typeof SignupFormSchema>
>;

export const LoginFormSchema = z.object({
  email: z.email("Please enter a valid email address").trim(),
  password: z
    .string()
    .min(8)
    .max(50)
    .regex(/[a-zA-Z]/, "Must contain at least one letter.")
    .regex(/[0-9]/, "Must contain at least one number.")
    .regex(/[^a-zA-Z0-9]/, {
      error: "Must contain at least one special character.",
    })
    .trim(),
});

export type LoginFormDataErrors = z.core.$ZodFlattenedError<
  z.output<typeof LoginFormSchema>
>;

export const searchParamsCache = createSearchParamsCache({
  search: parseAsString.withDefault(""),
});

//export type ParsedSearchParams = ReturnType<typeof searchParamsCache.parse>;
