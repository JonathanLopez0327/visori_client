"use client";

type ChipFormat = "Reel" | "Carrusel" | "Foto";

type DayPlan = {
  name: string;
  number: number;
  isToday?: boolean;
  posts: { format: ChipFormat; time: string }[];
};

const WEEK: DayPlan[] = [
  {
    name: "Lun",
    number: 28,
    isToday: true,
    posts: [{ format: "Reel", time: "7pm" }],
  },
  { name: "Mar", number: 29, posts: [{ format: "Carrusel", time: "6pm" }] },
  { name: "Mié", number: 30, posts: [] },
  {
    name: "Jue",
    number: 1,
    posts: [
      { format: "Reel", time: "8pm" },
      { format: "Foto", time: "12pm" },
    ],
  },
  { name: "Vie", number: 2, posts: [] },
  { name: "Sáb", number: 3, posts: [{ format: "Carrusel", time: "10am" }] },
  { name: "Dom", number: 4, posts: [] },
];

const CHIP_STYLES: Record<ChipFormat, string> = {
  Reel: "bg-indigo-50 text-indigo-950",
  Carrusel: "bg-teal-50 text-teal-800",
  Foto: "bg-amber-400/20 text-warm-900",
};

export default function DashboardPage() {
  return (
    <div className="flex h-screen flex-col">
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-warm-100 bg-white px-6">
        <p className="font-sans text-lg font-medium text-indigo-950">Kōnten</p>
        <div className="flex items-center gap-3">
          <p className="text-sm font-medium text-warm-900">Ana García</p>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-950 text-xs font-medium text-white">
            AG
          </div>
        </div>
      </header>

      <div className="flex flex-1 gap-6 overflow-y-auto bg-warm-50 px-6 py-6">
        <section className="flex-1">
          <div className="rounded-2xl border border-warm-100 bg-white p-5">
            <div className="mb-5 flex items-center justify-between">
              <button
                type="button"
                aria-label="Semana anterior"
                className="p-1 text-warm-700/60 transition-colors hover:text-warm-900"
              >
                &lt;
              </button>
              <p className="text-sm font-medium text-warm-900">
                28 abr — 4 may 2025
              </p>
              <button
                type="button"
                aria-label="Semana siguiente"
                className="p-1 text-warm-700/60 transition-colors hover:text-warm-900"
              >
                &gt;
              </button>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {WEEK.map((day) => (
                <div key={day.name}>
                  <p className="mb-1 text-center text-xs uppercase tracking-wide text-warm-700/70">
                    {day.name}
                  </p>

                  {day.isToday ? (
                    <div className="mx-auto mb-2 flex h-7 w-7 items-center justify-center rounded-full bg-indigo-950 text-sm font-medium text-white">
                      {day.number}
                    </div>
                  ) : (
                    <p className="mb-2 text-center text-sm font-medium text-warm-900">
                      {day.number}
                    </p>
                  )}

                  {day.posts.length === 0 ? (
                    <div className="w-full rounded-lg border border-dashed border-warm-100 py-3 text-center text-sm text-warm-700/40">
                      +
                    </div>
                  ) : (
                    <div className="flex flex-col gap-1">
                      {day.posts.map((post) => (
                        <div
                          key={`${day.name}-${post.format}-${post.time}`}
                          className={`w-full rounded-lg px-2 py-1.5 text-left text-xs font-medium ${CHIP_STYLES[post.format]}`}
                        >
                          <p>{post.format}</p>
                          <p className="text-xs opacity-70">{post.time}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <aside className="flex w-[260px] shrink-0 flex-col gap-4">
          <div className="rounded-2xl border border-warm-100 bg-white p-5">
            <p className="mb-1 text-xs uppercase tracking-wide text-warm-700/70">
              Engagement rate
            </p>
            <p className="font-mono text-3xl font-medium text-indigo-950">
              4.8x
            </p>
            <p className="mt-1 text-xs font-medium text-teal-800">
              +12% vs semana anterior
            </p>
            <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-warm-100">
              <div className="h-full w-[72%] rounded-full bg-teal-500" />
            </div>
            <p className="mt-3 text-xs leading-relaxed text-warm-700/70">
              Tu Reel del martes generó este resultado
            </p>
          </div>

          <div className="rounded-2xl border border-warm-100 bg-white p-5">
            <div className="mb-3 flex items-center gap-2">
              <span aria-hidden className="h-2 w-2 rounded-full bg-indigo-950" />
              <p className="text-xs uppercase tracking-wide text-warm-700/70">
                Próxima publicación
              </p>
            </div>
            <p className="mb-1 text-sm font-medium text-warm-900">
              Reel — muestra tu proceso de trabajo
            </p>
            <p className="text-xs text-warm-700/70">Lunes 28 · 7pm</p>

            <button
              type="button"
              className="mt-2 w-full rounded-xl border border-indigo-950 bg-white py-2.5 text-sm font-medium text-indigo-950 transition-colors hover:bg-indigo-50"
            >
              ¿Por qué este plan?
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
