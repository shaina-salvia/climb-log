export default function EntryCard({ entry }) {
    let type = "try";

    if (entry.type === "top" && entry.attempts === 1) {
        type = "flash";
    } else if (entry.type === "top" && entry.attempts > 1) {
        type = "top";
    }

    const labels = {
        flash: "Flash",
        top: "Top",
        try: "Try"
    };

    const attemptLabel =
        entry.attempts === 1 ? "1 attempt" : `${entry.attempts} attempts`;

    return (
        <li className="info">
            <span className="grade">{entry.grade}</span>

            <span className="info">
                <span className="result">{labels[type]}</span>
                <span className="meta">
                    {entry.place}, {entry.date}
                </span>
                <span className="meta">
                    {attemptLabel}
                    {entry.comment && ` - ${entry.comment}`}
                </span>
            </span>
        </li>
    );
}