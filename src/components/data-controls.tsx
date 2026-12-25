"use client"

import Link from "next/link"
import { useActionState } from "react"
import { deleteAccount, withdrawApplication, type FormState } from "@/app/actions"
import { buttonVariants } from "@/components/ui/button"

const initialState: FormState = { error: "", done: false }

function ConfirmForm({
  action,
  confirmText,
  buttonText,
}: {
  action: (prev: FormState, formData: FormData) => Promise<FormState>
  confirmText: string
  buttonText: string
}) {
  const [state, formAction, pending] = useActionState(action, initialState)

  return (
    <form action={formAction} className="grid gap-3">
      {state.error ? (
        <p role="alert" className="rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
          {state.error}
        </p>
      ) : null}
      {state.done ? (
        <p role="status" className="text-sm">
          Listo. Tu ficha y tu perfil se borraron.
        </p>
      ) : null}
      <label className="flex items-start gap-3 text-sm leading-5">
        <input name="confirm" type="checkbox" required className="mt-0.5 size-4 accent-primary" />
        <span>{confirmText}</span>
      </label>
      <button type="submit" disabled={pending} className={buttonVariants({ variant: "destructive", className: "h-10" })}>
        {pending ? "Borrando…" : buttonText}
      </button>
    </form>
  )
}

export function DataControls() {
  return (
    <section className="mt-4 space-y-6 rounded-xl bg-card p-6 ring-1 ring-foreground/10">
      <div>
        <h2 className="font-heading text-2xl">Tus datos</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Retirar no tiene sanción. Lee el{" "}
          <Link href="/privacidad" className="text-primary hover:underline">
            Aviso de privacidad
          </Link>
          .
        </p>
      </div>
      <ConfirmForm
        action={withdrawApplication}
        confirmText="Quiero retirar mi ficha: se borran mi postulación y mi perfil, y dejo de figurar en el ranking."
        buttonText="Retirar mi ficha"
      />
      <ConfirmForm
        action={deleteAccount}
        confirmText="Quiero borrar mi cuenta y todos mis datos. No se puede deshacer."
        buttonText="Borrar mi cuenta"
      />
    </section>
  )
}
