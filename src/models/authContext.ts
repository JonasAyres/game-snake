import User from "./User";

type AuthContext = {
    user: User | undefined;
    signInWithGoogle: () => Promise<void>;
    returnHistory: () => Promise<void>;
};

export default AuthContext;