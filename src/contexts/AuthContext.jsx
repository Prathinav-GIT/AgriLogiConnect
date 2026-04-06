import { createContext, useContext, useState, useEffect } from 'react'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  signInAnonymously,
  GoogleAuthProvider,
  onAuthStateChanged,
  signOut
} from 'firebase/auth'
import { doc, setDoc, getDoc } from 'firebase/firestore'
import { auth, db } from '../config/firebase'

const AuthContext = createContext(null)

const googleProvider = new GoogleAuthProvider()
googleProvider.setCustomParameters({ prompt: 'select_account' })

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [userRole, setUserRole] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setCurrentUser(user)
        try {
          const snap = await getDoc(doc(db, 'users', user.uid))
          setUserRole(snap.exists() ? snap.data().role : 'guest')
        } catch {
          setUserRole('guest')
        }
      } else {
        setCurrentUser(null)
        setUserRole(null)
      }
      setLoading(false)
    })
    return unsubscribe
  }, [])

  const signup = async (email, password, role) => {
    const cred = await createUserWithEmailAndPassword(auth, email, password)
    await setDoc(doc(db, 'users', cred.user.uid), { email, role })
    setUserRole(role)
    return cred.user
  }

  const login = async (email, password) => {
    const cred = await signInWithEmailAndPassword(auth, email, password)
    const snap = await getDoc(doc(db, 'users', cred.user.uid))
    if (!snap.exists()) throw new Error('User profile not found. Please sign up first.')
    setUserRole(snap.data().role)
    return cred.user
  }

  const googleLogin = async (role) => {
    const result = await signInWithPopup(auth, googleProvider)
    const userRef = doc(db, 'users', result.user.uid)
    const snap = await getDoc(userRef)
    if (!snap.exists()) {
      if (!role) throw new Error('Please select a role before signing up')
      await setDoc(userRef, { email: result.user.email, role })
      setUserRole(role)
    } else {
      setUserRole(snap.data().role)
    }
    return result.user
  }

  const guestLogin = async () => {
    const cred = await signInAnonymously(auth)
    await setDoc(doc(db, 'users', cred.user.uid), { email: 'guest', role: 'guest' })
    setUserRole('guest')
    return cred.user
  }

  const logout = async () => {
    await signOut(auth)
    setCurrentUser(null)
    setUserRole(null)
  }

  return (
    <AuthContext.Provider value={{
      currentUser, userRole, loading,
      signup, login, googleLogin, guestLogin, logout
    }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
