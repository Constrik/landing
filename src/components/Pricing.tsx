import { CtaButton } from "./CtaButton";
import type { Tweaks } from "@/lib/tweaks";
import { TRIAL_PATH } from "@/lib/trial";

const FEATURES = [
  "Auditoría BC3/IFC/Planos",
  "Cálculo de armado desde DWG",
  "Asistente para preguntar a tus estudios",
  "Generación de descompuestos y asignación de oficios",
  "Estimación desde Base de Datos y comparativos automáticos de ofertas",
  "Planning por actividades",
  "Proyección de certificaciones",
  "Propuesta a cliente",
];

export function Pricing({ t }: { t: Tweaks }) {
  if (!t.showPricing) return null;
  return (
    <section id="precio" className="border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-20 lg:py-24">
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-16 items-start">
          <div>
            <p className="text-[12px] font-mono uppercase tracking-wider text-slate-500 mb-3">
              Precio
            </p>
            <h2 className="font-logo font-bold text-[#1A1A2E] text-3xl lg:text-4xl tracking-tight leading-tight">
              Una cuota fija anual, a medida de tu constructora.
            </h2>
            <p className="mt-5 text-[15px] text-slate-600 leading-relaxed max-w-md">
              La calculamos contigo según cómo trabaja tu empresa y lo que
              necesitas de Constrik. Sabes lo que pagas desde el primer día.
            </p>
            <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5 max-w-md">
              <p className="font-semibold text-slate-900 text-[15px]">
                ¿Quieres verlo antes con tu presupuesto?
              </p>
              <p className="mt-1.5 text-[14px] text-slate-600 leading-relaxed">
                Sube un BC3 y recibe gratis el BC3 con los descompuestos y el
                Excel de costes directos con una pestaña por oficio.
              </p>
              <a
                href={TRIAL_PATH}
                className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-medium text-slate-900 underline underline-offset-4 hover:no-underline"
              >
                Probar gratis con mi BC3 <span aria-hidden>→</span>
              </a>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-8 lg:p-10">
            <p className="text-[12px] font-mono uppercase tracking-wider text-slate-500 mb-2">
              Qué incluye
            </p>
            <p className="font-logo font-bold text-[#1A1A2E] text-2xl lg:text-3xl tracking-tight leading-tight">
              Configuración inicial + cuota anual
            </p>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed mb-7">
              La configuración inicial es un pago único: cargamos tu histórico
              y adaptamos oficios, descompuestos y reglas a tu forma de
              trabajar. Las dos cifras se cierran en la demo.
            </p>
            <ul className="grid sm:grid-cols-2 gap-x-8 gap-y-3 text-[14.5px] text-slate-700">
              {FEATURES.map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <svg
                    className="mt-0.5 w-4 h-4 text-emerald-500 shrink-0"
                    viewBox="0 0 16 16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden
                  >
                    <path d="m3 8 3.5 3.5L13 5" />
                  </svg>
                  {line}
                </li>
              ))}
            </ul>
            <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-end gap-3">
              <CtaButton variant="outline" size="md" href={TRIAL_PATH}>
                Probar gratis con tu BC3
              </CtaButton>
              <CtaButton variant="primary" size="md" href={t.bookingUrl} target="_blank">
                Pedir una demo
              </CtaButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
