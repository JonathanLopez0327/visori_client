"use client";

import { useEffect, useState } from "react";

const STEPS = [
  { delay: 0, label: "Leyendo tus últimos posts" },
  { delay: 8000, label: "Identificando patrones de engagement" },
  { delay: 16000, label: "Comparando con benchmarks de tu nicho" },
  { delay: 24000, label: "Generando tu plan de contenido" },
] as const;

const INSIGHTS = [
  "Los creadores que publican con consistencia crecen 3× más rápido",
  "El mejor horario no es el mismo para todos — lo calculamos para ti",
  "El formato importa tanto como el contenido",
  "Tu nicho tiene patrones. Vamos a encontrarlos.",
] as const;

const FADE_MS = 300;
const INSIGHT_INTERVAL_MS = 8000;

export default function OnboardingAnalyzingPage() {
  const [completed, setCompleted] = useState(0);
  const [insightIndex, setInsightIndex] = useState(0);
  const [insightVisible, setInsightVisible] = useState(true);

  useEffect(() => {
    const timers = STEPS.map((step, i) =>
      setTimeout(() => setCompleted(i + 1), step.delay),
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setInsightVisible(false);
      setTimeout(() => {
        setInsightIndex((i) => (i + 1) % INSIGHTS.length);
        setInsightVisible(true);
      }, FADE_MS);
    }, INSIGHT_INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        <p className="text-xs font-medium uppercase tracking-wider text-warm-700">
          Paso 3 de 4
        </p>

        <h1 className="mt-3 font-sans text-2xl font-medium text-indigo-950">
          Tu estratega está trabajando
        </h1>

        <p className="mt-2 text-sm text-warm-700">Esto toma unos segundos.</p>

        <div className="mt-8 h-1 w-full overflow-hidden rounded-full bg-warm-100">
          <div className="h-full rounded-full bg-teal-500 animate-progress-fill" />
        </div>

        <ul className="mt-8 space-y-4">
          {STEPS.map((step, i) => {
            const isDone = i < completed;
            return (
              <li key={step.label} className="flex items-center gap-3">
                <span
                  aria-hidden
                  className={
                    isDone
                      ? "h-3 w-3 shrink-0 rounded-full bg-teal-500 transition-colors"
                      : "h-3 w-3 shrink-0 rounded-full bg-warm-100 transition-colors"
                  }
                />
                <span
                  className={
                    isDone
                      ? "text-sm text-warm-900 transition-colors"
                      : "text-sm text-warm-700/50 transition-colors"
                  }
                >
                  {step.label}
                </span>
              </li>
            );
          })}
        </ul>

        <p
          aria-live="polite"
          className={`mt-6 text-center text-xs italic text-warm-700/70 transition-opacity duration-300 ${
            insightVisible ? "opacity-100" : "opacity-0"
          }`}
        >
          {INSIGHTS[insightIndex]}
        </p>
      </div>
    </main>
  );
}
