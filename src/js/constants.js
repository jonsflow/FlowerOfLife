// Sacred Geometry Constants and Configuration

export const GENERATION = {
    VESICA: 0,
    SEED: 1,
    EGG: 2,
    FLOWER: 3,
    TREE: 4,
    FOREST: 5,
    COSMOS: 6
};

export const PHASE_COLORS = {
    vesica: '#FFB3B3',
    seed: '#4ECDC4',
    egg: '#45B7D1',
    flower: '#FFD700',
    tree: '#9B59B6',
    forest: '#E67E22',
    cosmos: '#E74C3C'
};

export const PHASE_NAMES = [
    'vesica',
    'seed',
    'egg',
    'flower',
    'tree',
    'forest',
    'cosmos'
];

export const PHASE_DESCRIPTIONS = {
    'vesica': 'Vesica Piscis - The Foundation',
    'seed': 'Seed of Life - The Genesis Pattern',
    'egg': 'Egg of Life - The Second Iteration',
    'flower': 'Flower of Life - The Complete Pattern',
    'tree': 'Tree of Life - Extended Sacred Geometry',
    'forest': 'Forest of Life - Expanded Pattern',
    'cosmos': 'Cosmic Flower - Universal Pattern'
};

export const CANVAS_CONFIG = {
    WIDTH: 1000,
    HEIGHT: 1000,
    INFO_CANVAS_HEIGHT: 120,
    DEFAULT_RADIUS: 50,
    DEFAULT_STROKE_WIDTH: 2,
    ANIMATION_INTERVAL_RECURSIVE: 800,
    ANIMATION_INTERVAL_LEVEL: 400,
    MAX_RECURSION_DEPTH: 10
};

export const RENDERING_CONFIG = {
    alphas: {
        vesica: 0.7,
        seed: 0.8,
        egg: 0.9,
        flower: 1.0,
        tree: 0.8,
        forest: 0.9,
        cosmos: 1.0
    },
    fillOpacity: 0.1
};

// Sacred geometry distance calculations based on mathematical relationships
export const GENERATION_DISTANCES = {
    seed: { exact: 1.0 },                    // 1 × radius
    egg: { exact: Math.sqrt(3) },            // √3 × radius ≈ 1.73
    flower: { exact: 2.0 },                  // 2 × radius
    tree: { exact: Math.sqrt(7) },           // √7 × radius ≈ 2.65
    forest: { exact: 3.0 },                  // 3 × radius
    cosmos: { exact: Math.sqrt(12) }         // √12 × radius ≈ 3.46
};
