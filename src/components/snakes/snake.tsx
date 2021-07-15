import { ISnakeProps } from "../../interfaces/props/iSnake";
import InitialState from "../../models/initialState";
import TempTeste, { SnakeStyle } from "./snake.styled";

const Snake: React.FC<any> = (props) => {
    return (
        <>
            {props.snakeDots.map((dot: number[], i: any) => {
                var temp = {
                    ponto: dot,
                    prop: props
                } as TempTeste;
                return (
                    <SnakeStyle {...temp} key={i} />
                )
            })
            }
        </>

    );
}

export default Snake;