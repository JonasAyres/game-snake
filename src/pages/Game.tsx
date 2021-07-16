import { Component } from "react";
import { Redirect, useHistory } from "react-router-dom";
import swal from "sweetalert";
import Button from "../components/buttons/button";
import Food from "../components/foods/food";
import SuperFood from "../components/foods/superFood";
import Snake from "../components/snakes/snake";
import { IFoodProps } from "../interfaces/props/iFood";
import { ISnakeProps } from "../interfaces/props/iSnake";
import AuthContext from "../models/authContext";
import { database } from "../services/firebase";
import { GamePanelStyled } from "../styles/gamePanel";
import { PlacarCanto } from "../styles/placarCanto";

const gerarCoordenadaAleatoria = () => {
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

let mudarDirecao = false;

const initialState = {
    food: gerarCoordenadaAleatoria(),
    superFood: { left: -10, top: -10 },
    superSnake: false,
    superSnakeCount: 0,
    intervalId: 0,
    direction: 'RIGHT',
    points: 0,
    nivel: 1,
    speed: 200,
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
        this.setState({ initialState })
        let interval = setInterval(this.moveSnake, initialState.speed);
        this.setState({ intervalId: interval });
        document.onkeydown = this.onKeyDown;
    }

    componentDidMount() {
        //this.userLogado();
        this.startGame();
        this.pauseGame();

    }

    componentDidUpdate() {
        this.checkSpeedAlter();
        this.checkIfHit();
        this.checkFood();
        if (!mudarDirecao) {
            document.onkeydown = this.onKeyDown;
        }
    }

    moveSnake = () => {

        this.checkSuperSnake();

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
        mudarDirecao = false;
    }

    onKeyDown = (e: any) => {
        e = e || window.event;
        if (!mudarDirecao) {
            switch (e.keyCode) {
                case 38:
                    if (this.state.direction == 'UP' && this.state.speed > 150) {
                        this.speed = this.state.speed - 20;
                    }
                    if (this.state.direction != 'DOWN') this.setState({ direction: 'UP' }); mudarDirecao = true; document.onkeydown = null;
                    break;
                case 40:
                    if (this.state.direction == 'DOWN' && this.state.speed > 150) {
                        this.speed = this.state.speed - 20;
                    }
                    if (this.state.direction != 'UP') this.setState({ direction: 'DOWN' }); mudarDirecao = true; document.onkeydown = null;
                    break;
                case 37:
                    if (this.state.direction == 'LEFT' && this.state.speed > 150) {
                        this.speed = this.state.speed - 20;
                    }
                    if (this.state.direction != 'RIGHT') this.setState({ direction: 'LEFT' }); mudarDirecao = true; document.onkeydown = null;
                    break;
                case 39:
                    if (this.state.direction == 'RIGHT' && this.state.speed > 150) {
                        this.speed = this.state.speed - 20;
                    }
                    if (this.state.direction != 'LEFT') this.setState({ direction: 'RIGHT' }); mudarDirecao = true; document.onkeydown = null;
                    break;
            }
        }

    }

    checkSuperSnake() {
        if (this.state.superSnakeCount > 0 && this.state.superSnakeCount <= 150) {
            this.setState({
                superSnakeCount: --this.state.superSnakeCount,
                superSnake: true
            });
            
            
        }
        else {
            this.setState({
                superSnake: false
            });
            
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

    checkIfHit() {
        let head = this.state.snakeDots[this.state.snakeDots.length - 1];
        let snake = [...this.state.snakeDots];
        if (head[0] > 100 || head[1] > 100 || head[0] < -3 || head[1] < -3) {
            this.GameOver("Bateu na borda");
        }

        if(!this.props.modernGame){
            head = snake[snake.length - 1];
            snake.pop();
            snake.forEach(dot => {
                if (head[0] == dot[0] && head[1] == dot[1]) {
                    this.GameOver("Bateu na cauda");
                }
            });
        }      
    }

    public checkIsEmpty(snake: number[][], nextFood: IFoodProps): boolean {
        let isEmpty = true
        if (snake.find(dot => nextFood.left == dot[0] && nextFood.top == dot[1])) isEmpty = false;
        return isEmpty;
    }

    checkFood() {
        let cabecaSnake = this.state.snakeDots[this.state.snakeDots.length - 1];
        let food = this.state.food;
        let snake = [...this.state.snakeDots];
        let nextFood = gerarCoordenadaAleatoria();
        let superFood = this.state.superFood;

        if (cabecaSnake[0] == food.left && cabecaSnake[1] == food.top) {
            this.increaseSnake(false);
            this.checkPoints(false);
            while (!this.checkIsEmpty(snake, nextFood)) {
                nextFood = gerarCoordenadaAleatoria()
            }
            this.setState({
                food: nextFood,
            });

            if ((this.state.snakeDots.length + 1) % 15 === 0) {
                    nextFood = gerarCoordenadaAleatoria();
                while (!this.checkIsEmpty(snake, nextFood)) {
                    nextFood = gerarCoordenadaAleatoria()
                }
                this.setState({
                    superFood: nextFood
                })
            }

            if ((this.state.snakeDots.length - 2) % 15 === 0) {
                this.setState({
                    superFood: { left: -10, top: -10 }
                })
            }
        }
        if (cabecaSnake[0] == superFood.left && cabecaSnake[1] == superFood.top) {
            if(this.props.modernGame)this.setState({ superSnakeCount: 150 });         
            this.increaseSnake(true);
            this.checkPoints(true);
            this.setState({
                superFood: { left: -10, top: -10 },
            });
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

    checkPoints(superClassicFood: boolean) {
        this.setState({ nivel: this.state.nivel + 1 });
        let multiplicador = 1;
        if(this.props.modernGame){
            if (this.state.superSnake) multiplicador = 2;
        }
        else if(superClassicFood) multiplicador = 3;
        if (this.state.points == 0) {
            this.setState({ points: this.state.points + (2 * multiplicador) });
        }
        else if (this.state.nivel > 0 && this.state.nivel <= 10) {
            this.setState({ points: this.state.points + (5 * multiplicador) });
        }
        else if (this.state.nivel > 10 && this.state.nivel <= 30) {
            this.setState({ points: this.state.points + (10 * multiplicador) });
        }
        else if (this.state.nivel > 30) {
            this.setState({ points: this.state.points + (15 * multiplicador) });
        }
    }

    increaseSnake(superClassicFood: boolean) {
        let novaSnake = [...this.state.snakeDots];
        let ultimaPosicao = [this.state.snakeDots[0][0], this.state.snakeDots[0][1]];

        if(!this.props.modernGame && superClassicFood){
            novaSnake.unshift(ultimaPosicao, ultimaPosicao, ultimaPosicao);
        }

        if (this.state.superSnake) {
            novaSnake.unshift(ultimaPosicao, ultimaPosicao);
        }
        else {
            novaSnake.unshift(ultimaPosicao);
        }

        this.setState({
            snakeDots: novaSnake
        });

        if (this.state.speed > 50) {
            this.setState({ speed: this.state.speed - 10 });
        }

    }

    async pauseGame() {
        clearInterval(this.state.intervalId);
    }

    private GameOver(mensagem: string) {
        clearInterval(this.state.intervalId);

        if (this.state.nivel > 1 || this.state.points > 0) {
            this.savePoints();
        }

        swal({
            title: "Game Over!!",
            text: mensagem,
            icon: "error",
            buttons: ["Cancelar", "Placar!"],
        }).then((willDelete) => {
            if (willDelete) {
                this.props.returnHistory("/placar");
            } else {
                this.props.returnHistory();
            }
        });
    }

    render() {
        return (
            <GamePanelStyled>
                {/* <Button function={this.pauseGame}>
                    Pause
                </Button> */}
                <PlacarCanto>{this.state.points}</PlacarCanto>
                <Snake {...this.state} />
                <Food {...this.state.food} />
                <SuperFood {...this.state.superFood} />
            </GamePanelStyled>
        );
    }
}

export default Game;