/**
 * Mathematical calculations and pure helper functions for portfolio interactions
 */

export interface RectLike {
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * Calculates the target scale for sticky project cards
 * Formula: targetScale = 1 - (totalCards - 1 - index) * 0.03
 */
export function calculateCardScale(totalCards: number, index: number): number {
  if (totalCards <= 0) return 1;
  const factor = 0.03;
  return Number((1 - (totalCards - 1 - index) * factor).toFixed(4));
}

/**
 * Calculates top offset for sticky cards stacking
 */
export function calculateCardTopOffset(index: number): number {
  return index * 28;
}

/**
 * Calculates horizontal scroll offset for marquee rows
 * offset = (scrollY - sectionTop + windowHeight) * factor
 */
export function calculateMarqueeOffset(
  scrollY: number,
  sectionTop: number,
  windowHeight: number,
  factor = 0.3
): number {
  return (scrollY - sectionTop + windowHeight) * factor;
}

/**
 * Calculates Row 1 and Row 2 translateX values based on marquee offset
 */
export function calculateRowTranslations(offset: number, baseShift = 200): { row1X: number; row2X: number } {
  return {
    row1X: offset - baseShift,
    row2X: -(offset - baseShift),
  };
}

/**
 * Calculates mouse-following magnet position
 * Activates when cursor is within padding distance of element bounds
 */
export function calculateMagnetPosition(
  clientX: number,
  clientY: number,
  rect: RectLike,
  padding = 150,
  strength = 3
): { x: number; y: number; active: boolean } {
  const minX = rect.left - padding;
  const maxX = rect.left + rect.width + padding;
  const minY = rect.top - padding;
  const maxY = rect.top + rect.height + padding;

  const isInside =
    clientX >= minX && clientX <= maxX && clientY >= minY && clientY <= maxY;

  if (!isInside) {
    return { x: 0, y: 0, active: false };
  }

  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;

  const deltaX = clientX - centerX;
  const deltaY = clientY - centerY;

  return {
    x: deltaX / strength,
    y: deltaY / strength,
    active: true,
  };
}

/**
 * Calculates the scroll progress threshold window [start, end] for a specific character
 */
export function calculateCharProgressRange(charIndex: number, totalChars: number): [number, number] {
  if (totalChars <= 0) return [0, 1];
  const start = charIndex / totalChars;
  const end = Math.min(1, (charIndex + 1) / totalChars);
  return [start, end];
}
