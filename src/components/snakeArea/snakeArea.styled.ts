import styled from "styled-components";
import superSnakeBorderProp from "../../models/props/superSnakeBorderProp";

export const SnakeAreaStyle = styled.div<superSnakeBorderProp>`
    display: flex;
    flex-direction: column;
    width: 100%;
    max-height: 800px;
    align-items: center;
    text-align: center;
    padding: 1rem;
    border: 2px solid ${props => props.superBorder || props.superBorder == undefined ? "#2ad8d6" : "#B0B001"};
    border-radius: 6px;
    overflow: hidden;
    box-shadow: 0 0 15px ${props => props.superBorder || props.superBorder == undefined ? "#2ad8d6" : "#B0B001"};

    > img {
        max-height: 20rem;
        width: auto;
        align-self: center;
        margin: 4rem;
    }

    @media(max-height: 800px) {
        max-height: 600px !important;
  }
`;