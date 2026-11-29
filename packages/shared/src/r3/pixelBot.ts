/**
 * ProductName's own bot faces: a small symmetric pixel figure drawn from a seed. The shapes are
 * generated, not drawn by hand, so every bot gets its own and none is copied from anywhere.
 */
export const PIXEL_BOT_SIZE = 9;

function hash(seed: string): number {
  let value = 2166136261;
  for (let index = 0; index < seed.length; index += 1) {
    value ^= seed.charCodeAt(index);
    value = Math.imul(value, 16777619);
  }
  return value >>> 0;
}

/** A small deterministic generator, so a seed always draws the same bot. */
function random(seed: string) {
  let state = hash(seed) || 1;
  return () => {
    state ^= state << 13;
    state ^= state >>> 17;
    state ^= state << 5;
    return (state >>> 0) / 4294967296;
  };
}

export interface PixelBot {
  /** Filled cells, row by row, `PIXEL_BOT_SIZE` square. */
  readonly cells: ReadonlyArray<ReadonlyArray<boolean>>;
}

/**
 * Body rows 2-6 hold a rounded head with two eye holes on row 4; row 0-1 may carry an antenna or
 * ears, rows 7-8 feet or a base. Only the left half is chosen; the right half mirrors it.
 */
export function pixelBot(seed: string): PixelBot {
  const next = random(seed);
  const half = Math.ceil(PIXEL_BOT_SIZE / 2);
  const centre = half - 1;
  const left: boolean[][] = Array.from({ length: PIXEL_BOT_SIZE }, () => Array(half).fill(false));
  const headWidth = 3 + Math.floor(next() * 2); // half-width 3..4 from the centre column
  const top = 2;
  const bottom = 6;
  for (let row = top; row <= bottom; row += 1) {
    const corner = (row === top || row === bottom) && next() < 0.7;
    const width = corner ? headWidth - 1 : headWidth;
    for (let column = centre - width + 1; column <= centre; column += 1) left[row]![column] = true;
  }
  // Eyes: two holes, spaced by the head's width.
  const eyeRow = 4 - (next() < 0.35 ? 1 : 0);
  const eyeColumn = centre - 1 - (headWidth === 4 && next() < 0.5 ? 1 : 0);
  left[eyeRow]![eyeColumn] = false;
  // Top: antenna, ears or nothing.
  const crown = next();
  if (crown < 0.4) {
    left[1]![centre] = true;
    left[0]![centre] = true;
  } else if (crown < 0.75) {
    left[1]![centre - headWidth + 1] = true;
    if (next() < 0.5) left[0]![centre - headWidth + 1] = true;
  }
  // Bottom: two feet, a base, or nothing.
  const base = next();
  if (base < 0.45) {
    left[7]![centre - 1] = true;
    left[8]![centre - 1] = true;
  } else if (base < 0.75) {
    for (let column = centre - headWidth + 2; column <= centre; column += 1)
      left[7]![column] = true;
  }
  // Optional arms beside the head.
  if (next() < 0.4 && centre - headWidth >= 0) left[5]![centre - headWidth] = true;

  const cells = left.map((row) => {
    const mirrored = row.slice(0, PIXEL_BOT_SIZE - half).reverse();
    return [...row, ...mirrored];
  });
  return { cells };
}
