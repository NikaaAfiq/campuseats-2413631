import { useEffect, useState } from "react";
import {
    createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged,
    updateProfile,
    signInWithPopup,
} from 'firebase/auth'
import { auth } from '../firebase.js'
import { AuthContext } from "./auth-context.js"

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null)
    const [loading, setLoading] = useState(true)

    // Listen, don't ask: runs once on load and on every sign-in/sign-out
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setUser(user)
            setLoading(false)
        })
        return unsubscribe // cleanup: stop listening
    }, [])

    async function register(name, email, password){
        const credential = await createUserWithEmailAndPassword(auth, email, password)
        await updateProfile(credential.user, { displayName: name })
        setUser({ ...credential.user, displayName: name }) // show the name at once
    }

    function login(email, password){
        return signInWithEmailAndPassword(auth, email, password)
    }

    function loginWithGoogle(){
        return signInWithPopup(auth, new GoogleAuthProvider())
    }

    function logout(){
        return signOut(auth)
    }

    const value = { user, register, login, loginWithGoogle, logout }
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
