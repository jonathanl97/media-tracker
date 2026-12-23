import { betterAuth } from "better-auth";
import { nextCookies } from "better-auth/next-js";
import { Pool } from "pg";

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET,
  emailAndPassword: {
    enabled: true,
  },
  session: {
    expiresIn: 7 * 24 * 60 * 60, //7 days
    updateAge: 24 * 60 * 60, //24 hours
  },
  database: new Pool({
    connectionString: process.env.DATABASE_URL,
  }),
  plugins: [nextCookies()], //Keep nextCookies plugin last in the list
});
