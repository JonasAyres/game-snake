import PointsModel from "../../models/pointsModel";
import AvatarStyle from "./avatar.styled";

const Avatar: React.FC<PointsModel> = (props) => {
    return (
        <AvatarStyle {...props}>
            <img src={props.avatarUrl} alt={props.nome} />
            <span>
                <h5>{props.nome}</h5>
                <h6>
                    {props.points} Pontos
                </h6>
            </span>
            <div>
                <span>
                    {"Nivel"}
                    <h3>{props.nivel}</h3>
                </span>
            </div>
        </AvatarStyle>
    );
}

export default Avatar;