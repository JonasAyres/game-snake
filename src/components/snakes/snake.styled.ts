import styled from "styled-components";
import { ISnakeProps } from "../../interfaces/props/iSnake";
import InitialState from "../../models/initialState";

type TempTeste = {
    ponto: number[]
    prop: any
}

export default TempTeste;

export const SnakeStyle = styled.div<TempTeste>`
    position: absolute;
    width: 2% !important;
    height: 2% !important;
    background-color: ${props => props.prop.superFood ? props.theme.colors.primary : "#fff"};
    border: 2px solid #189191;
    z-index: 2;
    border-radius: 50%;
    left: ${props => props.ponto[0]}%;
    top: ${props => props.ponto[1]}%;
`;