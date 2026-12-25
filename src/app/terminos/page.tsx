import Link from "next/link"
import { LegalPage, LegalSection } from "@/components/legal-page"
import { LEGAL } from "@/lib/legal"

export const metadata = {
  title: "Términos de uso",
}

export default function TermsPage() {
  return (
    <LegalPage title="Términos de uso">
      <LegalSection title="Quién opera">
        <p>
          {LEGAL.responsable}. Al usar el sitio aceptas estos términos, el{" "}
          <Link href="/reglamento" className="text-primary hover:underline">
            Reglamento de Puntaje
          </Link>{" "}
          versión {LEGAL.reglamentoVersion} y el{" "}
          <Link href="/privacidad" className="text-primary hover:underline">
            Aviso de privacidad
          </Link>
          .
        </p>
      </LegalSection>
      <LegalSection title="Requisitos y conducta">
        <p>Ser mayor de 18, usar una sola cuenta propia y entregar datos verdaderos.</p>
        <p>
          Solo se aceptan logros autorizados y verificables. Están prohibidos los accesos no autorizados, la evidencia
          falsa o ajena, publicar datos de terceros sin permiso y suplantar a otra persona.
        </p>
      </LegalSection>
      <LegalSection title="Puesto, puntaje y apelaciones">
        <p>
          Los asigna el panel según el Reglamento. Postular no garantiza ingreso ni un número. El ranking no es una
          certificación, una oferta de empleo ni una recomendación profesional. Las apelaciones y sanciones siguen el
          Reglamento, con derecho a descargo.
        </p>
      </LegalSection>
      <LegalSection title="Tu contenido y salida">
        <p>
          Tu contenido sigue siendo tuyo. Nos das permiso gratuito y limitado para mostrarlo en el ranking mientras
          participes; termina cuando lo retiras. Puedes retirarte y borrar tus datos cuando quieras, sin sanción.
        </p>
      </LegalSection>
      <LegalSection title="Suspensión y disponibilidad">
        <p>
          Podemos retirar contenido ilícito o falso, avisándote el motivo. El sitio se ofrece sin garantía de
          funcionamiento continuo.
        </p>
      </LegalSection>
      <LegalSection title="Ley y cambios">
        <p>
          Se aplica la ley boliviana y los tribunales de {LEGAL.ciudad}, sin quitar derechos que la ley de tu país no
          permita renunciar. Los cambios se anuncian con 7 días de anticipación y no se aplican hacia atrás.
        </p>
      </LegalSection>
    </LegalPage>
  )
}
