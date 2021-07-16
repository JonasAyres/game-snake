import superSnakeBorderProp from "../../models/props/superSnakeBorderProp";
import { SnakeAreaStyle } from "./snakeArea.styled";
import { WrapperSnakeAreaStyle } from "./wrapper.styled";

const SnakeArea: React.FC<superSnakeBorderProp> = (props) => {
    console.log(props.superBorder);
    return (
        <WrapperSnakeAreaStyle>
            <SnakeAreaStyle {...props.superBorder}>
                {props.children}
            </SnakeAreaStyle>
        </WrapperSnakeAreaStyle>
    );
}

export default SnakeArea;