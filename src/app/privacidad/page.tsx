import { LegalPage, LegalSection } from "@/components/legal-page"
import { CONSENT_VERSION } from "@/lib/domain"
import { LEGAL } from "@/lib/legal"

export const metadata = {
  title: "Aviso de privacidad",
}

export default function PrivacyPage() {
  return (
    <LegalPage title="Aviso de privacidad">
      <p>
        Versión {CONSENT_VERSION}, vigente desde {LEGAL.vigencia}.
      </p>
      <LegalSection title="Responsable">
        <p>
          {LEGAL.responsable}, domicilio {LEGAL.domicilio}. Contacto de privacidad: {LEGAL.correo}.
        </p>
      </LegalSection>
      <LegalSection title="Datos que tratamos">
        <p>
          Cuenta: nombre, correo y lo que entregue el proveedor con el que entres. Perfil: foto (opcional), título,
          bio, LinkedIn y redes. Postulación: alias, departamento, ciudad, roles, años de trayectoria, handles, logro,
          motivación y enlace de evidencia. Revisión: estado, puesto y notas. Técnicos: registros del servidor, cookies
          necesarias para la sesión y métricas de velocidad del sitio.
        </p>
      </LegalSection>
      <LegalSection title="Para qué y con qué base">
        <p>
          Para crear tu cuenta, evaluar y verificar tu postulación, publicar el ranking si lo autorizas, responderte y
          prevenir fraude. No vendemos datos ni los usamos para publicidad. La base es tu consentimiento, que puedes
          retirar cuando quieras; retirarlo no afecta lo tratado antes.
        </p>
      </LegalSection>
      <LegalSection title="Qué es público y qué es privado">
        <p>
          Solo si te aprueban se publican: alias, puesto, título, bio, ciudad y departamento, roles, años, logro,
          handles, LinkedIn, redes y enlace de evidencia. Tu nombre real y tu foto, solo si lo marcas. Lo público puede
          ser copiado o indexado por terceros.
        </p>
        <p>Tu correo, tu motivación y las notas de revisión son privados. Los ven el panel y el equipo organizador.</p>
      </LegalSection>
      <LegalSection title="Proveedores y envío al extranjero">
        <p>
          Clerk (cuentas y datos de postulación) y Vercel (alojamiento y métricas), con servidores fuera de Bolivia,
          principalmente en Estados Unidos. Si entras con Google, GitHub o Microsoft, ese proveedor nos entrega tus
          datos básicos.
        </p>
      </LegalSection>
      <LegalSection title="Cuánto tiempo">
        <p>Plazos propuestos, por confirmar:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Postulación observada o nunca aprobada: 12 meses desde la última actividad.</li>
          <li>Datos privados de quien sale del ranking: 6 meses, por apelaciones y fraude.</li>
          <li>Ficha retirada: deja de verse de inmediato; borrado completo en 10 días hábiles.</li>
          <li>Registro de consentimientos y decisiones: 2 años.</li>
          <li>Copias de respaldo: hasta 30 días.</li>
          <li>Sanciones: la temporada vigente y la siguiente.</li>
        </ul>
      </LegalSection>
      <LegalSection title="Tus derechos">
        <p>
          Puedes acceder, corregir, borrar, oponerte, limitar, pedir copia de tus datos y retirar el consentimiento.
          Desde Mi postulación puedes retirar tu ficha o borrar tu cuenta, o escribe a {LEGAL.correo}. Respondemos en
          10 días hábiles, sin costo, tras comprobar que la cuenta es tuya. También puedes acudir a la Acción de
          Protección de Privacidad en Bolivia o a la autoridad de datos de tu país.
        </p>
      </LegalSection>
      <LegalSection title="Edad, seguridad y cambios">
        <p>
          El sitio es solo para mayores de 18 años. Si detectamos una cuenta de un menor, la retiramos y borramos sus
          datos.
        </p>
        <p>
          Aplicamos acceso restringido y cifrado en tránsito. Si ocurre un acceso no autorizado que te afecte, te
          avisamos en un máximo de 48 horas desde que lo detectemos.
        </p>
        <p>
          Anunciamos los cambios con 7 días de anticipación. Si cambia la finalidad o lo que se publica, pediremos de
          nuevo tu consentimiento.
        </p>
      </LegalSection>
    </LegalPage>
  )
}
