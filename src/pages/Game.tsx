import { useState } from "react";
import { useHistory } from "react-router-dom";
import Snake from "../components/snakes/snake";
import { UseAuth } from "../hooks/useAuth";
import InitialState from "../models/initialState";
import { GamePanelStyled } from "../styles/gamePanel";

export function Game() {
    const history = useHistory();
    const { user, signInWithGoogle } = UseAuth();
    if (!user) {
        history.push('/');
    }

    const initialState = {
        direction: 'RIGHT',
        speed: 2000,
        snakeDots: [
            {
                left: 0,
                top: 0
            },
            {
                left: 2,
                top: 0
            },
            {
                left: 4,
                top: 0
            }
        ]
    };

    const [state, setState] = useState<InitialState>(initialState);

    async function moveSnake() {
        let dots = [...state.snakeDots];
        let head = dots[dots.length - 1];
        switch (state.direction) {
            case 'RIGHT':
                head.left += 2;
                head.top = head.top;
                break;
            case 'LEFT':
                head.left -= 2;
                head.top = head.top;
                break;
            case 'DOWN':
                head.left = head.left;
                head.top += 2;
                break;
            case 'UP':
                head.left = head.left;
                head.top -= 2;
                break;
        }
        dots.push(head);
        dots.shift();
        setState({
            direction: state.direction,
            speed: state.speed,
            snakeDots: dots
        });
    }

    setInterval(moveSnake, state.speed);


    return (
        <GamePanelStyled>
            <Snake {...state.snakeDots[0]} />
            <Snake {...state.snakeDots[1]} />
            <Snake {...state.snakeDots[2]} />
        </GamePanelStyled>
    );
}