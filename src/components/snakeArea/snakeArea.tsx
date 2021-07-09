import { SnakeAreaStyle } from "./snakeArea.styled";
import { WrapperSnakeAreaStyle } from "./wrapper.styled";

const SnakeArea: React.FC = (props) => {
    return (
        <WrapperSnakeAreaStyle>
            <SnakeAreaStyle>
                {props.children}
            </SnakeAreaStyle>
        </WrapperSnakeAreaStyle>
    );
}

export default SnakeArea;