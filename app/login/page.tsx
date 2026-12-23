import { Metadata } from "next";
import LoginForm from "../ui/login-form";

export const metadata: Metadata = {
  title: "Login",
};

export default function Page() {
  return (
    <div className="flex h-3/4 flex-col justify-center">
      <LoginForm />
    </div>
  );
}
