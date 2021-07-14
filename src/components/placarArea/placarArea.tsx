import { PlacarAreaStyle } from "./placarArea.styled";

const PlacarArea: React.FC = (props) => {
    return (
        <PlacarAreaStyle>
            {props.children}
        </PlacarAreaStyle>
    );
}

export default PlacarArea;