
export default function Header({ onLogout }) {
    return (
        <header className="header">
            <h1>ClimbLog</h1>
            <p>One logbook for anywhere, anytime and everyone</p>
            <button className="logout" onClick={onLogout}>Logout</button>
        </header>
    );
}