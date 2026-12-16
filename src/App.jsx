// this is the main component of the app
import { useEffect, useState } from 'react';
import Header from './components/Header';
import EntryForm from './components/EntryForm';
import EntryCard from './components/EntryCard';
import LoginScreen from './components/LoginScreen';
import {watchUserAuthState} from './adapters/auth.js';

export default function App() {
    const LOCAL_STORAGE_KEY = 'ClimbingEntries';
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

// function to load entries from local storage
    function loadEntries() {
        try {
            const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    }

    const [entries, setEntries] = useState(loadEntries());
// useEffect to save entries to local storage whenever they change
    useEffect(() => {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(entries));
    }, [entries]);
    useEffect(() => {
        const watch = watchUserAuthState((firebaseUser) => {
            setLoading(false);
            setUser(firebaseUser);
        });
        return () => {
            watch();
        };
    }, []);

// function to add a new entry to the list
    function addEntry(newEntry) {
        setEntries([newEntry, ...entries]);
    }
// function to delete an entry from the list
    function deleteEntry(id) {
        if (!window.confirm('Are you sure you want to delete this climb?')) {
            return;
        }
// filter out the entry with the given id and update the state    
    setEntries((currentEntries) => currentEntries.filter((entry) => entry.id !== id));
    }


if (loading) {
        return <div>Loading...</div>;  
}
if (!user) {
        return <LoginScreen />;
}

//render the app with the header, entry form, and list of entries
    return (
        <div className="App">
            <Header />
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
        </div>
    );
}
