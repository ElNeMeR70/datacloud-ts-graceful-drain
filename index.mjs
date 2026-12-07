export function createDrainGate() {
  let active = 0, draining = false;
  return { enter: () => draining ? false : (++active, true), leave: () => { active = Math.max(0, active - 1); }, startDrain: () => { draining = true; return active === 0; } };
}
