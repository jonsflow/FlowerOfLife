// Animation Control and Timing

import { CANVAS_CONFIG, PHASE_DESCRIPTIONS } from './constants.js';
import { getSacredTotal, findSacredLevel, getPhaseForGeneration } from './math.js';
import { draw, drawProgressiveCircles } from './renderer.js';
import { FlowerOfLife } from './FlowerOfLife.js';

let flower = null;
let animationInterval = null;

/**
 * Initialize the animation system
 * @param {number} centerX - X coordinate for pattern center
 * @param {number} centerY - Y coordinate for pattern center
 * @param {number} radius - Circle radius
 */
export function initializeAnimation(centerX, centerY, radius) {
    flower = new FlowerOfLife(centerX, centerY, radius);
}

/**
 * Get the current flower instance
 * @returns {FlowerOfLife} The flower instance
 */
export function getFlower() {
    return flower;
}

/**
 * Stop any running animation
 */
export function stopAnimation() {
    if (animationInterval) {
        clearInterval(animationInterval);
        animationInterval = null;
        console.log('Animation stopped manually');
    }
}

/**
 * Update the phase indicator display
 * @param {string} phase - Phase name
 * @param {number} level - Sacred geometry level
 * @param {Array<string>} phaseNames - Array of phase names
 */
export function updatePhaseIndicator(phase, level, phaseNames) {
    const baseName = PHASE_DESCRIPTIONS[phase] || phase;
    const cycle = Math.floor(level / phaseNames.length) + 1;
    const displayText = cycle === 1 ? baseName : `${baseName} (Cycle ${cycle})`;

    const indicator = document.getElementById('currentPhase');
    if (indicator) {
        indicator.textContent = displayText;
    }
}

/**
 * Animate pattern construction recursively
 * @param {number} strokeWidth - Stroke width for circle outlines
 * @param {Array<string>} phaseNames - Array of phase names
 */
export function animateRecursive(strokeWidth, phaseNames) {
    // Generate all circles using recursive method
    flower.generatePattern();

    let currentCircleIndex = 0;

    animationInterval = setInterval(() => {
        const currentCircles = flower.circles;

        if (currentCircleIndex >= currentCircles.length) {
            clearInterval(animationInterval);
            return;
        }

        currentCircleIndex++;

        // Calculate current level and phase
        const currentLevel = findSacredLevel(currentCircleIndex);
        const currentPhase = getPhaseForGeneration(currentLevel, phaseNames);

        updatePhaseIndicator(currentPhase, currentLevel, phaseNames);
        drawProgressiveCircles(currentCircles, currentCircleIndex, strokeWidth, CANVAS_CONFIG.DEFAULT_RADIUS);
    }, CANVAS_CONFIG.ANIMATION_INTERVAL_RECURSIVE);
}

/**
 * Animate pattern construction level by level
 * @param {number} strokeWidth - Stroke width for circle outlines
 * @param {Array<string>} phaseNames - Array of phase names
 */
export function animateLevelByLevel(strokeWidth, phaseNames) {
    // Generate pattern organized by levels
    const levels = flower.generatePatternByLevels();

    let currentLevel = 0;
    let currentCircleInLevel = 0;
    let totalCirclesShown = 0;

    animationInterval = setInterval(() => {
        if (currentLevel >= levels.length) {
            clearInterval(animationInterval);
            return;
        }

        const level = levels[currentLevel];

        if (currentCircleInLevel >= level.length) {
            // Move to next level
            currentLevel++;
            currentCircleInLevel = 0;
            return;
        }

        currentCircleInLevel++;
        totalCirclesShown++;

        // Calculate current level and phase
        const displayLevel = findSacredLevel(totalCirclesShown);
        const currentPhase = getPhaseForGeneration(displayLevel, phaseNames);

        updatePhaseIndicator(currentPhase, displayLevel, phaseNames);

        // Create array of circles to show (all previous levels + current partial level)
        const circlesToShow = [];
        for (let i = 0; i < currentLevel; i++) {
            circlesToShow.push(...levels[i]);
        }
        circlesToShow.push(...level.slice(0, currentCircleInLevel));

        draw(circlesToShow, strokeWidth);
    }, CANVAS_CONFIG.ANIMATION_INTERVAL_LEVEL);
}

/**
 * Start animation with specified mode
 * @param {string} mode - Animation mode: 'recursive' or 'level'
 * @param {number} strokeWidth - Stroke width for circle outlines
 * @param {Array<string>} phaseNames - Array of phase names
 */
export function startAnimation(mode, strokeWidth, phaseNames) {
    if (!flower) {
        console.error('Animation system not initialized');
        return;
    }

    if (mode === 'recursive') {
        animateRecursive(strokeWidth, phaseNames);
    } else {
        animateLevelByLevel(strokeWidth, phaseNames);
    }
}

/**
 * Restart animation with current settings
 * @param {number} centerX - X coordinate for pattern center
 * @param {number} centerY - Y coordinate for pattern center
 * @param {number} radius - Circle radius
 * @param {string} mode - Animation mode
 * @param {number} strokeWidth - Stroke width
 * @param {Array<string>} phaseNames - Array of phase names
 */
export function restartAnimation(centerX, centerY, radius, mode, strokeWidth, phaseNames) {
    stopAnimation();
    flower = new FlowerOfLife(centerX, centerY, radius);
    startAnimation(mode, strokeWidth, phaseNames);
}
