"use client";

import { useState } from "react";

import { SourceLink, Tile } from "@/components/ember/tile";

/**
 * Plateau vs the best baseline, from the 148-trace TRAIL evaluation.
 *
 * Both rows are shown together on purpose: Plateau wins on recall and loses
 * on false trips, and the toggle is there to make that trade-off visible, not
 * to hide it. Recall is amber (good), false trips red (cost).
 */
const DATA = {
  base: { label: "Best baseline", recall: 0.58, trips: 23 },
  mine: { label: "Plateau", recall: 0.63, trips: 54 },
} as const;

type Mode = keyof typeof DATA;
const MODES: Mode[] = ["base", "mine"];

export function PlateauTile() {
  const [mode, setMode] = useState<Mode>("mine");
  const d = DATA[mode];

  return (
    <Tile wide className="flex-row flex-wrap items-center gap-5" aria-labelledby="plateau-title">
      <div className="flex flex-[1_1_220px] flex-col gap-1.5">
        <h2 id="plateau-title" className="font-display text-[26px] font-bold leading-tight">
          Plateau
        </h2>
        <p className="text-sm leading-normal text-ember-muted">
          Team project; I built the 148-trace TRAIL eval and LangGraph example. Tap to
          compare.
        </p>
        <SourceLink href="https://github.com/AkulRanjan/Plateau-obs" project="Plateau" />
      </div>

      <div className="flex flex-[1_1_280px] flex-col gap-3">
        <div role="group" aria-label="Compare Plateau with the best baseline" className="flex gap-2">
          {MODES.map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
              className="min-h-11 flex-1 cursor-pointer rounded-full border border-ember-fg text-[15px] text-ember-fg transition-colors hover:bg-ember-fg/10 aria-pressed:bg-ember-fg aria-pressed:text-ember-bg"
            >
              {DATA[m].label}
            </button>
          ))}
        </div>

        {/* Polite live region: a screen reader hears the new figures after a
            toggle without having to go looking for them. */}
        <div aria-live="polite" className="flex flex-col gap-3">
          <Bar
            label={`Recall ${d.recall.toFixed(2)}`}
            percent={Math.round(d.recall * 100)}
            className="bg-ember-good"
          />
          <Bar
            label={`Healthy-run false trips ${d.trips}%`}
            percent={d.trips}
            className="bg-ember-bad"
          />
        </div>
      </div>
    </Tile>
  );
}

function Bar({ label, percent, className }: { label: string; percent: number; className: string }) {
  return (
    <div className="flex flex-col gap-1 text-[13px]">
      <span className="tabular-nums">{label}</span>
      <span
        aria-hidden
        className={`block h-3 rounded-md transition-[width] duration-[350ms] motion-reduce:transition-none ${className}`}
        style={{ width: `${percent}%` }}
      />
    </div>
  );
}
