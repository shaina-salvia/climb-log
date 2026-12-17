import { FONT_GRADES } from "../data/grade.js";

export function daysAgo (days) {
    const date = new Date();
    date.setDate(date.getDate() - days);
    return date.toLocaleDateString("en-CA"); // format YYYY-MM-DD
}

export function firstDayOfMonth() {
    const today = new Date().toLocaleDateString("en-CA"); // format YYYY-MM-DD
    return today.slice(0, 8) + "01";
}

export function countSince(entries, fromDate) {
    return entries.filter((entry) => entry.date >= fromDate).length;
}

export function flashPercent(entries, fromDate) {
    if (entries.length === 0) return 0;
    const flashes = entries.filter((entry) => entry.attempts === 1).length;
    return Math.round((flashes/entries.length)* 100);
}

// Only Font grades can be compared with each other
function fontEntries(entries) {
    return entries.filter((entry) => entry.system === "Font");
}

// The hardest Font grade, or null if there are none
export function hardestFontSend(entries) {
    let hardest = null;
    for (const entry of fontEntries(entries)) {
        if (hardest === null || FONT_GRADES.indexOf(entry.grade) > FONT_GRADES.indexOf(hardest)) {
            hardest = entry.grade;
        }
    }
    return hardest;
}

// How many climbs per Font grade, e.g. { "6A": 3, "6B": 1 }
export function countFontGrades(entries) {
    const counts = {};
    for (const entry of fontEntries(entries)) {
        counts[entry.grade] = (counts[entry.grade] || 0) + 1;
    }
    return counts;
}