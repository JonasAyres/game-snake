import User from "./User";

type AuthContext = {
    user: User | undefined;
    signInWithGoogle: () => Promise<void>;
    returnHistory: (local?: string) => Promise<void>;
    alterSuperBorder: (superBorder?: boolean) => Promise<boolean>;
    modernGame?: boolean;
    superBorda?: boolean;
};

export default AuthContext;