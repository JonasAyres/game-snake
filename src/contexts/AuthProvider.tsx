import { createContext, useEffect, useState } from "react";
import AuthContextProp from "../models/props/authContextProp"
import AuthContextModel from "../models/authContext"
import User from "../models/User";
import { auth } from "../services/firebase";
import firebase from "firebase";
import { useHistory } from "react-router-dom";

export const AuthContext = createContext({} as AuthContextModel);

export function AuthProvider(props: AuthContextProp) {
    const [user, setUser] = useState<User>();
    const history = useHistory();

    let superBordaState: boolean = false

    useEffect(() => {
        const jaLogado = auth.onAuthStateChanged(user => {
            if (user) {
                if (!user.displayName || !user.photoURL) {
                    alert("Informações do usuario sem dados necessarios.");
                    throw new Error('Missing information from Google Account.');
                }
                setUser({
                    id: user.uid,
                    name: user.displayName,
                    avatarUrl: user.photoURL
                });
            }
        });
        return () => {
            jaLogado();
        };
    }, []);

    async function signInWithGoogle() {
        const provider = new firebase.auth.GoogleAuthProvider();
        const result = await auth.signInWithPopup(provider);

        if (result.user) {
            const { displayName, photoURL, uid } = result.user;

            if (!displayName || !photoURL) {
                alert("Informações do usuario sem dados necessarios.");
                throw new Error('Missing information from Google Account.');
            }
            setUser({
                id: uid,
                name: displayName,
                avatarUrl: photoURL
            });
        }
    };

    async function returnHistory(local?: string) {
        if (local) {
            history.push(local);
        } else {
            history.push('/');
        }
    }

    async function alterSuperBorder(superBorder?: boolean) {
        console.log(superBorder);
        if (superBorder != undefined) {
            superBordaState = superBorder
        }
        return superBordaState;
    }

    return (
        <AuthContext.Provider value={{ user, signInWithGoogle, returnHistory, alterSuperBorder }} >
            {props.children}
        </AuthContext.Provider>
    );
}