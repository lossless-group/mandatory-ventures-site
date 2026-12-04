/* The shape of the curve (slow start, steep climb) as an SVG path. */
export function curvePath(W: number, H: number, pad = 24, k = 4.6) {
  const f = (x: number) => (Math.exp(k * x) - 1) / (Math.exp(k) - 1);
  const px = (x: number) => pad + (W - pad * 2) * x;
  const py = (x: number) => H - pad - (H - pad * 2) * f(x);
  const d = Array.from({ length: 61 }, (_, i) => `${i ? 'L' : 'M'}${px(i / 60).toFixed(1)} ${py(i / 60).toFixed(1)}`).join(' ');
  return { d, px, py };
}
