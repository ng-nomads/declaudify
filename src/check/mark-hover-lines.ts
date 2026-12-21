/** Marks the lines that are inside a block whose selector has :hover (simple brace-depth tracking). */
export function markHoverLines(lines: string[]): boolean[] {
  let depth = 0;
  let hoverDepth = 0;
  return lines.map((line) => {
    const opensHover = hoverDepth === 0 && line.includes(':hover');
    const inside = hoverDepth > 0 || opensHover;
    for (const char of line) {
      if (char === '{') {
        depth += 1;
        if (opensHover && hoverDepth === 0) hoverDepth = depth;
      } else if (char === '}') {
        if (depth === hoverDepth) hoverDepth = 0;
        depth -= 1;
      }
    }
    return inside;
  });
}
