import { ISnakeProps } from "../../interfaces/props/iSnake";
import { SnakeStyle } from "./snake.styled";

const Snake: React.FC<ISnakeProps> = (props) => {
    return (
        <SnakeStyle {...props} />
    );
}

export default Snake;