import styled from "styled-components";
import { ISnakeProps } from "../../interfaces/props/iSnake";

export const SnakeStyle = styled.div<[]>`
    position: absolute;
    width: 2% !important;
    height: 2% !important;
    background-color: #2dd3d3;
    border: 2px solid #189191;
    z-index: 2;
    border-radius: 50%;
    left: ${p => p[0]}%;
    top: ${p => p[1]}%;
`;