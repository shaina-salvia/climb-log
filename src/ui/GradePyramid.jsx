// Shows how many climbs you did per Font grade, hardest at the top.
import { FONT_GRADES } from "../data/grade.js";

export default function GradePyramid({ counts }) {
    // copy the list first, because reverse() changes the original
    const hardestFirst = [...FONT_GRADES].reverse();
    const gradesWithClimbs = hardestFirst.filter((grade) => counts[grade] > 0);

    if (gradesWithClimbs.length === 0) {
        return <p className="empty">Log a Font climb to start your pyramid.</p>;
    }

    // the biggest count gets a full-width bar, the others get a share of it
    const biggest = Math.max(...gradesWithClimbs.map((grade) => counts[grade]));

    return (
        <div className="pyramid">
            {gradesWithClimbs.map((grade) => (
                <div key={grade} className="pyramid-row">
                    <span className="pyramid-grade">{grade}</span>
                    <div className="pyramid-track">
                        <div
                            className="pyramid-bar"
                            style={{ width: `${(counts[grade] / biggest) * 100}%` }}
                        >
                            {counts[grade]}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}