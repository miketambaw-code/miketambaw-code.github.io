import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateCardScale,
  calculateCardTopOffset,
  calculateMarqueeOffset,
  calculateRowTranslations,
  calculateMagnetPosition,
  calculateCharProgressRange,
} from './portfolioMath.js';

test('calculateCardScale calculates 3-card stack scales properly', () => {
  // index 0 of 3: 1 - (3 - 1 - 0) * 0.03 = 0.94
  assert.equal(calculateCardScale(3, 0), 0.94);
  // index 1 of 3: 1 - (3 - 1 - 1) * 0.03 = 0.97
  assert.equal(calculateCardScale(3, 1), 0.97);
  // index 2 of 3: 1 - (3 - 1 - 2) * 0.03 = 1.00
  assert.equal(calculateCardScale(3, 2), 1.0);
});

test('calculateCardTopOffset returns index * 28', () => {
  assert.equal(calculateCardTopOffset(0), 0);
  assert.equal(calculateCardTopOffset(1), 28);
  assert.equal(calculateCardTopOffset(2), 56);
});

test('calculateMarqueeOffset and calculateRowTranslations', () => {
  const scrollY = 500;
  const sectionTop = 600;
  const windowHeight = 800;
  // (500 - 600 + 800) * 0.3 = 700 * 0.3 = 210
  const offset = calculateMarqueeOffset(scrollY, sectionTop, windowHeight, 0.3);
  assert.equal(offset, 210);

  const { row1X, row2X } = calculateRowTranslations(offset, 200);
  assert.equal(row1X, 10);
  assert.equal(row2X, -10);
});

test('calculateMagnetPosition inside bounds divided by strength', () => {
  const rect = { left: 100, top: 100, width: 200, height: 200 };
  // Center is at (200, 200)
  // Cursor at (230, 260) -> deltaX = 30, deltaY = 60
  // With strength = 3, x = 10, y = 20
  const inside = calculateMagnetPosition(230, 260, rect, 150, 3);
  assert.equal(inside.active, true);
  assert.equal(inside.x, 10);
  assert.equal(inside.y, 20);

  // Cursor far away outside padding
  const outside = calculateMagnetPosition(900, 900, rect, 150, 3);
  assert.equal(outside.active, false);
  assert.equal(outside.x, 0);
  assert.equal(outside.y, 0);
});

test('calculateCharProgressRange returns valid 0 to 1 partitions', () => {
  const [start0, end0] = calculateCharProgressRange(0, 4);
  assert.equal(start0, 0);
  assert.equal(end0, 0.25);

  const [start3, end3] = calculateCharProgressRange(3, 4);
  assert.equal(start3, 0.75);
  assert.equal(end3, 1);
});
