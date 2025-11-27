// Mathematical Utilities for Sacred Geometry

/**
 * Calculate the sacred geometry cumulative total for a given level
 * Level n has: n=0 → 1 circle, n≥1 → 6n circles
 * Cumulative total = 1 + 6(1+2+3+...+n) = 1 + 6×(n(n+1)/2) = 3n² + 3n + 1
 * @param {number} n - The level number
 * @returns {number} The cumulative total circles through level n
 */
export function getSacredTotal(n) {
    return (3 * (n * n)) + (3 * n) + 1;
}

/**
 * Map a generation number to a phase name
 * @param {number} generation - The generation number
 * @param {Array<string>} phaseNames - Array of phase names to cycle through
 * @returns {string} The phase name
 */
export function getPhaseForGeneration(generation, phaseNames) {
    return phaseNames[generation % phaseNames.length];
}

/**
 * Calculate which sacred geometry level a circle count belongs to
 * @param {number} circleCount - The current number of circles
 * @returns {number} The sacred geometry level
 */
export function findSacredLevel(circleCount) {
    for (let level = 0; level <= 20; level++) {
        if (circleCount <= getSacredTotal(level)) {
            return level;
        }
    }
    return 20; // Maximum level
}

/**
 * Find the intersection points between two circles
 * Given two circles with centers (x1,y1) and (x2,y2), both with radius r,
 * their intersection points are calculated using the formula:
 * d = √[(x₂-x₁)² + (y₂-y₁)²]
 *
 * @param {number} x1 - X coordinate of circle 1 center
 * @param {number} y1 - Y coordinate of circle 1 center
 * @param {number} r1 - Radius of circle 1
 * @param {number} x2 - X coordinate of circle 2 center
 * @param {number} y2 - Y coordinate of circle 2 center
 * @param {number} r2 - Radius of circle 2
 * @returns {Array<{x: number, y: number}>} Array of intersection points (0, 1, or 2 points)
 */
export function findCircleIntersections(x1, y1, r1, x2, y2, r2) {
    const d = Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));

    // Check if circles intersect
    if (d > r1 + r2 || d < Math.abs(r1 - r2) || d === 0) {
        return [];
    }

    const a = (Math.pow(r1, 2) - Math.pow(r2, 2) + Math.pow(d, 2)) / (2 * d);
    const h = Math.sqrt(Math.pow(r1, 2) - Math.pow(a, 2));

    const px = x1 + a * (x2 - x1) / d;
    const py = y1 + a * (y2 - y1) / d;

    const intersection1 = {
        x: px + h * (y2 - y1) / d,
        y: py - h * (x2 - x1) / d
    };

    const intersection2 = {
        x: px - h * (y2 - y1) / d,
        y: py + h * (x2 - x1) / d
    };

    return [intersection1, intersection2];
}

/**
 * Calculate distance between two points
 * @param {number} x1 - X coordinate of point 1
 * @param {number} y1 - Y coordinate of point 1
 * @param {number} x2 - X coordinate of point 2
 * @param {number} y2 - Y coordinate of point 2
 * @returns {number} The distance between the two points
 */
export function distance(x1, y1, x2, y2) {
    return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
}
