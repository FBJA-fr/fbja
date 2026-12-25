"use client";

import { useActionState } from "react";
import Field from "@/components/Field";
import { login } from "../actions";
import { primaryButton } from "../styles";

export default function LoginPage() {
  const [error, action, pending] = useActionState(login, "");
  return (
    <form action={action} className="mx-auto mt-16 max-w-sm space-y-5">
      <h1 className="text-3xl text-navy">FBJA Admin</h1>
      <Field label="Password" name="password" type="password" required />
      <p role="alert" className="text-red">{error}</p>
      <button disabled={pending} className={primaryButton}>Sign in</button>
    </form>
  );
}
