import {getAuth, onAuthStateChanged, signOut} from 'firebase/auth';
import { app } from './firebase.js';
export function watchUserAuthState(callback) {
    const auth = getAuth(app);
    return onAuthStateChanged(auth, callback);
}

export function logOut() {
    const auth = getAuth(app);
    signOut(auth);
}