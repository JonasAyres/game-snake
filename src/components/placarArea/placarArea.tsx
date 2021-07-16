import { BackPlacar } from "./backPlacar.styled";
import { PlacarAreaStyle } from "./placarArea.styled";
import { IoArrowBackCircleOutline } from "react-icons/io5";
import { useHistory } from "react-router-dom";

const PlacarArea: React.FC = (props) => {
    const history = useHistory();

    async function home() {
        history.push('/');
    }

    return (
        <>
            <PlacarAreaStyle>
                <BackPlacar onClick={home} >
                    <IoArrowBackCircleOutline />
                </BackPlacar>
                {props.children}
            </PlacarAreaStyle>
        </>
    );
}

export default PlacarArea;