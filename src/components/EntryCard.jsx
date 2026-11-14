//this component represents a single climbing entry card,it shows the grade, result type, and so on. It also has a delete button to remove the entry from the list.

export default function EntryCard({ entry, onDelete }) {
//result type based on attempts, it shows either try, top, or flash
     let resultType = "try";
    if (entry.type === "top" && entry.attempts === 1) {
        resultType = "flash";
    } else if (entry.type === "flash" && entry.attempts > 1) {
        resultType = "top";
    }

    const labels = {
        flash: "Flash",
        top: "Top",
        try: "Try"
    };

    const attemptLabel =
        entry.attempts === 1 ? "1 attempt" : `${entry.attempts} attempts`;


    return (
        <li className={`card ${resultType}`}>
            <span className="grade">{entry.grade}</span>

            <div className="info">
                <span className="result">{labels[resultType]}</span>
                <span className="meta">
                    {entry.place}, {entry.date}
                </span>
                <span className="meta">
                    {attemptLabel}
                    {entry.comment && ` - ${entry.comment}`}
                </span>
            </div>
            <button className="delete" onClick={() => onDelete(entry.id)}>
            delete
            </button>
        </li>
    );
}