"use client";

import { useState } from "react";

import { SourceLink, Tile } from "@/components/ember/tile";

/**
 * Plateau vs the exact-args baseline on TRAIL (148 real, annotated agent
 * traces), as plateau-breaker's README reports them under the windowed stall
 * rule. Exact-args is named rather than called "the best baseline": a step cap
 * that reads no content scores higher than every detector on TRAIL, and the
 * project page says so.
 *
 * Both rows are shown together on purpose: Plateau wins on recall and loses
 * on false trips, and the toggle is there to make that trade-off visible, not
 * to hide it. Recall is amber (good), false trips red (cost).
 */
const DATA = {
  base: { label: "Exact-args", recall: 0.58, trips: 23 },
  mine: { label: "Plateau", recall: 0.67, trips: 38 },
} as const;

type Mode = keyof typeof DATA;
const MODES: Mode[] = ["base", "mine"];

export function PlateauTile() {
  const [mode, setMode] = useState<Mode>("mine");
  const d = DATA[mode];

  return (
    <Tile wide className="flex-row flex-wrap items-center gap-5" aria-labelledby="plateau-title">
      <div className="flex flex-[1_1_220px] flex-col gap-1.5">
        <h2 id="plateau-title" className="font-display text-2xl leading-tight font-bold">
          Plateau
        </h2>
        <p className="text-base leading-normal">
          Began as a team project; I built the TRAIL eval and LangGraph example, and
          now maintain it as plateau-breaker on PyPI. Tap to compare.
        </p>
        <SourceLink href="https://github.com/NithishKannanM/plateau-breaker" project="Plateau" />
      </div>

      <div className="flex flex-[1_1_280px] flex-col gap-3">
        <div role="group" aria-label="Compare Plateau with the exact-args baseline" className="flex gap-2">
          {MODES.map((m) => (
            <button
              key={m}
              type="button"
              aria-pressed={mode === m}
              onClick={() => setMode(m)}
              className="min-h-11 flex-1 cursor-pointer rounded-full border border-ember-fg text-base text-ember-fg transition-colors hover:bg-ember-fg/10 aria-pressed:bg-ember-fg aria-pressed:text-ember-bg"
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
