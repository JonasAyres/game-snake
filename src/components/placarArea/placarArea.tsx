import { BackPlacar } from "./backPlacar.styled";
import { PlacarAreaStyle } from "./placarArea.styled";
import { GiReturnArrow } from "react-icons/gi";

const PlacarArea: React.FC = (props) => {
    return (
        <>
            <PlacarAreaStyle>
                <BackPlacar>
                    <GiReturnArrow />
                </BackPlacar>
                {props.children}
            </PlacarAreaStyle>
        </>
    );
}

export default PlacarArea;