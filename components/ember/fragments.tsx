/**
 * Real output from the projects, shown as cropped interface fragments rather
 * than illustrations. Every value here is copied from the project's own
 * repository — nothing is invented for the page:
 *
 * - RingZeroRun: the 200 MB rows of the sweep in Ring Zero's README, in the
 *   column order benchmark_linux.py prints its summary. The caption says it
 *   is a simulation, because it is (see /blog/psi-aware-prewarming).
 * - EngramExchange: the acceptance path from Engram's README.
 *
 * `data-ui` marks each as an interface fragment: small sizes and its own
 * surface are the software's conventions, not page styling. Monospace is kept
 * to the literal request log in <pre><code>; captions and the results table
 * are in the page's text face.
 */

const ringZeroRows = [
  { policy: "lru", warm: "50.0%", latency: "557.2 ms", prewarms: "n/a" },
  { policy: "prediction_cost", warm: "61.0%", latency: "468.9 ms", prewarms: "44" },
  { policy: "full_ring_zero", warm: "60.0%", latency: "470.4 ms", prewarms: "37", ours: true },
];

export function RingZeroRun() {
  return (
    <figure data-ui className="rounded-2xl bg-ember-ink p-4 text-[13px] text-ember-a3">
      <figcaption className="mb-3 text-ember-muted">
        benchmark_linux.py · 200 MB · 1,000 events · simulation
      </figcaption>
      <table className="w-full border-collapse tabular-nums">
        <thead>
          <tr className="text-left text-ember-muted">
            <th scope="col" className="pb-1.5 font-normal">policy</th>
            <th scope="col" className="pb-1.5 pl-3 text-right font-normal">warm</th>
            {/* Phones drop latency: four columns don't fit a 260px fragment, and
                warm rate (the headline) and prewarms (the PSI point) matter more. */}
            <th scope="col" className="hidden pb-1.5 text-right font-normal sm:table-cell">
              latency
            </th>
            <th scope="col" className="pb-1.5 pl-3 text-right font-normal">prewarms</th>
          </tr>
        </thead>
        <tbody>
          {ringZeroRows.map((row) => (
            <tr key={row.policy} className={row.ours ? "text-ember-a2" : undefined}>
              <th scope="row" className="py-0.5 text-left font-normal">
                {row.policy}
              </th>
              <td className="py-0.5 pl-3 text-right">{row.warm}</td>
              <td className="hidden py-0.5 text-right sm:table-cell">{row.latency}</td>
              <td className="py-0.5 pl-3 text-right">{row.prewarms}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

const engramSteps = [
  { call: 'POST /remember "I work at Acme as a backend engineer"', result: "episode + facts" },
  { call: 'POST /remember "Actually I moved to Globex last month"', result: "supersedes works_at" },
  { call: 'GET  /recall?q="where do I work"', result: "Globex only" },
  { call: 'GET  /recall?q="where do I work"&as_of=<last month>', result: "Acme" },
];

export function EngramExchange() {
  return (
    <figure data-ui className="rounded-2xl bg-ember-ink p-4 text-[13px] text-ember-a3">
      <figcaption className="mb-3 text-ember-muted">engram · REST API</figcaption>
      <pre className="font-mono text-[12px] leading-relaxed whitespace-pre-wrap [overflow-wrap:anywhere]">
        <code>
          {engramSteps.map((step) => (
            <span key={step.call} className="block">
              {step.call}
              {"\n"}
              <span className="text-ember-a2">{"  → "}{step.result}</span>
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}
