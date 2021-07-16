import User from "./User";

type AuthContext = {
    user: User | undefined;
    signInWithGoogle: () => Promise<void>;
    returnHistory: (local?: string) => Promise<void>;
};

export default AuthContext;