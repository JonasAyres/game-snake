import { useHistory } from "react-router-dom";
import SnakeArea from "../components/snakeArea/snakeArea";
import { UseAuth } from "../hooks/useAuth";
import Game from "./Game";

export function GameAutenticacao() {
    const { user, signInWithGoogle, returnHistory } = UseAuth();

    if (!user) {
        returnHistory();
    }


    return (
        <SnakeArea>
            <Game {...UseAuth()} />
        </SnakeArea>
    );
}