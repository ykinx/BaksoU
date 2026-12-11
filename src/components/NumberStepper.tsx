import React from "react";
import { Minus, Plus } from "lucide-react";

export default function NumberStepper({
  id,
  itemLabel,
  label,
  value,
  min,
  step,
  onChange,
  onStep,
  compact = false,
  required = false,
}: {
  id: string;
  itemLabel: string;
  label: React.ReactNode;
  value: string;
  min: number;
  step: number;
  onChange: (value: string) => void;
  onStep: (delta: number) => void;
  compact?: boolean;
  required?: boolean;
}) {
  const valueAsNumber = Number(value) || 0;

  return (
    <div
      className={`rounded-xl border border-stone-200 bg-stone-50 ${
        compact
          ? "flex flex-col justify-between gap-2.5 p-2.5 sm:flex-row sm:items-center sm:gap-3 sm:rounded-2xl sm:bg-stone-50/80 sm:p-4"
          : "flex items-center justify-between gap-3 rounded-2xl bg-stone-50/80 p-4"
      }`}
    >
      {label !== null && (
        <label htmlFor={id} className="min-w-0 cursor-pointer">
          {label}
        </label>
      )}
      <div
        className={`flex shrink-0 items-center rounded-xl border border-stone-200 bg-white p-1 ${
          compact ? "w-full justify-between sm:w-auto" : ""
        }`}
      >
        <button
          type="button"
          aria-label={`Kurangi ${itemLabel}`}
          disabled={valueAsNumber <= min}
          onClick={() => onStep(-step)}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition hover:bg-red-50 hover:text-red-600 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Minus className="h-4 w-4" />
        </button>
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={min}
          step={step}
          required={required}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="w-12 appearance-none bg-transparent text-center text-sm font-bold text-slate-900 outline-none"
        />
        <button
          type="button"
          aria-label={`Tambah ${itemLabel}`}
          onClick={() => onStep(step)}
          className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-600 transition hover:bg-red-50 hover:text-red-600 active:scale-95"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
