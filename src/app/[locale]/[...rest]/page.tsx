import { notFound } from "next/navigation";

/** Unknown addresses get not-found.tsx, with the menu and in the visitor's language. */
export default function UnknownPage() {
  notFound();
}
