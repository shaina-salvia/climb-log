import {
    countSince,
    daysAgo,
    firstDayOfMonth,
    flashPercent,
    hardestFontSend,
    countFontGrades,
} from "../domain/stats.js";
import GradePyramid from "./GradePyramid.jsx";

export default function ProgressPage({ entries }) {
    const stats = [
        { label: "Last 7 days", value: countSince(entries, daysAgo(6)) },
        { label: "This month", value: countSince(entries, firstDayOfMonth()) },
        { label: "Hardest send", value: hardestFontSend(entries) ?? "–" },
        { label: "Flash rate", value: `${flashPercent(entries)}%` },
    ];

    return (
        <section>
            <h2>Progress</h2>
            <div className="stats">
                {stats.map((stat) => (
                    <div key={stat.label} className="stat">
                        <span className="stat-value">{stat.value}</span>
                        <span className="meta">{stat.label}</span>
                    </div>
                ))}
            </div>

            <h2>Grade pyramid (Font)</h2>
            <GradePyramid counts={countFontGrades(entries)} />
        </section>
    );
}