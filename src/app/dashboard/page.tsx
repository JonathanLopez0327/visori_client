"use client";

import { useState } from "react";

type ChipFormat = "Reel" | "Carrusel" | "Foto";

type Post = {
  format: ChipFormat;
  time: string;
  title: string;
  reason: string;
};

type DayPlan = {
  name: string;
  fullName: string;
  number: number;
  isToday?: boolean;
  posts: Post[];
};

const WEEK: DayPlan[] = [
  {
    name: "Lun",
    fullName: "Lunes",
    number: 28,
    isToday: true,
    posts: [
      {
        format: "Reel",
        time: "7pm",
        title: "Muestra tu proceso de trabajo",
        reason:
          "Tu audiencia interactúa 40% más los lunes en la mañana.",
      },
    ],
  },
  {
    name: "Mar",
    fullName: "Martes",
    number: 29,
    posts: [
      {
        format: "Carrusel",
        time: "6pm",
        title: "3 errores que cometes al crear contenido",
        reason:
          "Los carruseles educativos generan 2× más guardados en tu nicho.",
      },
    ],
  },
  { name: "Mié", fullName: "Miércoles", number: 30, posts: [] },
  {
    name: "Jue",
    fullName: "Jueves",
    number: 1,
    posts: [
      {
        format: "Reel",
        time: "8pm",
        title: "Tendencias de tu nicho esta semana",
        reason: "El alcance de tus Reels es 3× mayor los jueves.",
      },
      {
        format: "Foto",
        time: "12pm",
        title: "Foto de tu espacio de trabajo",
        reason:
          "Las fotos de workspace tienen alto engagement en tu categoría.",
      },
    ],
  },
  { name: "Vie", fullName: "Viernes", number: 2, posts: [] },
  {
    name: "Sáb",
    fullName: "Sábado",
    number: 3,
    posts: [
      {
        format: "Carrusel",
        time: "10am",
        title: "Herramientas que uso para crear contenido",
        reason:
          "Tu audiencia está más activa los sábados antes del mediodía.",
      },
    ],
  },
  { name: "Dom", fullName: "Domingo", number: 4, posts: [] },
];

const CHIP_STYLES: Record<ChipFormat, string> = {
  Reel: "bg-indigo-50 text-indigo-950",
  Carrusel: "bg-teal-50 text-teal-800",
  Foto: "bg-amber-400/20 text-warm-900",
};

type Period = "Semana" | "Mes";

type ResultsData = {
  audience: { number: string; delta: string; barWidth: string };
  bestContent: {
    chipLabel: string;
    chipClasses: string;
    reach: string;
    reason: string;
  };
  consistency: {
    streak: number;
    streakLabel: string;
    days: { published: boolean; label: string }[];
  };
  insight: string;
};

const RESULTS: Record<Period, ResultsData> = {
  Semana: {
    audience: {
      number: "+284",
      delta: "+18% vs semana anterior",
      barWidth: "w-[65%]",
    },
    bestContent: {
      chipLabel: "Carrusel · Martes",
      chipClasses: "bg-teal-50 text-teal-800",
      reach: "4.200",
      reason:
        "Los carruseles educativos generan 3× más guardados en tu nicho",
    },
    consistency: {
      streak: 4,
      streakLabel: "semanas seguidas",
      days: [
        { published: true, label: "L" },
        { published: true, label: "M" },
        { published: false, label: "X" },
        { published: true, label: "J" },
        { published: true, label: "V" },
        { published: false, label: "S" },
        { published: true, label: "D" },
      ],
    },
    insight:
      "Tu mejor día fue el martes. Si hubieras publicado también el jueves habrías alcanzado un 60% más de personas esta semana.",
  },
  Mes: {
    audience: {
      number: "+1.240",
      delta: "+24% vs mes anterior",
      barWidth: "w-[78%]",
    },
    bestContent: {
      chipLabel: "Reel · Jueves",
      chipClasses: "bg-indigo-50 text-indigo-950",
      reach: "18.700",
      reason:
        "Los Reels de proceso tienen el mayor alcance orgánico de tu categoría",
    },
    consistency: {
      streak: 3,
      streakLabel: "semanas seguidas",
      days: [
        { published: true, label: "S1" },
        { published: true, label: "S2" },
        { published: false, label: "S3" },
        { published: true, label: "S4" },
      ],
    },
    insight:
      "Publicaste 14 de 30 días este mes. Los creadores que publican 20+ días al mes tienen el doble de crecimiento en seguidores.",
  },
};

export default function DashboardPage() {
  const [selectedChip, setSelectedChip] = useState<{
    day: DayPlan;
    post: Post;
  } | null>(null);
  const [inputOpenForDay, setInputOpenForDay] = useState<number | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"Plan" | "Resultados" | "Agente">(
    "Plan",
  );
  const [period, setPeriod] = useState<Period>("Semana");
  const [resultsVisible, setResultsVisible] = useState(true);

  const switchPeriod = (next: Period) => {
    if (next === period) return;
    setResultsVisible(false);
    setTimeout(() => {
      setPeriod(next);
      setResultsVisible(true);
    }, 150);
  };

  const TABS = ["Plan", "Resultados", "Agente"] as const;
  const PERIODS = ["Semana", "Mes"] as const;
  const data = RESULTS[period];
  const fadeClass = `transition-opacity duration-200 ${resultsVisible ? "opacity-100" : "opacity-0"}`;

  return (
    <div className="flex h-screen flex-col">
      <header className="relative flex h-14 shrink-0 items-center justify-between border-b border-warm-100 bg-white px-6">
        <p className="font-sans text-lg font-medium text-indigo-950">Kōnten</p>

        <nav className="absolute bottom-0 left-1/2 flex -translate-x-1/2 items-center border-b border-warm-100">
          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`cursor-pointer border-b-2 px-4 py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? "border-indigo-950 text-indigo-950"
                    : "border-transparent text-warm-700/70 hover:text-warm-900"
                }`}
              >
                {tab}
                {tab === "Agente" && (
                  <span
                    aria-hidden
                    className="ml-1 mb-0.5 inline-block h-1.5 w-1.5 rounded-full bg-teal-500"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <p className="text-sm font-medium text-warm-900">Ana García</p>
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-950 text-xs font-medium text-white">
            AG
          </div>
        </div>
      </header>

      <div className="flex flex-1 gap-6 overflow-y-auto bg-warm-50 px-6 py-6">
        {activeTab === "Agente" && (
          <div className="flex flex-1 items-center justify-center">
            <p className="text-center text-sm text-warm-700/70">
              El agente estará disponible pronto
            </p>
          </div>
        )}

        {activeTab === "Resultados" && (
          <>
            <section className="flex-1">
              <div className="mb-5 flex items-center justify-between">
                <h2 className="font-sans text-xl font-medium text-indigo-950">
                  Tus resultados
                </h2>
                <div className="flex items-center gap-1 rounded-full bg-warm-100 p-1">
                  {PERIODS.map((p) => {
                    const active = period === p;
                    return (
                      <button
                        key={p}
                        type="button"
                        onClick={() => switchPeriod(p)}
                        className={
                          active
                            ? "rounded-full bg-white px-4 py-1 text-sm font-medium text-indigo-950"
                            : "px-4 py-1 text-sm text-warm-700/70 transition-colors hover:text-warm-900"
                        }
                      >
                        {p}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div
                  className={`rounded-2xl border border-warm-100 bg-white p-5 ${fadeClass}`}
                >
                  <p className="mb-3 text-sm font-medium text-warm-700/70">
                    ¿Está creciendo tu audiencia?
                  </p>
                  <p className="font-mono text-4xl font-medium text-indigo-950">
                    {data.audience.number}
                  </p>
                  <p className="mt-1 text-xs font-medium text-teal-800">
                    {data.audience.delta}
                  </p>
                  <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-warm-100">
                    <div
                      className={`h-full rounded-full bg-teal-500 ${data.audience.barWidth}`}
                    />
                  </div>
                  <button
                    type="button"
                    className="mt-4 flex cursor-pointer items-center gap-1 text-xs font-medium text-indigo-950 transition-colors hover:text-teal-800"
                  >
                    ¿Cómo puedo acelerar este crecimiento? ↗
                  </button>
                </div>

                <div
                  className={`rounded-2xl border border-warm-100 bg-white p-5 ${fadeClass}`}
                >
                  <p className="mb-3 text-sm font-medium text-warm-700/70">
                    ¿Qué contenido te funcionó mejor?
                  </p>
                  <span
                    className={`inline-block rounded-lg px-3 py-1 text-xs font-medium ${data.bestContent.chipClasses}`}
                  >
                    {data.bestContent.chipLabel}
                  </span>
                  <p className="mt-3 font-mono text-2xl font-medium text-indigo-950">
                    {data.bestContent.reach}
                  </p>
                  <p className="text-xs text-warm-700/70">
                    personas alcanzadas
                  </p>
                  <p className="mt-2 text-xs italic leading-relaxed text-warm-700">
                    {data.bestContent.reason}
                  </p>
                  <button
                    type="button"
                    className="mt-4 flex cursor-pointer items-center gap-1 text-xs font-medium text-indigo-950 transition-colors hover:text-teal-800"
                  >
                    Generar más contenido como este ↗
                  </button>
                </div>

                <div
                  className={`rounded-2xl border border-warm-100 bg-white p-5 ${fadeClass}`}
                >
                  <p className="mb-3 text-sm font-medium text-warm-700/70">
                    ¿Estás publicando con consistencia?
                  </p>
                  <div className="flex items-baseline gap-2">
                    <p className="font-mono text-4xl font-medium text-indigo-950">
                      {data.consistency.streak}
                    </p>
                    <p className="text-sm text-warm-700/70">
                      {data.consistency.streakLabel}
                    </p>
                  </div>
                  <div className="mt-4 flex gap-2">
                    {data.consistency.days.map((d, i) => (
                      <div
                        key={`${d.label}-${i}`}
                        className="flex flex-col items-center gap-1"
                      >
                        <div
                          className={`flex h-8 w-8 items-center justify-center rounded-full ${
                            d.published ? "bg-teal-50" : "bg-warm-100"
                          }`}
                        >
                          <div
                            className={`h-3 w-3 rounded-full ${
                              d.published ? "bg-teal-500" : "bg-warm-700/30"
                            }`}
                          />
                        </div>
                        <p className="text-xs text-warm-700/50">{d.label}</p>
                      </div>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="mt-4 flex cursor-pointer items-center gap-1 text-xs font-medium text-indigo-950 transition-colors hover:text-teal-800"
                  >
                    Ayúdame a mantener la racha esta semana ↗
                  </button>
                </div>
              </div>
            </section>

            <aside className="flex w-[260px] shrink-0 flex-col gap-4">
              <div className="rounded-2xl border border-warm-100 bg-white p-5">
                <div className="mb-4 flex items-center gap-2">
                  <span
                    aria-hidden
                    className="h-2 w-2 rounded-full bg-teal-500"
                  />
                  <p className="text-xs uppercase tracking-wide text-warm-700/70">
                    Insight de tu estratega
                  </p>
                </div>
                <div
                  className={`rounded-2xl rounded-tl-sm bg-warm-50 p-4 text-sm leading-relaxed text-warm-700 ${fadeClass}`}
                >
                  {data.insight}
                </div>
                <p className="mt-2 text-xs text-warm-700/50">
                  Basado en 24 posts analizados
                </p>
                <button
                  type="button"
                  className="mt-5 w-full rounded-xl border border-indigo-950 bg-white py-2.5 text-sm font-medium text-indigo-950 transition-colors hover:bg-indigo-50"
                >
                  Hablar con el agente
                </button>
              </div>
            </aside>
          </>
        )}
        {activeTab === "Plan" && (
        <>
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
              {WEEK.map((day, dayIdx) => (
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
                    inputOpenForDay === dayIdx ? (
                      <input
                        type="text"
                        autoFocus
                        placeholder="Ej: Story 6pm"
                        onBlur={() => setInputOpenForDay(null)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") setInputOpenForDay(null);
                        }}
                        className="w-full rounded-lg border border-indigo-950 px-2 py-1.5 text-xs outline-none"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => setInputOpenForDay(dayIdx)}
                        className="w-full rounded-lg border border-dashed border-warm-100 py-3 text-center text-sm text-warm-700/40 transition-colors hover:border-warm-700/60 hover:text-warm-700/70"
                      >
                        +
                      </button>
                    )
                  ) : (
                    <div className="flex flex-col gap-1">
                      {day.posts.map((post) => (
                        <button
                          type="button"
                          key={`${day.name}-${post.format}-${post.time}`}
                          onClick={() => setSelectedChip({ day, post })}
                          className={`w-full rounded-lg px-2 py-1.5 text-left text-xs font-medium transition-opacity hover:opacity-80 ${CHIP_STYLES[post.format]}`}
                        >
                          <p>{post.format}</p>
                          <p className="text-xs opacity-70">{post.time}</p>
                        </button>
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
              onClick={() => setPanelOpen(true)}
              className="mt-2 w-full rounded-xl border border-indigo-950 bg-white py-2.5 text-sm font-medium text-indigo-950 transition-colors hover:bg-indigo-50"
            >
              ¿Por qué este plan?
            </button>
          </div>
        </aside>
        </>
        )}
      </div>

      {selectedChip && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedChip(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative mx-4 w-full max-w-sm rounded-2xl bg-white p-6"
          >
            <div className="flex items-start justify-between">
              <span
                className={`rounded-lg px-2 py-1.5 text-xs font-medium ${CHIP_STYLES[selectedChip.post.format]}`}
              >
                {selectedChip.post.format} · {selectedChip.day.fullName}
              </span>
            </div>
            <button
              type="button"
              aria-label="Cerrar"
              onClick={() => setSelectedChip(null)}
              className="absolute right-4 top-4 text-xl text-warm-700/50 transition-colors hover:text-warm-900"
            >
              ×
            </button>

            <p className="mt-3 text-base font-medium text-warm-900">
              {selectedChip.post.title}
            </p>

            <div className="mt-3">
              <p className="mb-1 text-xs uppercase tracking-wide text-warm-700/70">
                ¿Por qué este contenido?
              </p>
              <p className="text-sm leading-relaxed text-warm-700">
                {selectedChip.post.reason}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSelectedChip(null)}
              className="mt-5 w-full rounded-xl bg-indigo-950 py-2.5 text-sm font-medium text-white transition-colors hover:bg-indigo-900"
            >
              Entendido
            </button>
          </div>
        </div>
      )}

      <aside
        aria-hidden={!panelOpen}
        className={`fixed right-0 top-0 z-40 flex h-full w-[340px] flex-col border-l border-warm-100 bg-white p-6 transition-transform duration-300 ${
          panelOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="mb-5 flex items-center justify-between">
          <p className="text-base font-medium text-indigo-950">Tu estratega</p>
          <button
            type="button"
            aria-label="Cerrar panel"
            onClick={() => setPanelOpen(false)}
            className="text-xl text-warm-700/50 transition-colors hover:text-warm-900"
          >
            ×
          </button>
        </div>

        <div className="rounded-2xl rounded-tl-sm bg-warm-50 p-4 text-sm leading-relaxed text-warm-700">
          Este plan está basado en tus mejores horarios históricos y los
          formatos que más engagement generan en tu nicho. Los martes y jueves
          son tus días de mayor alcance, por eso concentré ahí los Reels.
        </div>

        <p className="mt-2 text-xs text-warm-700/50">
          Basado en 24 posts analizados
        </p>

        <div className="mt-auto flex items-center gap-2 border-t border-warm-100 pt-4">
          <input
            type="text"
            placeholder="Pregunta algo..."
            className="flex-1 rounded-xl border border-warm-100 bg-warm-50 px-3 py-2 text-sm outline-none"
          />
          <button
            type="button"
            className="rounded-xl bg-indigo-950 px-3 py-2 text-sm text-white"
          >
            →
          </button>
        </div>
      </aside>
    </div>
  );
}
