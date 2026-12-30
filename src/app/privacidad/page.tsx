import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PROD_TWEAKS } from "@/lib/tweaks";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description:
    "Política de privacidad de constrik.com: responsable, datos que tratamos, finalidades, base legal, conservación, destinatarios y derechos.",
  alternates: { canonical: "/privacidad" },
};

export default function PrivacidadPage() {
  const t = PROD_TWEAKS;
  return (
    <div className="min-h-screen bg-white">
      <Nav t={t} />
      <main className="max-w-3xl mx-auto px-6 lg:px-8 py-16">
        <h1 className="text-3xl font-semibold text-navy">
          Política de privacidad
        </h1>
        <p className="mt-3 text-sm text-slate-500">
          Última actualización: diciembre de 2026
        </p>

        <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-slate-700">
          <section>
            <h2 className="text-lg font-semibold text-navy">
              1. Responsable del tratamiento
            </h2>
            <ul className="mt-2 space-y-1">
              <li>
                <strong>Responsable:</strong> Constrik Intelligence, S.L. —
                NIF B88773114
              </li>
              <li>
                <strong>Domicilio:</strong> c/ Església 111, 4-3, 08860
                Castelldefels (Barcelona), España
              </li>
              <li>
                <strong>Contacto:</strong>{" "}
                <a
                  href="mailto:info@constrik.com"
                  className="text-navy underline hover:no-underline"
                >
                  info@constrik.com
                </a>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-navy">
              2. Datos que tratamos y finalidad
            </h2>
            <ul className="mt-3 space-y-3">
              <li>
                <strong>Datos de contacto.</strong> Si nos escribes o solicitas
                una demo, tratamos los datos que nos facilites (nombre, empresa,
                correo electrónico) para atender tu solicitud y, en su caso,
                gestionar la relación comercial.
              </li>
              <li>
                <strong>Editor de BC3 gratis.</strong> Si te registras en el{" "}
                <a href="/editor-bc3" className="text-navy underline hover:no-underline">
                  editor de BC3
                </a>
                , tratamos tu nombre, tu correo electrónico de empresa, el
                nombre de tu empresa, tu teléfono si nos lo das, datos técnicos de la solicitud (dirección
                IP y navegador) y el uso que haces del editor, para darte
                acceso, dar soporte, evitar abusos, saber cómo se usa y
                contactarte por email o por teléfono. Podremos enviarte información sobre productos y
                servicios de Constrik similares (art. 21.2 de la LSSI); puedes
                oponerte en cualquier momento escribiendo a info@constrik.com.
                Registramos el alta y tu interés en otras funciones en nuestra
                herramienta de gestión comercial (HubSpot) y usamos Cloudflare
                Turnstile para verificar que no eres un robot. Las personas
                registradas con el mismo dominio de correo ven los mismos BC3.
                De los datos personales que contengan esos ficheros es
                responsable tu empresa y Constrik los trata como encargado,
                según las{" "}
                <a
                  href="https://app.constrik.com/legal/condiciones-editor-bc3"
                  className="text-navy underline hover:no-underline"
                >
                  condiciones de uso del editor
                </a>
                .
              </li>
              <li>
                <strong>Prueba gratuita por correo (ya no disponible).</strong>{" "}
                Si la usaste, tu presupuesto se empleó únicamente para generar tu
                resultado: no se incorporó a ninguna base de precios ni se
                compartió.
              </li>
              <li>
                <strong>Datos de navegación (analítica).</strong> Con tu
                consentimiento, usamos Google Analytics para medir de forma
                agregada el uso del sitio y mejorarlo. Ver la{" "}
                <a
                  href="/cookies"
                  className="text-navy underline hover:no-underline"
                >
                  Política de cookies
                </a>
                .
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-navy">3. Base legal</h2>
            <p className="mt-2">
              La atención de tu solicitud se basa en tu consentimiento y/o en la
              aplicación de medidas precontractuales. El envío de comunicaciones
              comerciales y la analítica web se basan en tu consentimiento,
              salvo las que enviamos a usuarios del editor gratis y de la
              antigua prueba sobre productos similares, que se basan en el art. 21.2 de la LSSI. El
              mantenimiento de la seguridad del sitio se basa en nuestro interés
              legítimo.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-navy">4. Conservación</h2>
            <p className="mt-2">
              Conservamos tus datos mientras dure la relación o el interés
              mutuo y, posteriormente, durante los plazos legalmente exigibles.
              Los datos de analítica se conservan según los plazos del proveedor.
              En el editor gratis, los BC3 se conservan hasta que los quites o se
              dé de baja la cuenta, y se suprimen en un máximo de 90 días tras
              la baja. En la antigua prueba por correo, el fichero BC3 y los resultados se borran a
              los 30 días; el correo y la constancia de tu solicitud se conservan
              mientras haya interés comercial mutuo o hasta que te opongas.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-navy">
              5. Destinatarios y encargados
            </h2>
            <p className="mt-2">
              No cedemos tus datos a terceros salvo obligación legal. Para
              prestar el servicio nos apoyamos en proveedores tecnológicos
              (alojamiento, envío de correo, verificación anti-robots,
              gestión de clientes (CRM, HubSpot) y analítica), que actúan como
              encargados
              del tratamiento bajo contrato. Algunos pueden implicar
              transferencias internacionales de datos, en cuyo caso se realizan
              con las garantías adecuadas previstas en el RGPD (p. ej. cláusulas
              contractuales tipo).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-navy">6. Tus derechos</h2>
            <p className="mt-2">
              Puedes ejercer tus derechos de acceso, rectificación, supresión,
              oposición, limitación del tratamiento y portabilidad escribiendo a{" "}
              <a
                href="mailto:info@constrik.com"
                className="text-navy underline hover:no-underline"
              >
                info@constrik.com
              </a>
              . Si consideras que el tratamiento no se ajusta a la normativa,
              tienes derecho a presentar una reclamación ante la Agencia
              Española de Protección de Datos (
              <a
                href="https://www.aepd.es"
                target="_blank"
                rel="noopener"
                className="text-navy underline hover:no-underline"
              >
                www.aepd.es
              </a>
              ).
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-navy">7. Cambios</h2>
            <p className="mt-2">
              Podemos actualizar esta política para adaptarla a cambios
              normativos o de nuestros servicios. Publicaremos cualquier cambio
              en esta misma página.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
}
