export function getRandomInt(max) {
  if (!Number.isInteger(max) || max <= 0) return 0;
  return Math.floor(Math.random() * max);
}
