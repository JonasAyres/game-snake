import { createContext } from "react";
import SnakeContextProp from "../models/props/snakeContextProp";
import SnakeContext from "../models/snakeContext"


export const SnakeContext = createContext({} as SnakeContext);

export function AuthProvider(props: SnakeContextProp) {
    return (
        <div>
            
        </div>
        // <SnakeContext.Provider value={{ , signInWithGoogle }} >
        //     {props.children}
        // </SnakeContext.Provider>
    );
}