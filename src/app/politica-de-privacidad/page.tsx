import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/layout/legal-page";
import { site } from "@/config/site";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Cómo trata Legal Libra los datos personales recibidos a través de este sitio web.",
};

// Texto base: debe ser revisado y aprobado por el estudio antes de publicar.
export default function PrivacyPage() {
  return (
    <LegalPage title="Política de privacidad">
      <p>
        Esta política explica cómo {site.fullName} trata los datos personales que recibe a través de este
        sitio, conforme a la Ley N.º 25.326 de Protección de los Datos Personales.
      </p>
      <h2>Qué datos se solicitan</h2>
      <p>
        El formulario solicita nombre y apellido, teléfono, correo electrónico, área de interés y una
        descripción de la consulta. Completarlo es voluntario, pero esos datos son necesarios para poder
        responderte. Te pedimos no incluir información sensible en el primer mensaje.
      </p>
      <h2>Para qué se utilizan</h2>
      <p>
        Los datos se utilizan para responder la consulta y coordinar un eventual contacto profesional. No se
        destinan a publicidad.
      </p>
      <h2>Quiénes intervienen en el tratamiento</h2>
      <p>
        El mensaje se transmite por los servicios de alojamiento y correo que utiliza el sitio para
        funcionar. Si elegís comunicarte por WhatsApp o abrir el mapa, se aplican también las políticas de
        privacidad de esos servicios.
      </p>
      <h2>Cookies y medición</h2>
      <p>
        El sitio guarda en tu navegador una preferencia técnica para no repetir la animación de entrada. Las
        cookies de medición, si estuvieran habilitadas, solo se activan con tu aceptación.
      </p>
      <h2>Tus derechos</h2>
      <p>
        Podés solicitar el acceso, la rectificación, la actualización o la supresión de tus datos{" "}
        {site.email ? (
          <>
            escribiendo a <a href={`mailto:${site.email}`}>{site.email}</a>.
          </>
        ) : (
          <>
            mediante el <Link href="/#contacto">formulario de contacto</Link>.
          </>
        )}
      </p>
      <p>
        El titular de los datos personales tiene la facultad de ejercer el derecho de acceso a los mismos en
        forma gratuita a intervalos no inferiores a seis meses, salvo que se acredite un interés legítimo al
        efecto, conforme lo establecido en el artículo 14, inciso 3 de la Ley N.º 25.326.
      </p>
      <p>
        La Agencia de Acceso a la Información Pública, en su carácter de órgano de control de la Ley N.º
        25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten
        afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos
        personales.
      </p>
    </LegalPage>
  );
}
