//this component represent the form before you submit a climb
import { useState } from "react";
import { FONT_GRADES, V_GRADES, NUM_GRADES } from "../data/grade";
import { PLACES } from "../data/places";
import { STYLE } from "../data/style";
import { burstConfetti } from "../ui/confetti.js";

const HOLD_TYPES = ["crimp", "sloper", "jug", "pinch", "edge"];

function today() {
    return new Date().toLocaleDateString("en-CA"); // format YYYY-MM-DD
}

export default function EntryForm({ onAdd }) {
    const [date, setDate] = useState(today());
    const [place, setPlace] = useState(PLACES[0]);
    const [system, setSystem] = useState("Font");
    const [grade, setGrade] = useState(FONT_GRADES[0]);
    const [comment, setComment] = useState("");
    const [attempts, setAttempts] = useState(1);
    const [style, setStyle] = useState(STYLE[0]);
    const [type, setType] = useState(HOLD_TYPES[0]);

    const grades = system === "Font" ? FONT_GRADES : system === "V" ? V_GRADES : NUM_GRADES;

    //choosing between the differnt grading system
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
            type,
            attempts,
            style,
        });
        // after onAdd, so a problem with the confetti can never stop a save
        burstConfetti(event.nativeEvent.submitter); // the button that was pressed
    }

    return (
        <form className="field" onSubmit={handleSubmit}>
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
                    Boulder Style
                    <select value={style} onChange={(e) => setStyle(e.target.value)}>
                        {STYLE.map((p) => (
                            <option key={p} value={p}>
                                {p}
                            </option>
                        ))}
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

                 <label className="field">
                     hold type
                    <select value={type} onChange={(e) => setType(e.target.value)}>
                        {HOLD_TYPES.map((p) => (
                             <option key={p} value={p}>
                                 {p}
                        </option>
                    ))}
                </select>
            </label>

            </div>


            <label className="field">
                comment
                <input
                    type="text"
                    placeholder="how was the climb? (optional)"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                />
            </label>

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
