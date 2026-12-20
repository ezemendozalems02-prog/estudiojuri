import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/layout/legal-page";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Aviso legal",
  description: "Condiciones de uso y alcance de la información publicada en el sitio de Legal Libra.",
};

// Texto base: debe ser revisado y aprobado por el estudio antes de publicar.
export default function LegalNoticePage() {
  return (
    <LegalPage title="Aviso legal">
      <p>Este sitio web pertenece a {site.fullName}.</p>
      <h2>Alcance de la información</h2>
      <p>
        El contenido de este sitio tiene fines informativos y no constituye asesoramiento jurídico
        personalizado ni genera por sí mismo una relación profesional abogado-cliente.
      </p>
      <p>
        La normativa puede modificarse y cada situación tiene particularidades propias. Antes de tomar una
        decisión, consultá con un profesional.
      </p>
      <h2>Consultas enviadas desde el sitio</h2>
      <p>
        El envío de un formulario o mensaje no implica la aceptación del caso por parte del estudio ni
        suspende plazos legales en curso. La relación profesional se establece únicamente por acuerdo expreso.
      </p>
      <h2>Resultados</h2>
      <p>Ninguna información de este sitio debe interpretarse como promesa o garantía de un resultado.</p>
      <h2>Propiedad intelectual</h2>
      <p>
        Los textos, la identidad visual y el diseño del sitio no pueden reproducirse sin autorización. Las
        fotografías pertenecen a sus autores y se utilizan según sus respectivas licencias.
      </p>
      <h2>Datos personales</h2>
      <p>
        El tratamiento de los datos se describe en la{" "}
        <Link href="/politica-de-privacidad">política de privacidad</Link>.
      </p>
    </LegalPage>
  );
}
