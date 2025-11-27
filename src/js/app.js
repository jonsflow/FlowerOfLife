// Application Initialization and Event Handlers

import { PHASE_NAMES, CANVAS_CONFIG } from './constants.js';
import { initializeRenderer, resizeCanvases, draw } from './renderer.js';
import {
    initializeAnimation,
    getFlower,
    startAnimation,
    stopAnimation,
    restartAnimation
} from './animation.js';

// Global application state
let appState = {
    strokeWidth: CANVAS_CONFIG.DEFAULT_STROKE_WIDTH,
    radius: CANVAS_CONFIG.DEFAULT_RADIUS
};

/**
 * Initialize the application
 */
export function initialize() {
    const canvas = document.getElementById('canvas');
    const infoCanvas = document.getElementById('infoCanvas');

    // Validate that canvases exist
    if (!canvas || !infoCanvas) {
        console.error('Canvas elements not found');
        return;
    }

    // Initialize renderer
    initializeRenderer(canvas, infoCanvas);

    // Initialize animation system
    initializeAnimation(canvas.width / 2, canvas.height / 2, appState.radius);

    // Set up event listeners
    setupEventListeners();

    // Resize canvases for responsive design
    resizeCanvases(canvas, infoCanvas);

    // Start animation after a short delay
    setTimeout(() => {
        animateConstruction();
    }, 1000);
}

/**
 * Set up all event listeners
 */
function setupEventListeners() {
    const canvas = document.getElementById('canvas');
    const infoCanvas = document.getElementById('infoCanvas');

    // Window resize event
    window.addEventListener('resize', () => {
        resizeCanvases(canvas, infoCanvas);
        const flower = getFlower();
        if (!animationInterval && flower && flower.circles.length > 0) {
            draw(flower.circles, appState.strokeWidth);
        }
    });

    // Animation mode change
    document.querySelectorAll('input[name="animationMode"]').forEach(radio => {
        radio.addEventListener('change', () => {
            animateConstruction();
        });
    });

    // Animation control buttons
    const restartBtn = document.querySelector('button[onclick="restartAnimation()"]');
    const stopBtn = document.querySelector('button[onclick="stopAnimation()"]');

    if (restartBtn) {
        restartBtn.addEventListener('click', () => {
            const canvas = document.getElementById('canvas');
            const mode = document.querySelector('input[name="animationMode"]:checked').value;
            restartAnimation(
                canvas.width / 2,
                canvas.height / 2,
                appState.radius,
                mode,
                appState.strokeWidth,
                PHASE_NAMES
            );
        });
    }

    if (stopBtn) {
        stopBtn.addEventListener('click', () => {
            stopAnimation();
        });
    }
}

/**
 * Start animation with current settings
 */
function animateConstruction() {
    const canvas = document.getElementById('canvas');
    const mode = document.querySelector('input[name="animationMode"]:checked').value;

    startAnimation(mode, appState.strokeWidth, PHASE_NAMES);
}

/**
 * Update application state
 * @param {string} key - State key to update
 * @param {*} value - New value
 */
export function updateAppState(key, value) {
    appState[key] = value;
}

/**
 * Get application state
 * @returns {Object} Current application state
 */
export function getAppState() {
    return { ...appState };
}

// Make global functions available for inline onclick handlers
window.restartAnimation = () => {
    const canvas = document.getElementById('canvas');
    const mode = document.querySelector('input[name="animationMode"]:checked').value;
    restartAnimation(
        canvas.width / 2,
        canvas.height / 2,
        appState.radius,
        mode,
        appState.strokeWidth,
        PHASE_NAMES
    );
};

window.stopAnimation = () => {
    stopAnimation();
};

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize);
} else {
    initialize();
}
