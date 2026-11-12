import { useState } from "react";
import { FONT_GRADES, V_GRADES, NUM_GRADES } from "../data/grade";
import { PLACES } from "../data/places";

function today () {
    return new Date().toLocaleDateString("en-CA"); // format YYYY-MM-DD
}

export default function EntryForm({ onAdd}) {
    const [date, setDate] = useState(today());
    const [place, setPlace] = useState(PLACES[0]);
    const [system, setSystem] = useState("Font");
    const [grade, setGrade] = useState(FONT_GRADES[0]);
    const [comment, setComment] = useState("");
    const [attempts, setAttempts] = useState(1);
    const grades = system === "Font" ? FONT_GRADES : system === "V" ? V_GRADES : NUM_GRADES;

    function changeSystem(newSystem) {
        setSystem(newSystem);
        setGrade(newSystem === "Font" ? FONT_GRADES[0] : newSystem === "V" ? V_GRADES[0] : NUM_GRADES[0]);
    }   

    function handleSubmit(event) {
        event.preventDefault();

        onAdd({
            id: Date.now().toString(),
            date,
            place,
            system,
            grade,
            comment,
            type: attempts === 1 ? "top" : "try",
            attempts,
        });
}

return (
    <form className="form" onSubmit ={handleSubmit}>
        <div className="row">
            <label className="field">
                date
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            </label>

            <label className="field">
                place
                <select value={place} onChange={(e) => setPlace(e.target.value)}>
                    {PLACES.map((p) => (
                        <option key={p} value={p}>
                            {p}
                        </option>
                    ))}
                </select>
            </label>
        </div>
    
        <div className="row">
            <label className="field">
                Grading system
                <select value={system} onChange={(e) => changeSystem(e.target.value)}>
                    <option value="Font">Font</option>
                    <option value="V">V</option>
                    <option value="NUM">NUM</option>
                </select>
            </label>

            <label className="field">
                Grade
                <select value={grade} onChange={(e) => setGrade(e.target.value)}>
                    {grades.map((g) => (
                        <option key={g} value={g}>
                            {g}
                        </option>
                    ))}
                </select>
            </label>
        </div>
        <input
            type="text"
            placeholder="Comment (optional)"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
        />
        <label className="field">
            Attempts
            <input
                type="number"
                min="1"
                value={attempts}
                onChange={(e) => setAttempts(Number(e.target.value))}
            />
        </label>
        <button type="submit" className="save-button">
            Save climb
        </button>
    </form>
);
}
