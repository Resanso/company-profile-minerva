/** Small isometric helpers for the stroke-drawn diagrams (colours via currentColor). */
export type Pt = [number, number];

const U = 27;
export const iso = (x: number, y: number, z = 0): Pt => [(x - y) * 0.866 * U, (x + y) * 0.5 * U - z * U];
export const poly = (...pts: Pt[]) => `M${pts.map((p) => p.map((n) => n.toFixed(1)).join(" ")).join("L")}Z`;
export const line = (a: Pt, b: Pt) => `M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`;

/** A shaded box; stroke is inherited from the parent. */
export function Block({ at: [x, y, z], size: [w, d, h] }: { at: [number, number, number]; size: [number, number, number] }) {
  const [X, Y, Z] = [x + w, y + d, z + h];
  return (
    <>
      <path d={poly(iso(x, y, Z), iso(X, y, Z), iso(X, Y, Z), iso(x, Y, Z))} className="fill-[#26303a]" />
      <path d={poly(iso(x, Y, Z), iso(X, Y, Z), iso(X, Y, z), iso(x, Y, z))} className="fill-deep-soft" />
      <path d={poly(iso(X, y, Z), iso(X, Y, Z), iso(X, Y, z), iso(X, y, z))} className="fill-deep" />
    </>
  );
}
