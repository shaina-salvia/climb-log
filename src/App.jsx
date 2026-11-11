import header from './components/header';
import EntryCard from './components/EntryCard';

//this are fake climbing entries to test the app
const entries = [
    { id: 1, date: "2026-10-23", grade: "6A", type: "top", attempts: 1, place: "Minimum Gym, Oerlikon", comment: "Great climb!" },
    { id: 2, date: "2026-10-24", grade: "6B", type: "top", attempts: 2, place: "Minimum Gym, Oerlikon", comment: "Challenging but fun!" },
    { id: 3, date: "2026-10-25", grade: "6C", type: "try", attempts: 3, place: "Minimum Gym, Oerlikon", comment: "Need to improve technique." },
];

export default function App() {
    return (
        <div className="App">
            <header />

            <h2><LogBook> ({fakeentries.length})</h2>
            <ul className="list">
                {entries.map((entry) => (
                    <EntryCard key={entry.id} entry={entry} />
                ))}
            </ul>
        </div>
    );
}
