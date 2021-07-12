import { Component, useState } from "react";
import { useHistory } from "react-router-dom";
import Snake from "../components/snakes/snake";
import { UseAuth } from "../hooks/useAuth";
import InitialState from "../models/initialState";
import { GamePanelStyled } from "../styles/gamePanel";
import { Home } from "./Home";

// const history = useHistory();


const initialState = {
    direction: 'RIGHT',
    speed: 2000,
    snakeDots: [
        [0, 0],
        [2, 0],
        [4, 0]
    ]
};
class Game extends Component {
    state = initialState;
    // history = history
    // userLogado = () => {
    //     const { user, signInWithGoogle } = UseAuth();
    //     if (!user) {
    //         history.push('/');
    //     }
    // }

    componentDidMount() {
        setInterval(this.moveSnake, this.state.speed)
        //this.userLogado();
    }



    // const [state, setState] = useState<InitialState>(initialState);

    moveSnake = () => {
        let dots = [...this.state.snakeDots];
        let head = dots[dots.length - 1];
        switch (this.state.direction) {
            case 'RIGHT':
                head = [head[0] + 2, head[1]];
                break;
            case 'LEFT':
                head = [head[0] - 2, head[1]];
                break;
            case 'DOWN':
                head = [head[0], head[1] + 2];
                break;
            case 'UP':
                head = [head[0], head[1] - 2];
                break;
        }
        dots.push(head);
        dots.shift();
        this.setState({
            snakeDots: dots
        });
    }

    // setInterval(moveSnake, state.speed);

    render() {
        return (
            <GamePanelStyled>
                <Snake {...this.state} />
            </GamePanelStyled>
        );
    }
}

export default Game;