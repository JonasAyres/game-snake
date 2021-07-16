import styled, { keyframes } from "styled-components";

type TempTeste = {
    ponto: number[]
    prop: any
}

export default TempTeste;

export const SnakeStyle = styled.div<TempTeste>`
    position: absolute;
    width: 2% !important;
    height: 2% !important;
    background-color: ${props => props.prop.superSnake ? "#FAFA00" : "#2dd3d3"};
    border: 2px solid ${props => props.prop.superSnake ? "#B0B001" : "#189191"};
    z-index: 2;
    border-radius: 50%;
    left: ${props => props.ponto[0]}%;
    top: ${props => props.ponto[1]}%;
`;