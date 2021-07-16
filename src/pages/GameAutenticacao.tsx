import SnakeArea from "../components/snakeArea/snakeArea";
import { UseAuth } from "../hooks/useAuth";
import Game from "./Game";


export function GameAutenticacao(props?: any) {
    const { user, signInWithGoogle, returnHistory } = UseAuth();

    var state = UseAuth();
    const paramGame = props.location.state;

    if (paramGame != undefined) {
        state.modernGame = paramGame.modern;
    }

    if (!user) {
        returnHistory();
    }

    state.alterSuperBorder().then(
        x => { state.superBorda = x },
    );

    return (
        <SnakeArea {...state.superBorda}>
            <Game {...state} />
        </SnakeArea>
    );
}