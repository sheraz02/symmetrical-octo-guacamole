import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

export default function NotFound() {
  return (
    <main className="container-x flex min-h-svh flex-col items-start justify-center">
      <Logo />
      <h1 className="display h-section mt-10">This page does not exist.</h1>
      <p className="mt-4 text-lg text-fog">The address may be mistyped, or the page has moved.</p>
      <Link href="/" className={`${buttonClasses("light")} mt-8`}>
        Go to the home page
      </Link>
    </main>
  );
}
