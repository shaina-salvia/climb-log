// The tab bar at the bottom of the screen, like in phone apps.
const TABS = [
    { id: "log", label: "Logbook", icon: "📒" },
    { id: "progress", label: "Progress", icon: "📈" },
    { id: "profile", label: "Profile", icon: "👤" },
];

export default function BottomNav({ page, onNavigate }) {
    return (
        <nav className="bottom-nav">
            {TABS.map((tab) => (
                <button
                    key={tab.id}
                    className={tab.id === page ? "tab active" : "tab"}
                    onClick={() => onNavigate(tab.id)}
                >
                    <span className="tab-icon">{tab.icon}</span>
                    {tab.label}
                </button>
            ))}
        </nav>
    );
}