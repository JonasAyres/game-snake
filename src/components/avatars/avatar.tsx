import PointsModel from "../../models/pointsModel";
import AvatarStyle from "./avatar.styled";

const Avatar: React.FC<PointsModel> = (props) => {
    return (
        <AvatarStyle>
            <img src={props.avatarUrl} alt={props.nome} />
            <span>
                <h5>{props.nome}</h5>
                <span>
                    {props.points} Pontos
                </span>
            </span>
            <span>
                {"Nivel"}
                <h3>{props.nivel}</h3>
            </span>
        </AvatarStyle>
    );
}

export default Avatar;