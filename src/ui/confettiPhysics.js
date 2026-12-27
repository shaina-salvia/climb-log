// The pieces of confetti as plain numbers: where each one is and how it moves.
// Nothing here knows about the page or the canvas, that is confetti.js.
// Distances are in pixels, times in seconds, angles in radians, and y grows downwards.

const PIECES_PER_BURST = 50;

// Every piece draws its own number from each [lowest, highest] range, so no two are alike.
const WIDTH = [8, 14];
const HEIGHT = [5, 9];
const UP_SPEED = [700, 1600];
const SIDE_SPEED = [-300, 300];
const DRAG = [3, 4.5]; // how hard the air brakes it
const SWAY_WIDTH = [8, 24];
const SWAY_SPEED = [2, 4];
const FLIP_SPEED = [3, 8];
const SPIN_SPEED = [-2, 2];
const TILT = [-0.6, 0.6];
const REST_TIME = [2, 4];
const ANY_ANGLE = [0, 2 * Math.PI];

const GRAVITY = 650;
const SHRINK_TIME = 0.4;
const SETTLE_SPEED = 12;

const BUTTON_CHANCE = 0.15; // most pieces fall past in front of the button
const MAX_ON_BUTTON = 12;

// A lying piece is seen almost from the side. It turns this far from exactly edge-on.
const FLAT_ANGLE = 0.4;
// The labels of the tab bar end 12 px above the edge of the window, so the heap stays below that.
const HEAP_HEIGHT = 11;

function between([lowest, highest]) {
    return lowest + Math.random() * (highest - lowest);
}

// button and floor are both edges to land on: { left, right, top }
export function makePieces(button, floor) {
    return Array.from({ length: PIECES_PER_BURST }, () => makePiece(button, floor));
}

function makePiece(button, floor) {
    const width = between(WIDTH);
    const height = between(HEIGHT);
    const reach = Math.hypot(width, height) / 2; // from its middle to a corner
    const halfThickness = reach * Math.sin(FLAT_ANGLE); // half of what shows when it lies

    return {
        width,
        height,
        reach,
        x: between([button.left, button.right]),
        // a phone keyboard can hide the button, then the pieces start where the visible part ends
        y: Math.min((button.top + button.bottom) / 2, floor.top),
        vx: between(SIDE_SPEED),
        vy: -between(UP_SPEED),
        drag: between(DRAG),
        sway: between(ANY_ANGLE),
        swaySpeed: between(SWAY_SPEED),
        swayWidth: between(SWAY_WIDTH),
        flip: between(ANY_ANGLE), // turning over, the back shows in between
        flipSpeed: between(FLIP_SPEED),
        spin: between(ANY_ANGLE), // turning like a wheel
        spinSpeed: between(SPIN_SPEED),
        tilt: between(TILT), // how slanted the line is that it turns over
        canLandOnButton: Math.random() < BUTTON_CHANCE,
        aboveButton: false,
        restingOn: null, // null in the air, then "button" or "floor"
        place: 0, // where it lies: 0 is the left end of the edge, 1 the right end
        buttonLift: halfThickness,
        // squaring a number below 1 makes it smaller, so more pieces lie low in the heap than high
        heapLift: halfThickness + Math.random() ** 2 * (HEAP_HEIGHT - 2 * halfThickness),
        restLeft: between(REST_TIME),
    };
}

// Moves the pieces of one button forward by dt seconds and returns those that are still there.
// button is null when it has left the page.
export function stepPieces(pieces, dt, button, floor) {
    for (const piece of pieces) {
        if (piece.restingOn === "button" && !button) piece.restingOn = null;

        if (piece.restingOn) {
            settle(piece, dt);
        } else {
            fly(piece, dt);
            stayInside(piece, floor);
            land(piece, pieces, button, floor);
        }

        if (piece.restingOn === "button") lieOn(piece, button, piece.buttonLift);
        if (piece.restingOn === "floor") lieOn(piece, floor, piece.heapLift);
    }
    return pieces.filter((piece) => piece.restLeft > 0);
}

// How big to draw it: 1 is full size, and at the end of its rest it quickly goes down to 0.
export function shownScale(piece) {
    return Math.min(1, piece.restLeft / SHRINK_TIME);
}

function fly(piece, dt) {
    // Math.exp gives the same slowdown for one long step as for two short ones,
    // so the pieces move alike on a 60 Hz and on a 120 Hz screen.
    const kept = Math.exp(-piece.drag * dt);
    const fallSpeed = GRAVITY / piece.drag; // here the air holds against the weight
    const vx = piece.vx * kept;
    const vy = fallSpeed + (piece.vy - fallSpeed) * kept;
    const sway = piece.sway + piece.swaySpeed * dt;

    piece.x += ((piece.vx + vx) / 2) * dt;
    piece.x += (Math.sin(sway) - Math.sin(piece.sway)) * piece.swayWidth;
    piece.y += ((piece.vy + vy) / 2) * dt;
    piece.vx = vx;
    piece.vy = vy;
    piece.sway = sway;
    piece.flip += piece.flipSpeed * dt;
    piece.spin += piece.spinSpeed * dt;
}

// The sides of the window are walls, otherwise pieces would land where nobody sees them.
function stayInside(piece, floor) {
    const x = Math.min(Math.max(piece.x, floor.left + piece.reach), floor.right - piece.reach);
    if (x === piece.x) return;

    const inward = Math.sign(x - piece.x);
    piece.vx = inward * Math.abs(piece.vx);
    piece.x = x;
}

function land(piece, pieces, button, floor) {
    // The button moves when the page scrolls. So we do not ask "is the piece at the edge?" but
    // "was it above the edge a frame ago, and is it below now?", each time with the edge of that
    // moment. A fast piece cannot slip through, and one from below or the side is not caught.
    const wasAbove = piece.aboveButton;
    piece.aboveButton = button !== null && piece.y < button.top - piece.buttonLift;

    if (piece.vy <= 0) return; // still on its way up

    const crossed = button !== null && wasAbove && !piece.aboveButton;
    if (crossed && isOver(piece, button) && piece.canLandOnButton && hasRoom(pieces)) {
        rest(piece, "button", button);
    } else if (piece.y >= floor.top - piece.heapLift) {
        rest(piece, "floor", floor);
    }
}

function isOver(piece, edge) {
    return piece.x >= edge.left && piece.x <= edge.right;
}

function hasRoom(pieces) {
    return pieces.filter((piece) => piece.restingOn === "button").length < MAX_ON_BUTTON;
}

function rest(piece, name, edge) {
    piece.restingOn = name;
    piece.place = (piece.x - edge.left) / (edge.right - edge.left);
    piece.vx = 0;
    piece.vy = 0;
}

// Its place is a share of the edge, so it goes along when the edge moves or gets wider.
function lieOn(piece, edge, lift) {
    piece.x = edge.left + piece.place * (edge.right - edge.left);
    piece.y = edge.top - lift;
}

// A piece that has just landed finishes its turn and ends up lying flat.
function settle(piece, dt) {
    const halfTurns = Math.floor(piece.flip / Math.PI);
    const flatFlip = (halfTurns + 0.5) * Math.PI + FLAT_ANGLE;
    const share = 1 - Math.exp(-SETTLE_SPEED * dt);

    piece.flip += (flatFlip - piece.flip) * share;
    piece.tilt -= piece.tilt * share;
    piece.restLeft -= dt;
}
