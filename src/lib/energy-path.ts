export type CircuitPoint = { x: number; y: number };

export function nextCircuitPoint(
  point: CircuitPoint,
  horizontal: boolean,
  width: number,
  height: number,
  random = Math.random,
): CircuitPoint {
  const extent = horizontal ? width : height;
  const current = horizontal ? point.x : point.y;
  const padding = 18;
  const distance = Math.min(80 + random() * 160, extent * 0.35);
  let direction = random() < 0.5 ? -1 : 1;
  if (current - distance < padding) direction = 1;
  if (current + distance > extent - padding) direction = -1;
  const next = Math.max(
    padding,
    Math.min(extent - padding, current + distance * direction),
  );
  return horizontal ? { x: next, y: point.y } : { x: point.x, y: next };
}
