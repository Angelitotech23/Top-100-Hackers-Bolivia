import type { ReactNode } from "react"

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <article className="mx-auto w-full max-w-3xl px-4 py-12">
      <h1 className="font-heading text-4xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-4 rounded-lg border border-gold/40 bg-gold/10 px-3 py-2 text-sm">
        Borrador pendiente de revisión legal.
      </p>
      <div className="mt-8 space-y-6 text-base leading-7 text-muted-foreground">{children}</div>
    </article>
  )
}

export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="font-heading text-2xl text-foreground">{title}</h2>
      {children}
    </section>
  )
}
