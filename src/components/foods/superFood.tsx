import { IFoodProps } from "../../interfaces/props/iFood";
import { SuperFoodStyle } from "./superFood.styled";

const SuperFood: React.FC<IFoodProps> = (props) => {
    return (
        <SuperFoodStyle {...props} />
    );
}

export default SuperFood;