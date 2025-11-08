# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a simple HTML/CSS/JavaScript prototype for animating geometric objects of sacred geometry, specifically focusing on the Flower of Life pattern. The entire application is contained in a single HTML file (`flower_of_life.html`) with embedded CSS and JavaScript.

## Architecture

### Single-File Structure
- **flower_of_life.html**: Complete application containing HTML structure, CSS styling, and JavaScript logic
- No build system, package.json, or external dependencies
- Pure vanilla JavaScript with HTML5 Canvas for rendering

### Core Components

#### FlowerOfLife Class (`flower_of_life.html:282-507`)
- Main class for generating sacred geometry patterns
- Implements recursive circle placement algorithms
- Handles four construction phases: Vesica Piscis, Seed of Life, Egg of Life, and complete Flower of Life
- Key methods:
  - `createVesicaPiscis()`: Generates 2-circle foundation
  - `createSeedOfLife()`: Uses recursive placement for 7-circle pattern
  - `createEggOfLife()`: Extends to 13 circles using intersection calculations
  - `createFlowerOfLife()`: Complete 19-circle pattern
  - `findCircleIntersections()`: Mathematical function for circle intersection points

#### Pattern Generation Algorithm
The application follows authentic sacred geometry construction:
1. **Vesica Piscis**: Two overlapping circles
2. **Seed of Life**: Central circle + 6 surrounding circles (recursive placement)
3. **Egg of Life**: Adds circles at intersection points of outer Seed circles
4. **Flower of Life**: Final 6 circles complete the 19-circle pattern

#### Interactive Controls (`flower_of_life.html:180-205`)
- Phase selection dropdown
- Radius and stroke width sliders with synchronized number inputs
- Animation and redraw buttons
- Real-time pattern updates

## Development Commands

### Running the Application
```bash
# Open directly in browser
open flower_of_life.html

# Or serve via simple HTTP server
python -m http.server 8000
# Then navigate to http://localhost:8000/flower_of_life.html
```

### No Build Process
This is a static HTML file with no build, test, or lint commands. Changes can be made directly to the HTML file and viewed by refreshing the browser.

## Key Mathematical Concepts

### Sacred Geometry Principles
- All circles have identical radius
- Circle centers lie exactly on circumferences of other circles
- Six-fold hexagonal symmetry throughout
- Authentic construction following ancient temple methods

### Recursive Pattern Logic
The `recursivePlaceAround()` function (`flower_of_life.html:339-351`) demonstrates the recursive nature of sacred geometry, placing circles in decreasing count around center points.

### Intersection Mathematics
Circle intersection calculations use standard geometric formulas to find precise placement points for subsequent generations of circles.

## Visual Design System

### Color Scheme
- **Vesica**: #FF6B6B (coral red)
- **Seed**: #4ECDC4 (teal)  
- **Egg**: #45B7D1 (blue)
- **Flower**: #FFD700 (gold)
- **Background**: Dark gradient with gold accents

### Canvas Rendering
- 800x800 pixel canvas with radial background gradient
- Layered rendering by phase for visual depth
- Semi-transparent fills with solid stroke outlines
- Real-time circle count display

## Modification Guidelines

When extending this prototype:
- Maintain the authentic sacred geometry proportions
- Preserve the recursive construction algorithms
- Follow the existing color phase system for new geometric patterns
- Use the established mathematical precision for circle placement calculations
- Feel free to refactor into separate HTML, CSS, and JavaScript files as the project grows

## Critical Implementation Rule

**NEVER use hardcoded radius scaling values** such as `this.radius * 1.5`, `this.radius * 0.2`, `distFromCenter > this.radius * 2.8`, etc. 

The recursive intersection algorithm works through pure geometric relationships without arbitrary distance constraints. Any filtering should rely on:
- Canvas boundary checking (preventing off-screen circles)
- Duplicate prevention (avoiding overlapping circles)
- Natural geometric intersection logic

Hardcoded distance thresholds break the authentic sacred geometry emergence and should be avoided entirely. Let the mathematical relationships determine the pattern naturally.

## Development History

### 2025-07-24 - Enhanced Phase-Based Sacred Geometry Implementation

**Recursive Sacred Geometry Algorithm Completed:**
- Pure intersection discovery using `findCircleIntersections()` mathematical formula
- Base case: Single center circle triggers placement of 6-circle hexagonal ring using trigonometry
- Recursive case: Finds ALL intersections between ALL existing circles, attempts to place circles at each intersection point
- Natural termination when no new valid intersections exist (filtered only by canvas bounds and duplicate prevention)
- Safety limit: Maximum 10 recursive depth levels
- Generates 60+ circles in authentic sacred geometry patterns extending far beyond traditional 19-circle Flower of Life

**Dual Animation System:**
1. **Recursive Discovery Mode**: Shows circles as they're discovered by the recursive algorithm (mixed levels, organic emergence)
2. **Level-by-Level Mode**: Uses same intersection logic but organizes results by discovery iterations, animating complete levels sequentially

**Authentic Phase-Based Coloring System:**
- **Geometric Ring Structure**: Level 0 = 1 circle, Level n≥1 = 6n circles per ring
- **Mathematical Formula**: Cumulative totals calculated via `getSacredTotal(n) = 3n² + 3n + 1`
- **Phase Progression**: Vesica (1) → Seed (7) → Egg (19) → Flower (37) → Tree (61) → Forest (91) → Cosmos (127)
- **Consistent Coloring**: All circles discovered within the same geometric level share the same phase color
- **No Arbitrary Cycling**: Eliminated 7-circle color cycling in favor of authentic geometric level boundaries

**Color Scheme:**
- **Vesica**: #FFB3B3 (light pink) - 1 circle
- **Seed**: #4ECDC4 (teal) - 6 circles  
- **Egg**: #45B7D1 (blue) - 12 circles
- **Flower**: #FFD700 (gold) - 18 circles
- **Tree**: #9B59B6 (purple) - 24 circles
- **Forest**: #E67E22 (orange) - 30 circles
- **Cosmos**: #E74C3C (red) - 36 circles

**Key Architectural Decisions:**
- Single HTML file with embedded CSS/JavaScript (easily refactorable to multi-file)
- No external dependencies - pure vanilla JavaScript with HTML5 Canvas
- Mathematical precision using authentic circle intersection formulas and algebraic phase boundaries
- No artificial generation limits - patterns grow until geometric constraints naturally prevent expansion
- Canvas: 1000×1000px to accommodate extended patterns

**Current State:** Fully functional recursive sacred geometry generator with authentic phase-based coloring, dual animation modes, and mathematically-derived level boundaries that respect the geometric ring structure while maintaining visual coherence.

## Next Development Steps

### Linear Sacred Geometry Patterns
Future enhancements should explore linear geometric patterns while maintaining the same mathematical rigor:

1. **Vesica Piscis Chains**: Linear sequences of overlapping circles forming continuous vesica piscis patterns
2. **Fibonacci Spirals**: Golden ratio-based spiral constructions using circle intersections
3. **Hexagonal Tessellations**: Infinite hexagonal grid patterns extending the 6-fold symmetry
4. **Linear Seed Progressions**: Horizontal/vertical chains of Seed of Life patterns
5. **Sacred Grid Systems**: Orthogonal arrangements combining circular and linear elements

**Implementation Guidelines for Linear Patterns:**
- Maintain pure intersection-based construction (no hardcoded distances)
- Use algebraic formulas for pattern boundaries and phase transitions
- Preserve the authentic color phase system for visual consistency
- Allow infinite expansion within canvas bounds
- Document mathematical relationships and geometric principles