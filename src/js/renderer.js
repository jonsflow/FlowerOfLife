// Canvas Rendering Functions

import { PHASE_COLORS, RENDERING_CONFIG, CANVAS_CONFIG } from './constants.js';
import { findSacredLevel, getSacredTotal } from './math.js';

let ctx = null;
let infoCtx = null;
let canvas = null;
let infoCanvas = null;

/**
 * Initialize the renderer with canvas contexts
 * @param {HTMLCanvasElement} mainCanvas - The main drawing canvas
 * @param {HTMLCanvasElement} infoCanvasElement - The info display canvas
 */
export function initializeRenderer(mainCanvas, infoCanvasElement) {
    canvas = mainCanvas;
    infoCanvas = infoCanvasElement;
    ctx = canvas.getContext('2d');
    infoCtx = infoCanvas.getContext('2d');
}

/**
 * Draw the complete pattern
 * @param {Array} circles - Array of circle objects to draw
 * @param {number} strokeWidth - Stroke width for circle outlines
 */
export function draw(circles, strokeWidth = 2) {
    if (!ctx || !canvas) {
        console.error('Renderer not initialized');
        return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background
    const gradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, canvas.width / 2
    );
    gradient.addColorStop(0, 'rgba(0, 0, 17, 0.9)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 1)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw circles grouped by phase for layered effect
    const phases = Object.keys(PHASE_COLORS);
    const alphas = RENDERING_CONFIG.alphas;

    phases.forEach(phase => {
        const phaseCircles = circles.filter(c => c.phase === phase);

        // Draw filled circles with low opacity
        ctx.globalAlpha = alphas[phase] * RENDERING_CONFIG.fillOpacity;
        ctx.fillStyle = PHASE_COLORS[phase];
        phaseCircles.forEach(circle => {
            ctx.beginPath();
            ctx.arc(circle.x, circle.y, CANVAS_CONFIG.DEFAULT_RADIUS, 0, 2 * Math.PI);
            ctx.fill();
        });

        // Draw circle outlines
        ctx.globalAlpha = alphas[phase];
        ctx.strokeStyle = PHASE_COLORS[phase];
        ctx.lineWidth = strokeWidth;
        phaseCircles.forEach(circle => {
            ctx.beginPath();
            ctx.arc(circle.x, circle.y, CANVAS_CONFIG.DEFAULT_RADIUS, 0, 2 * Math.PI);
            ctx.stroke();
        });
    });

    ctx.globalAlpha = 1;

    // Draw center point
    ctx.fillStyle = '#FFD700';
    ctx.shadowColor = '#FFD700';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(canvas.width / 2, canvas.height / 2, 4, 0, 2 * Math.PI);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Draw algorithm info on separate canvas
    drawAlgorithmInfo(circles.length);
}

/**
 * Draw circles progressively (for animation)
 * @param {Array} allCircles - All circles available
 * @param {number} visibleCount - Number of circles to display
 * @param {number} strokeWidth - Stroke width for circle outlines
 * @param {number} radius - Radius of circles
 */
export function drawProgressiveCircles(allCircles, visibleCount, strokeWidth = 2, radius = 50) {
    if (!ctx || !canvas) {
        console.error('Renderer not initialized');
        return;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw background
    const gradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, canvas.width / 2
    );
    gradient.addColorStop(0, 'rgba(0, 0, 17, 0.9)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 1)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Only draw up to visibleCount circles
    const visibleCircles = allCircles.slice(0, visibleCount);

    // Draw circles grouped by phase for layered effect
    const phases = Object.keys(PHASE_COLORS);
    const alphas = RENDERING_CONFIG.alphas;

    phases.forEach(phase => {
        const phaseCircles = visibleCircles.filter(c => c.phase === phase);

        // Draw filled circles with low opacity
        ctx.globalAlpha = alphas[phase] * RENDERING_CONFIG.fillOpacity;
        ctx.fillStyle = PHASE_COLORS[phase];
        phaseCircles.forEach(circle => {
            ctx.beginPath();
            ctx.arc(circle.x, circle.y, radius, 0, 2 * Math.PI);
            ctx.fill();
        });

        // Draw circle outlines
        ctx.globalAlpha = alphas[phase];
        ctx.strokeStyle = PHASE_COLORS[phase];
        ctx.lineWidth = strokeWidth;
        phaseCircles.forEach(circle => {
            ctx.beginPath();
            ctx.arc(circle.x, circle.y, radius, 0, 2 * Math.PI);
            ctx.stroke();
        });
    });

    ctx.globalAlpha = 1;

    // Draw center point
    ctx.fillStyle = '#FFD700';
    ctx.shadowColor = '#FFD700';
    ctx.shadowBlur = 10;
    ctx.beginPath();
    ctx.arc(canvas.width / 2, canvas.height / 2, 4, 0, 2 * Math.PI);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Draw algorithm info on separate canvas
    drawAlgorithmInfo(visibleCircles.length);
}

/**
 * Draw algorithm information on the info canvas
 * @param {number} circleCount - Current number of circles
 */
export function drawAlgorithmInfo(circleCount) {
    if (!infoCtx || !infoCanvas) {
        console.error('Info canvas not initialized');
        return;
    }

    infoCtx.clearRect(0, 0, infoCanvas.width, infoCanvas.height);

    // Calculate the current level based on circle count
    const level = findSacredLevel(circleCount);
    const computedTotal = getSacredTotal(level);

    // Calculate individual components for display
    const nSquared = level * level;
    const threeNSquared = 3 * nSquared;
    const threeN = 3 * level;

    // Set up text styling
    infoCtx.fillStyle = '#FFD700';
    infoCtx.font = 'bold 14px Arial';

    // Show algebraic formula with actual computed values
    const algebraicFormula = `Level ${level}: 3n² + 3n + 1`;
    const substitutedFormula = `= 3(${level}²) + 3(${level}) + 1`;
    const computedValues = `= ${threeNSquared} + ${threeN} + 1 = ${computedTotal}`;
    const currentCount = `Current: ${circleCount} circles`;

    infoCtx.fillText(algebraicFormula, 20, 25);
    infoCtx.fillText(substitutedFormula, 20, 42);
    infoCtx.fillText(computedValues, 20, 59);
    infoCtx.font = 'bold 16px Arial';
    infoCtx.fillText(currentCount, 20, 82);
}

/**
 * Resize canvases based on viewport
 * @param {HTMLCanvasElement} mainCanvas - The main canvas element
 * @param {HTMLCanvasElement} infoCanvasElement - The info canvas element
 */
export function resizeCanvases(mainCanvas, infoCanvasElement) {
    const viewportHeight = window.innerHeight;
    const viewportWidth = window.innerWidth;

    // Calculate available space (subtract header, controls, margins)
    const headerHeight = 120; // approximate header + controls height
    const infoCanvasHeight = 80; // info canvas display height
    const margins = 60; // container margins and padding

    const availableHeight = viewportHeight - headerHeight - infoCanvasHeight - margins;
    const availableWidth = Math.min(viewportWidth - 40, CANVAS_CONFIG.WIDTH); // max width with margins

    // Use the smaller dimension to keep it square, with some safety margin
    const canvasSize = Math.min(availableHeight, availableWidth) * 0.9;
    const infoWidth = canvasSize;
    const infoHeight = (CANVAS_CONFIG.INFO_CANVAS_HEIGHT / CANVAS_CONFIG.WIDTH) * canvasSize; // maintain aspect ratio

    // Apply sizes
    mainCanvas.style.width = canvasSize + 'px';
    mainCanvas.style.height = canvasSize + 'px';
    infoCanvasElement.style.width = infoWidth + 'px';
    infoCanvasElement.style.height = infoHeight + 'px';
}
