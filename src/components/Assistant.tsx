import { ProductScreenshot } from "./ProductScreenshot";

export function Assistant() {
  return (
    <section id="asistente" className="border-t border-slate-200 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6 lg:px-8 py-20 lg:py-24">
        <div className="max-w-2xl mb-12">
          <p className="text-[12px] font-mono uppercase tracking-wider text-slate-500 mb-3">
            Asistente
          </p>
          <h2 className="font-logo font-bold text-[#1A1A2E] text-3xl lg:text-4xl tracking-tight">
            Pregunta a toda tu constructora.
          </h2>
          <p className="mt-4 text-[15px] text-slate-600 leading-relaxed">
            Qué estudios están parados, en qué oficios solo tienes una oferta o
            qué subcontratas no contestan nunca. Y dentro de cada estudio, un
            chat que responde con la memoria, el presupuesto y los planos,
            citando de dónde sale cada dato.
          </p>
        </div>
        <ProductScreenshot
          shot={{
            src: "/img/producto/asistente",
            alt: "El asistente al abrirlo, con las preguntas que puedes hacerle",
            width: 1500,
            height: 767,
            example: false,
          }}
        />
      </div>
    </section>
  );
}
