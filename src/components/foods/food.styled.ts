import styled, { keyframes } from "styled-components";
import { IFoodProps } from "../../interfaces/props/iFood";

const FoodAnimation = keyframes`
    0% { opacity: 1; }
    50% { opacity: 0.7; }
    100% { opacity: 0.5; }
`;

export const FoodStyle = styled.div<IFoodProps>`
    position: absolute;
    width: 2% !important;
    height: 2% !important;
    background-color:#f27474;;
    border: 2px solid #E06867;
    z-index: 2;
    border-radius: 50%;
    left: ${p => p.left}%;
    top: ${p => p.top}%;
    box-shadow: 0 0 10px aqua;
    animation: ${FoodAnimation} 3s ease-in-out infinite;
`;