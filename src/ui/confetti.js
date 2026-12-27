// Paper confetti that bursts out of a button. This file is the visible half: the canvas, the
// colours and the frame loop. How the pieces move is in confettiPhysics.js.
//
// It is not a React component on purpose. The pieces change on every frame, which would make
// React re-render all the time, and they have to outlive the form when you switch pages.
import { makePieces, shownScale, stepPieces } from "./confettiPhysics.js";

const COLOR_NAMES = ["--accent", "--flash", "--top", "--try"];
const BACK_SHADE = "rgb(0 0 0 / 0.25)";
const LONGEST_STEP = 0.05; // seconds

const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const piecesByButton = new Map(); // each button with the pieces that came out of it
let canvas = null; // only on the page while there are pieces
let lastTime = null;

export function burstConfetti(button) {
    if (lessMotion.matches) return;

    if (!canvas) {
        canvas = addCanvas();
        requestAnimationFrame(showFrame);
    }
    const newPieces = makePieces(button.getBoundingClientRect(), readFloor());
    paint(newPieces);
    piecesByButton.set(button, [...(piecesByButton.get(button) ?? []), ...newPieces]);
}

function addCanvas() {
    const element = document.createElement("canvas");
    element.setAttribute("aria-hidden", "true"); // screen readers skip it
    // pointer-events: none lets every tap go through to the page below
    element.style.cssText =
        "position: fixed; inset: 0; width: 100%; height: 100%; z-index: 9999; pointer-events: none;";
    document.body.append(element);
    return element;
}

// The colours come from index.css, so they are right in dark mode too.
function paint(pieces) {
    const style = getComputedStyle(document.documentElement);
    const colors = COLOR_NAMES.map((name) => style.getPropertyValue(name));

    for (const piece of pieces) {
        piece.color = colors[Math.floor(Math.random() * colors.length)];
    }
}

function showFrame(time) {
    lastTime ??= time; // the first frame has nothing to compare with
    // After a while in a background tab the gap is huge. A cap keeps the pieces from jumping.
    const dt = Math.min((time - lastTime) / 1000, LONGEST_STEP);
    lastTime = time;

    if (lessMotion.matches) piecesByButton.clear();
    movePieces(dt);

    if (piecesByButton.size === 0) {
        // no pieces left: take the canvas away and do not ask for another frame
        canvas.remove();
        canvas = null;
        lastTime = null;
        return;
    }
    drawPieces();
    requestAnimationFrame(showFrame);
}

// The button and the floor are measured on every frame, because scrolling, turning the phone
// or opening its keyboard moves them.
function movePieces(dt) {
    const floor = readFloor();

    for (const [button, pieces] of piecesByButton) {
        const remaining = stepPieces(pieces, dt, readButton(button), floor);
        if (remaining.length > 0) {
            piecesByButton.set(button, remaining);
        } else {
            piecesByButton.delete(button);
        }
    }
}

function readButton(button) {
    const box = button.getBoundingClientRect();
    return box.width > 0 ? box : null; // a button that has left the page measures 0
}

function readFloor() {
    // the visual viewport is the part that a phone keyboard leaves free
    const visibleBottom = window.visualViewport.offsetTop + window.visualViewport.height;
    return {
        left: 0,
        right: canvas.clientWidth,
        top: Math.min(canvas.clientHeight, visibleBottom),
    };
}

function drawPieces() {
    const scale = window.devicePixelRatio;
    fitCanvas(scale);

    const pen = canvas.getContext("2d");
    pen.resetTransform();
    pen.clearRect(0, 0, canvas.width, canvas.height);
    pen.scale(scale, scale); // from here on we count in page pixels, not in canvas pixels

    for (const pieces of piecesByButton.values()) {
        for (const piece of pieces) drawPiece(pen, piece);
    }
}

// A canvas has its own number of pixels. It has to match the screen's or the pieces look blurry.
// Setting it wipes the canvas, so only do it when it changed. We redraw right after.
function fitCanvas(scale) {
    const width = Math.round(canvas.clientWidth * scale);
    const height = Math.round(canvas.clientHeight * scale);
    if (canvas.width === width && canvas.height === height) return;

    canvas.width = width;
    canvas.height = height;
}

function drawPiece(pen, piece) {
    const { width, height } = piece;
    const scale = shownScale(piece);
    const facing = Math.cos(piece.flip); // 1 is the full front, 0 edge-on, -1 the full back

    pen.save();
    pen.translate(piece.x, piece.y);
    pen.rotate(piece.tilt);
    pen.scale(scale, scale * facing); // squeezing it is what makes it look turned
    pen.rotate(piece.spin);
    pen.fillStyle = piece.color;
    pen.fillRect(-width / 2, -height / 2, width, height);
    if (facing < 0) {
        pen.fillStyle = BACK_SHADE;
        pen.fillRect(-width / 2, -height / 2, width, height);
    }
    pen.restore();
}
