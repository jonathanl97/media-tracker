import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Settings",
};

export default function Page() {
  return (
    <div>
      <h1>Settings</h1>
      <div>
        <h2>Account settings</h2>
        <p>Change email</p>
        <p>Change password</p>
        <p>2fa</p>
        <p>Delete account</p>
      </div>
      <div>
        <h2>Preferences</h2>
        <p>Light/Dark mode</p>
        <p>Country</p>
      </div>
      <div>
        <p>Import/Export data</p>
      </div>
    </div>
  );
}
