import styled, { keyframes } from "styled-components";
import { IFoodProps } from "../../interfaces/props/iFood";

const FoodAnimation = keyframes`
    0% { opacity: 1; }
    50% { opacity: 0.7; }
    100% { opacity: 0.5; }
`;

export const SuperFoodStyle = styled.div<IFoodProps>`
    position: absolute;
    width: 2.3% !important;
    height: 2.3% !important;
    background-color: #DAA520;
    border: 2px solid #B8860B;
    z-index: 2;
    border-radius: 50%;
    left: ${p => p.left}%;
    top: ${p => p.top}%;
    box-shadow: 0 0 10px aqua;
    animation: ${FoodAnimation} 3s ease-in-out infinite;
`;