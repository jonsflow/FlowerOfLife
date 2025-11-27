// Flower of Life Pattern Generator Class

import {
    GENERATION_DISTANCES,
    PHASE_NAMES,
    PHASE_COLORS,
    CANVAS_CONFIG
} from './constants.js';
import {
    findCircleIntersections,
    getSacredTotal,
    getPhaseForGeneration,
    findSacredLevel
} from './math.js';

export class FlowerOfLife {
    constructor(centerX, centerY, radius) {
        this.centerX = centerX;
        this.centerY = centerY;
        this.radius = radius;
        this.circles = [];
        this.colors = PHASE_COLORS;

        // Sacred geometry distance calculations based on mathematical relationships
        this.generationDistances = GENERATION_DISTANCES;

        // Calculate canvas bounds for filtering
        this.canvasSize = CANVAS_CONFIG.WIDTH;
        this.maxDistanceFromCenter = (this.canvasSize / 2) - this.radius - 10; // margin
    }

    /**
     * Check if a circle already exists at this position (with tolerance)
     * @param {number} x - X coordinate
     * @param {number} y - Y coordinate
     * @param {number} tolerance - Distance tolerance for duplicate detection
     * @returns {boolean} True if a circle exists at this position
     */
    circleExists(x, y, tolerance = 5) {
        return this.circles.some(circle =>
            Math.abs(circle.x - x) < tolerance && Math.abs(circle.y - y) < tolerance
        );
    }

    /**
     * Add a circle if it doesn't already exist and is within canvas bounds
     * @param {number} x - X coordinate
     * @param {number} y - Y coordinate
     * @param {string} phase - Phase name
     * @param {number} generation - Generation number
     * @returns {boolean} True if circle was added
     */
    addCircle(x, y, phase, generation = 0) {
        // Check if circle is within canvas bounds (with radius buffer)
        const margin = this.radius + 10;
        if (x < margin || x > (this.canvasSize - margin) ||
            y < margin || y > (this.canvasSize - margin)) {
            console.log(`  Rejected: out of bounds (${Math.round(x)}, ${Math.round(y)})`);
            return false;
        }

        if (!this.circleExists(x, y)) {
            this.circles.push({ x, y, phase, generation });
            console.log(`  Added: (${Math.round(x)}, ${Math.round(y)}) gen ${generation}`);
            return true;
        }
        console.log(`  Rejected: duplicate at (${Math.round(x)}, ${Math.round(y)})`);
        return false;
    }

    /**
     * Generate pattern using pure recursive intersection discovery
     * @returns {Array} Array of circles
     */
    generatePattern() {
        this.circles = [];

        // Start with center circle
        this.addCircle(this.centerX, this.centerY, 'vesica', 0);

        // Start recursive generation
        this.generatePatternRecursive();

        return [...this.circles];
    }

    /**
     * Generate pattern using natural intersection logic, organized by discovery iterations
     * @returns {Array<Array>} Array of levels, each containing circles discovered in that iteration
     */
    generatePatternByLevels() {
        this.circles = [];
        const levels = [];

        // Start with center circle
        this.addCircle(this.centerX, this.centerY, 'vesica', 0);
        levels.push([...this.circles]); // Level 0: just center circle

        // Use iterative version of the recursive intersection logic
        let iterationCount = 0;
        while (iterationCount < CANVAS_CONFIG.MAX_RECURSION_DEPTH) {
            const startingCount = this.circles.length;

            // Base case: only 1 circle, place the natural first ring around it
            if (this.circles.length === 1) {
                for (let i = 0; i < 6; i++) {
                    const angle = i * (Math.PI * 2 / 6);
                    const x = this.centerX + this.radius * Math.cos(angle);
                    const y = this.centerY + this.radius * Math.sin(angle);
                    this.addCircle(x, y, 'seed', 1);
                }
            } else {
                // Find ALL intersections between ALL existing circles
                for (let i = 0; i < this.circles.length; i++) {
                    for (let j = i + 1; j < this.circles.length; j++) {
                        const intersections = findCircleIntersections(
                            this.circles[i].x, this.circles[i].y, this.radius,
                            this.circles[j].x, this.circles[j].y, this.radius
                        );

                        intersections.forEach(point => {
                            // Determine phase based on sacred geometry level progression
                            const generation = findSacredLevel(this.circles.length);
                            const phase = getPhaseForGeneration(generation, PHASE_NAMES);
                            this.addCircle(point.x, point.y, phase, 0);
                        });
                    }
                }
            }

            // If new circles were added this iteration, save them as a level
            if (this.circles.length > startingCount) {
                const newCircles = this.circles.slice(startingCount);
                levels.push(newCircles);
                console.log(`Iteration ${iterationCount + 1}: ${newCircles.length} new circles, total: ${this.circles.length}`);
            }

            // Stop if no new circles were added (natural termination)
            if (this.circles.length === startingCount) {
                break;
            }

            iterationCount++;
        }

        return levels;
    }

    /**
     * Recursive pattern generation through pure intersection discovery
     * @param {number} depth - Current recursion depth
     */
    generatePatternRecursive(depth = 0) {
        // Safety limit to prevent infinite recursion
        if (depth > CANVAS_CONFIG.MAX_RECURSION_DEPTH) {
            console.log('Max recursion depth reached, stopping');
            return;
        }

        const startingCount = this.circles.length;
        console.log(`\n=== Recursive Generation (${startingCount} circles, depth ${depth}) ===`);

        // Base case: only 1 circle, place the natural first ring around it
        if (this.circles.length === 1) {
            console.log('Base case: placing first ring around center');
            for (let i = 0; i < 6; i++) {
                const angle = i * (Math.PI * 2 / 6);
                const x = this.centerX + this.radius * Math.cos(angle);
                const y = this.centerY + this.radius * Math.sin(angle);
                this.addCircle(x, y, 'seed', 1);
            }
            // Recurse to continue the pattern
            this.generatePatternRecursive(depth + 1);
            return;
        }

        // Normal case: try all possible intersections between existing circles
        let added = 0;
        for (let i = 0; i < this.circles.length; i++) {
            for (let j = i + 1; j < this.circles.length; j++) {
                const intersections = findCircleIntersections(
                    this.circles[i].x, this.circles[i].y, this.radius,
                    this.circles[j].x, this.circles[j].y, this.radius
                );

                intersections.forEach(point => {
                    // Determine phase based on sacred geometry level progression
                    const generation = findSacredLevel(this.circles.length);
                    const phase = getPhaseForGeneration(generation, PHASE_NAMES);
                    const wasAdded = this.addCircle(point.x, point.y, phase, 0);
                    if (wasAdded) added++;
                });
            }
        }

        console.log(`Added ${added} new circles, total: ${this.circles.length}`);

        // Recursive call: if we added new circles, explore further
        if (added > 0) {
            this.generatePatternRecursive(depth + 1);
        }
        // Base case: no new circles added, recursion naturally terminates
    }

    /**
     * Get the phase name for a given generation number
     * @param {number} generation - Generation number
     * @returns {string} Phase name
     */
    getPhaseForGeneration(generation) {
        return getPhaseForGeneration(generation, PHASE_NAMES);
    }
}
