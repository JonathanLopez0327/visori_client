export default function OnboardingConnectPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        <p className="text-xs font-medium uppercase tracking-wider text-warm-700">
          Paso 1 de 4 · ~3 min
        </p>

        <h1 className="mt-3 font-sans text-2xl font-medium text-indigo-950">
          Conecta tu cuenta de Instagram
        </h1>

        <p className="mt-2 text-sm text-warm-700">
          Solo lectura. No publicamos nada sin tu aprobación.
        </p>

        <div className="mt-8 flex items-center gap-4 rounded-2xl border border-warm-100 bg-white p-5">
          <div
            aria-hidden
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#E1306C] to-[#F77737]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.5" cy="6.5" r="1" fill="white" stroke="none" />
            </svg>
          </div>

          <div className="min-w-0 flex-1">
            <p className="font-medium text-indigo-950">Instagram</p>
            <p className="text-sm text-warm-700">Conectar vía OAuth con Meta</p>
          </div>

          <button
            type="button"
            className="rounded-xl bg-indigo-950 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-900"
          >
            Conectar
          </button>
        </div>

        <p className="mt-4 text-xs text-warm-700">
          🔒 Tus datos no se comparten con terceros
        </p>
      </div>
    </main>
  );
}
