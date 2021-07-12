import { ISnakeProps } from "../../interfaces/props/iSnake";
import InitialState from "../../models/initialState";
import { SnakeStyle } from "./snake.styled";

const Snake: React.FC<any> = (props) => {
    return (
        <>
            {props.snakeDots.map((dot:any, i:any) => {
                return (
                    <SnakeStyle {...dot} key={i} />
                )
            })
            }
        </>

    );
}

export default Snake;