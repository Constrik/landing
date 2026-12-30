import type { Metadata } from "next";
import { CtaButton } from "@/components/CtaButton";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { ProductFeatures } from "@/components/ProductFeatures";
import { ProductScreenshot } from "@/components/ProductScreenshot";
import { PROD_TWEAKS } from "@/lib/tweaks";

const DESCRIPTION =
  "Abre, edita y exporta ficheros BC3 desde el navegador, gratis y sin instalar nada. Cambia precios y mediciones, añade partidas y descárgalo en BC3 o Excel.";

export const metadata: Metadata = {
  title: "Editor de BC3 gratis",
  description: DESCRIPTION,
  alternates: { canonical: "/editor-bc3" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: "/editor-bc3",
    siteName: "Constrik",
    title: "Editor de BC3 gratis · Constrik",
    description: DESCRIPTION,
    images: [{ url: "/assets/og-constrik.png", width: 1200, height: 630 }],
  },
};

const FEATURES = [
  {
    title: "Abre cualquier BC3",
    description:
      "Capítulos, partidas, mediciones, descompuestos y textos largos, en el navegador y sin instalar nada.",
  },
  {
    title: "Cambia precios y mediciones",
    description:
      "Los totales se recalculan al momento, y si te equivocas puedes deshacer.",
  },
  {
    title: "Añade lo que falta",
    description:
      "Crea capítulos, partidas y descompuestos propios, o elimina los que no apliquen.",
  },
  {
    title: "Deja notas",
    description:
      "Internas para tu equipo o para el cliente, en la partida a la que se refieren.",
  },
  {
    title: "Exporta a BC3 o Excel",
    description:
      "El presupuesto original o el modificado, para seguir en Presto o en tu programa de siempre.",
  },
  {
    title: "Compártelo con tu empresa",
    description:
      "Quien se registra con el mismo dominio de email ve y edita los mismos BC3.",
  },
];

export default function EditorBc3Page() {
  const t = PROD_TWEAKS;
  return (
    <div className="min-h-screen bg-white">
      <Nav t={t} />
      <main>
        <section className="hero-grid">
          <div className="max-w-6xl mx-auto px-6 lg:px-8 pt-14 pb-20 text-center">
            <p className="text-[12px] font-mono uppercase tracking-wider text-slate-500 mb-3">
              Gratis para empresas
            </p>
            <h1 className="font-logo font-bold text-[#1A1A2E] text-[clamp(32px,5vw,56px)] tracking-tight leading-[1.08]">
              Abre y edita tus BC3 en el navegador.
            </h1>
            <p className="mt-6 text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Un editor de presupuestos BC3 gratis. Revisa partidas, cambia
              precios y mediciones, y descárgalo en BC3 o Excel.
            </p>
            <div className="mt-9 flex items-center justify-center gap-3 flex-wrap">
              <CtaButton variant="primary" size="lg" href={t.registerUrl}>
                Crear cuenta gratis
              </CtaButton>
              <CtaButton variant="outline" size="lg" href={t.loginUrl}>
                Ya tengo cuenta
              </CtaButton>
            </div>
            <p className="mt-4 text-xs text-slate-500">
              Solo necesitas tu email de empresa.
            </p>
            <div className="mt-14">
              <ProductScreenshot
                priority
                shot={{
                  src: "/img/producto/editor-bc3",
                  alt: "Editor de BC3 con las partidas del presupuesto y el detalle de mediciones",
                  width: 1500,
                  height: 784,
                }}
              />
            </div>
          </div>
        </section>

        <ProductFeatures features={FEATURES} title="Lo que puedes hacer" />

        <section className="max-w-3xl mx-auto px-6 lg:px-8 py-20 text-center">
          <h2 className="font-logo font-bold text-[#1A1A2E] text-3xl lg:text-4xl tracking-tight leading-tight">
            ¿Y si el presupuesto se estudiara casi solo?
          </h2>
          <p className="mt-5 text-[16px] text-slate-600 leading-relaxed">
            Constrik audita el BC3, lo cruza con los planos y el modelo, reparte
            las partidas por oficios, pide ofertas y estima costes con el
            histórico de tu constructora. Te lo enseñamos con un proyecto tuyo.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3 flex-wrap">
            <CtaButton variant="primary" size="lg" href={t.bookingUrl} target="_blank">
              Pedir una demo
            </CtaButton>
            <CtaButton variant="outline" size="lg" href="/#productos">
              Ver los productos
            </CtaButton>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
