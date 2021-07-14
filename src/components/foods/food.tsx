import { IFoodProps } from "../../interfaces/props/iFood";
import { FoodStyle } from "./food.styled";

const Food: React.FC<IFoodProps> = (props) => {
    return (
        <FoodStyle {...props} />
    );
}

export default Food;