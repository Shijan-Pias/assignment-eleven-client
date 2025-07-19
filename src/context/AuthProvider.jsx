import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword ,signInWithPopup,signOut} from "firebase/auth";
import { auth } from '../firebase/firebase.init';

const googleProvider = new GoogleAuthProvider();

const AuthProvider = ({children}) => {
    const [loading,setLoading] = useState(true)
    const [user,setUser] = useState(null)
    
    const createUser= (email,password)=>{
        setLoading(true)
        return createUserWithEmailAndPassword(auth, email,password )
    }

    const submitUser = (email,password)=>{
         setLoading(true)
        return signInWithEmailAndPassword(auth,email,password)
    }

    const signInGoogle =()=>{
        setLoading(true)
        return signInWithPopup(auth, googleProvider)
    }

    const logOut =()=>{
        setLoading(true)
        return signOut(auth)
    }
   useEffect(()=>{
    const unsubcribe = onAuthStateChanged(auth,(currentUser)=>{
        setUser(currentUser)
        setLoading(false)
        console.log(currentUser)

    })
    return ()=>{
        unsubcribe();
    }


   },[])


    const userInfo={
        loading,
        user,
        createUser,
        submitUser,
        signInGoogle,
        logOut
    }
    return (
        <div>
            <AuthContext value={userInfo}>
                {children}
            </AuthContext>
        </div>
    );
};

export default AuthProvider;