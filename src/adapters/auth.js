import {getAuth, onAuthStateChanged} from 'firebase/auth';
import { app } from './firebase.js';
export function watchUserAuthState(callback) {
    const auth = getAuth(app);
    return onAuthStateChanged(auth, callback);
}
