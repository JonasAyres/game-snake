import { ISnakeProps } from "../../interfaces/props/iSnake";
import InitialState from "../../models/initialState";
import SnakeProp from "../../models/props/snakeProp";
import { SnakeStyle } from "./snake.styled";

const Snake: React.FC<any> = (props) => {
    return (
        <>
            {props.snakeDots.map((dot: number[], i: any) => {
                var propSnake: SnakeProp = {ponto: dot, prop: props}
                return (
                    <SnakeStyle {...propSnake} key={i} />
                )
            })
            }
        </>

    );
}

export default Snake;