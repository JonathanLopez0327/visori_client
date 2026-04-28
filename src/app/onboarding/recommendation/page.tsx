const RECOMMENDATIONS = [
  {
    when: "MAR · 7PM",
    action: "Reel de 15s — muestra tu proceso",
    reason: "Tu último behind-the-scenes tuvo 3× más alcance",
  },
  {
    when: "JUE · 6PM",
    action: "Carrusel — 3 errores que cometes al...",
    reason: "Los carruseles de tu nicho promedian 8% más guardados",
  },
  {
    when: "SÁB · 10AM",
    action: "Historia interactiva — pregunta a tu audiencia",
    reason: "Genera señales para que el algoritmo te priorice",
  },
] as const;

export default function OnboardingRecommendationPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <div className="w-full max-w-lg">
        <p className="text-xs font-medium uppercase tracking-wider text-warm-700">
          Paso 4 de 4
        </p>

        <h1 className="mt-3 font-sans text-2xl font-medium text-indigo-950">
          Tu plan para esta semana
        </h1>

        <div className="mt-8 rounded-2xl border border-warm-100 bg-white p-6">
          <div className="flex items-center gap-2">
            <span aria-hidden className="h-2 w-2 rounded-full bg-teal-500" />
            <p className="text-xs font-medium uppercase tracking-wide text-teal-500">
              Tu estratega analizó 24 posts
            </p>
          </div>

          <p className="mb-4 mt-3 text-sm leading-relaxed text-warm-700">
            Tu audiencia interactúa un 40% más los martes y jueves. Los posts
            con proceso detrás generan el doble de guardados.
          </p>

          <div className="mb-5 inline-flex items-center gap-1 rounded-full bg-teal-50 px-3 py-1 text-xs font-medium text-teal-800">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden
              className="h-3 w-3"
            >
              <line x1="12" y1="19" x2="12" y2="5" />
              <polyline points="5 12 12 5 19 12" />
            </svg>
            Basado en tus últimas 8 semanas
          </div>

          <ul className="space-y-2">
            {RECOMMENDATIONS.map((rec) => (
              <li
                key={rec.when}
                className="flex items-start gap-3 rounded-xl bg-warm-50 p-3"
              >
                <span className="min-w-[56px] font-mono text-xs font-medium uppercase tracking-wide text-indigo-950">
                  {rec.when}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-warm-900">
                    {rec.action}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-warm-700/70">
                    {rec.reason}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="my-4 border-t border-warm-100" />

          <button
            type="button"
            className="w-full rounded-xl bg-indigo-950 py-3 text-sm font-medium text-white transition-colors hover:bg-indigo-900"
          >
            Ver plan completo
          </button>
        </div>
      </div>
    </main>
  );
}
