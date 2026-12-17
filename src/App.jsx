// this is the main component of the app
import { useEffect, useState } from 'react';
import Header from './components/Header';
import EntryForm from './components/EntryForm';
import EntryCard from './components/EntryCard';
import LoginScreen from './components/LoginScreen';
import ProfilePage from './ui/ProfilePage.jsx';
import ProgressPage from './ui/ProgressPage.jsx';
import {watchUserAuthState, logOut} from './adapters/auth.js';
import {watchEntries, saveEntry, removeEntry} from './adapters/entries.js';
import BottomNav from './ui/BottomNav.jsx';


export default function App() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [entries, setEntries] = useState([]);
    const [page,setPage] = useState('log');


    useEffect(() => {
    const watch = watchUserAuthState((firebaseUser) => {
        setLoading(false);
        setUser(firebaseUser);
    });
    return () => {
        watch();
    };
}, []);

    useEffect(() => {
        if (!user) return;
        const stop = watchEntries(user.uid, (setEntries));
            return stop;
        }, [user]);


if (loading) {
        return <div>Loading...</div>;  
}
if (!user) {
        return <LoginScreen />;
}
// function to add a new entry to the list
    function addEntry(newEntry) {
        saveEntry(user.uid, newEntry);
    }
// function to delete an entry from the list
    function deleteEntry(id) {
        if (!window.confirm('Are you sure you want to delete this climb?')) {
            return;
        }
    removeEntry(user.uid, id);
    }


//render the app with the header, entry form, and list of entries
    return (
        <div className="app">
            <Header onLogout={logOut} />
            {page === 'log' && (
                <>
                    <EntryForm onAdd={addEntry} />
                    <h2>LogBook ({entries.length})</h2>
                    {entries.length === 0 && (
                        <p className="empty">No climbing entries yet. Start logging your climbs!</p>
                    )}
                    <ul className="list">
                        {entries.map((entry) => (
                            <EntryCard key={entry.id} entry={entry} onDelete={deleteEntry} />
                        ))}
                    </ul>
                </>
            )}
            {page === 'progress' && <ProgressPage entries={entries} />}
            {page === 'profile' && <ProfilePage user={user} climbCount={entries.length} />}
            <BottomNav page={page} onNavigate={setPage} /> 
        </div>
    );
}   

