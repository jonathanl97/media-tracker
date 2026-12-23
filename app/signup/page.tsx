import { Metadata } from "next";
import SignupForm from "../ui/signup-form";

export const metadata: Metadata = {
  title: "Sign up",
};

export default function Page() {
  return (
    <div className="flex h-3/4 flex-col justify-center">
      <SignupForm />
    </div>
  );
}
