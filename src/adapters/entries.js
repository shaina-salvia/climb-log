import {db} from './firebase.js';
import {collection, doc, onSnapshot, setDoc, deleteDoc} from 'firebase/firestore';


export function watchEntries(uid, callback) {
    const entriesRef = collection(db, 'users', uid, 'entries');


    return onSnapshot(entriesRef, (snapshot) => {
        const entries = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        callback(entries);
    });
}


export function saveEntry(uid, entry) {
    return setDoc(doc(db, 'users', uid, 'entries', entry.id), entry);
}

export function removeEntry(uid, entryId) {
    const entryRef = doc(db, 'users', uid, 'entries', entryId
    );
    return deleteDoc(entryRef);
}   

