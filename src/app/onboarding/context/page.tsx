"use client";

import { useState } from "react";
import type { BusinessContext } from "@/lib/types";

const NICHES = [
  "Fitness y salud",
  "Negocios y finanzas",
  "Lifestyle",
  "Educación",
] as const;

const GOALS: { label: string; value: BusinessContext["goal"] }[] = [
  { label: "Más alcance", value: "reach" },
  { label: "Conseguir leads", value: "leads" },
  { label: "Vender productos", value: "sales" },
  { label: "Comunidad", value: "community" },
];

const HOURS: { label: string; value: BusinessContext["hoursPerWeek"] }[] = [
  { label: "1 hora", value: 1 },
  { label: "3 horas", value: 3 },
  { label: "5 horas", value: 5 },
  { label: "10+ horas", value: 10 },
];

type PillProps<T> = {
  label: string;
  value: T;
  selected: boolean;
  onSelect: (value: T) => void;
};

function Pill<T>({ label, value, selected, onSelect }: PillProps<T>) {
  return (
    <button
      type="button"
      onClick={() => onSelect(value)}
      aria-pressed={selected}
      className={
        selected
          ? "rounded-full border border-indigo-950 bg-indigo-950 px-4 py-2 text-sm font-medium text-white transition-colors"
          : "rounded-full border border-warm-100 bg-white px-4 py-2 text-sm text-warm-700 transition-colors hover:border-warm-700"
      }
    >
      {label}
    </button>
  );
}

export default function OnboardingContextPage() {
  const [niche, setNiche] = useState<string | null>(null);
  const [goal, setGoal] = useState<BusinessContext["goal"] | null>(null);
  const [hours, setHours] = useState<BusinessContext["hoursPerWeek"] | null>(
    null,
  );

  const canContinue = niche !== null && goal !== null && hours !== null;

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <div className="w-full max-w-md">
        <p className="text-xs font-medium uppercase tracking-wider text-warm-700">
          Paso 2 de 4 · ~2 min
        </p>

        <h1 className="mt-3 font-sans text-2xl font-medium text-indigo-950">
          Cuéntanos sobre ti
        </h1>

        <p className="mt-2 text-sm text-warm-700">3 preguntas. Sin relleno.</p>

        <div className="mt-8 space-y-4">
          <fieldset className="rounded-2xl border border-warm-100 bg-white p-5">
            <legend className="sr-only">Nicho</legend>
            <p className="mb-3 text-sm font-medium text-indigo-950">
              ¿A qué te dedicas?
            </p>
            <div className="flex flex-wrap gap-2">
              {NICHES.map((label) => (
                <Pill
                  key={label}
                  label={label}
                  value={label}
                  selected={niche === label}
                  onSelect={setNiche}
                />
              ))}
            </div>
          </fieldset>

          <fieldset className="rounded-2xl border border-warm-100 bg-white p-5">
            <legend className="sr-only">Objetivo</legend>
            <p className="mb-3 text-sm font-medium text-indigo-950">
              ¿Cuál es tu objetivo principal?
            </p>
            <div className="flex flex-wrap gap-2">
              {GOALS.map(({ label, value }) => (
                <Pill
                  key={value}
                  label={label}
                  value={value}
                  selected={goal === value}
                  onSelect={setGoal}
                />
              ))}
            </div>
          </fieldset>

          <fieldset className="rounded-2xl border border-warm-100 bg-white p-5">
            <legend className="sr-only">Tiempo semanal</legend>
            <p className="mb-3 text-sm font-medium text-indigo-950">
              ¿Cuánto tiempo tienes para crear contenido?
            </p>
            <div className="flex flex-wrap gap-2">
              {HOURS.map(({ label, value }) => (
                <Pill
                  key={value}
                  label={label}
                  value={value}
                  selected={hours === value}
                  onSelect={setHours}
                />
              ))}
            </div>
          </fieldset>
        </div>

        <button
          type="button"
          disabled={!canContinue}
          className="mt-8 w-full rounded-xl bg-indigo-950 py-3 font-medium text-white transition-colors hover:bg-indigo-900 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-indigo-950"
        >
          Continuar
        </button>
      </div>
    </main>
  );
}
