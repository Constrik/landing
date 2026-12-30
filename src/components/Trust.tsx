type Logo = { name: string; src: string; width: number; height: number; className: string };

const GROUPS: { label: string; logos: Logo[] }[] = [
  {
    label: "Constructoras que confían en Constrik",
    logos: [
      { name: "Procomo", src: "/img/logos/procomo.svg", width: 662, height: 261, className: "h-14" },
      { name: "Construcciones San Martín", src: "/img/logos/san-martin.jpg", width: 265, height: 62, className: "h-11" },
    ],
  },
  {
    label: "Con el respaldo de",
    logos: [
      { name: "Plus Partners", src: "/img/logos/plus-partners.svg", width: 1603, height: 309, className: "h-9" },
    ],
  },
];

export function Trust() {
  return (
    <section aria-label="Quién confía en Constrik" className="border-t border-slate-200 bg-white">
      <div className="max-w-5xl mx-auto px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-center gap-10 sm:gap-20 text-center">
        {GROUPS.map((g) => (
          <div key={g.label}>
            <p className="text-[12.5px] text-slate-500">{g.label}</p>
            <ul className="mt-4 h-14 flex items-center justify-center gap-8 sm:gap-10">
              {g.logos.map((l) => (
                <li key={l.name}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={l.src} alt={l.name} width={l.width} height={l.height} className={`${l.className} w-auto`} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
