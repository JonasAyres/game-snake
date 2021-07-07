import { SnakeAreaStyle } from "./snakeArea.styled";

const SnakeArea: React.FC = (props) => {
    return (
        <SnakeAreaStyle>
            <div>
                {props.children}
            </div>
        </SnakeAreaStyle>
    );
}

export default SnakeArea;