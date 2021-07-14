import { useHistory } from "react-router-dom";
import SnakeArea from "../components/snakeArea/snakeArea";
import { UseAuth } from "../hooks/useAuth";
import Game from "./Game";

export function GameAutenticacao() {
    const history = useHistory();
    const { user, signInWithGoogle } = UseAuth();

    if (!user) {
        history.push('/');
    }

    return (
        <SnakeArea>
            <Game {...UseAuth()} />
        </SnakeArea>
    );
}