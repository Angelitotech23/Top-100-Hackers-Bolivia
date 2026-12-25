import Link from "next/link"
import { redirect } from "next/navigation"
import { EndSession } from "@/components/end-session"
import { requireUser } from "@/lib/applications"

export const metadata = {
  title: "Cuenta borrada",
}

export default async function DeletedAccountPage() {
  // Si la cuenta todavía existe, no se cierra ninguna sesión.
  if (await requireUser()) redirect("/")

  return (
    <div className="mx-auto w-full max-w-xl px-4 py-16">
      <EndSession />
      <h1 className="font-heading text-4xl font-semibold tracking-tight">Tu cuenta se borró</h1>
      <p className="mt-4 text-muted-foreground">Tu ficha, tu perfil y tu cuenta ya no están en el sitio.</p>
      <Link href="/" className="mt-6 inline-block text-sm text-primary hover:underline">
        Volver al inicio
      </Link>
    </div>
  )
}
