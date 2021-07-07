import { IButtonProps } from "../../interfaces/props/IButton";
import { ButtonStyle } from "./button.styled";

const Button: React.FC<IButtonProps> = (props) => {
    return (
        <ButtonStyle {...props} onClick={props.function}>
            {props.children}
        </ButtonStyle>
    );
}

export default Button;