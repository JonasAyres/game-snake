import { Component, useState } from "react";
import { useHistory } from "react-router-dom";
import swal from "sweetalert";
import state from "sweetalert/typings/modules/state";
import food from "../components/foods/food";
import Food from "../components/foods/food";
import Snake from "../components/snakes/snake";
import { UseAuth } from "../hooks/useAuth";
import { IFoodProps } from "../interfaces/props/iFood";
import AuthContext from "../models/authContext";
import InitialState from "../models/initialState";
import User from "../models/User";
import { database } from "../services/firebase";
import { GamePanelStyled } from "../styles/gamePanel";
import { Home } from "./Home";

const gerarComida = () => {
    let min = 1;
    let max = 98;
    let foodPositionX = Math.floor((Math.random() * (max - min + 1) + min) / 2) * 2;
    let foodPositionY = Math.floor((Math.random() * (max - min + 1) + min) / 2) * 2;
    var iFood: IFoodProps = {
        left: foodPositionX,
        top: foodPositionY
    }
    return iFood;
};

const initialState = {
    food: gerarComida(),
    intervalId: 0,
    direction: 'RIGHT',
    points: 0,
    nivel: 1,
    speed: 300,
    snakeDots: [
        [0, 0],
        [2, 0],
        [4, 0]
    ]
};


class Game extends Component<AuthContext> {
    state = initialState;
    speed = this.state.speed;

    startGame() {
        this.setState({ food: gerarComida() })
        let interval = setInterval(this.moveSnake, this.state.speed);
        this.setState({ intervalId: interval });
        document.onkeydown = this.onKeyDown;
    }

    componentDidMount() {
        //this.userLogado();
        this.startGame();
    }

    componentDidUpdate() {
        this.checkSpeedAlter();
        this.checkBorder();
        this.checkFood();
    }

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

    onKeyDown = (e: any) => {
        e = e || window.event;
        switch (e.keyCode) {
            case 38:
                if (this.state.direction == 'UP' && this.state.speed > 150) {
                    this.speed = this.state.speed - 20;
                }
                this.setState({ direction: 'UP' });
                break;
            case 40:
                if (this.state.direction == 'DOWN' && this.state.speed > 150) {
                    this.speed = this.state.speed - 20;
                }
                this.setState({ direction: 'DOWN' });
                break;
            case 37:
                if (this.state.direction == 'LEFT' && this.state.speed > 150) {
                    this.speed = this.state.speed - 20;
                }
                this.setState({ direction: 'LEFT' });
                break;
            case 39:
                if (this.state.direction == 'RIGHT' && this.state.speed > 150) {
                    this.speed = this.state.speed - 20;
                }
                this.setState({ direction: 'RIGHT' });
                break;
        }
    }

    checkSpeedAlter() {
        if (this.speed != this.state.speed) {
            clearInterval(this.state.intervalId);
            let interval = setInterval(this.moveSnake, this.state.speed);
            this.setState({ intervalId: interval });
            this.speed = this.state.speed;
        }
    }

    checkBorder() {
        let head = this.state.snakeDots[this.state.snakeDots.length - 1];
        if (head[0] >= 100 || head[1] >= 100 || head[0] < 0 || head[1] < 0) {
            this.GameOver("Bateu na borda");
        }
    }

    checkFood() {
        let cabecaSnake = this.state.snakeDots[this.state.snakeDots.length - 1];
        let food = this.state.food;
        if (cabecaSnake[0] == food.left && cabecaSnake[1] == food.top) {
            this.increaseSnake();
            this.checkPoints();
            this.setState({
                food: gerarComida(),
            });
            if (this.state.speed > 50) {
                this.setState({ speed: this.state.speed - 20 });
            }
        }
    }

    savePoints() {
        const pointsReference = database.ref('points');
        const firebaseRoom = pointsReference.push({
            authorId: this.props.user?.id,
            nome: this.props.user?.name,
            avatarUrl: this.props.user?.avatarUrl,
            points: this.state.points,
            nivel: this.state.nivel
        });

    }

    checkPoints() {
        this.setState({ nivel: this.state.nivel + 1 });
        if (this.state.points == 0) {
            this.setState({ points: this.state.points + 2 });
        }
        else if (this.state.points > 0 && this.state.points <= 15) {
            this.setState({ points: this.state.points + 5 });
        }
        else if (this.state.points > 15 && this.state.points <= 50) {
            this.setState({ points: this.state.points + 10 });
        }
        else if (this.state.points > 50) {
            this.setState({ points: this.state.points + 15 });
        }
    }

    increaseSnake() {
        let novaSnake = [...this.state.snakeDots];
        novaSnake.unshift([]);
        this.setState({
            snakeDots: novaSnake
        });

    }

    private GameOver(mensagem: string) {
        clearInterval(this.state.intervalId);

        this.savePoints();

        swal({
            title: "Game Over!!",
            text: mensagem,
            icon: "error",
            buttons: ["Cancelar", "Tentar novamente!"],
        }).then((willDelete) => {
            if (willDelete) {
                this.setState(
                    initialState
                );
                this.startGame();
            } else {
                swal("Your imaginary file is safe!");
            }
        });
    }

    render() {
        return (
            <GamePanelStyled>
                <h1>{this.state.points}</h1>
                <Snake {...this.state} />
                <Food {...this.state.food} />
            </GamePanelStyled>
        );
    }
}

export default Game;