import styled, { keyframes } from "styled-components";

const FoodAnimation = (props: any) => keyframes`
    0% { opacity: 1; }
    50% { opacity: 0.8; }
    100% { opacity: 0.7; }
    from {background-color: ${!props.useAnimation ? props.transparent : props.colorAnimation ? props.theme.colors.snakeColor : props.theme.colors.color}}
    to {background-color: transparent;}
    from {color: ${!props.colorAnimation && props.useAnimation ? props.theme.ranks.first : props.theme.colors.color}}
    to {color: ${props.colorAnimation && props.useAnimation ? props.theme.ranks.first : props.theme.colors.color}}
`;

export const ButtonStyle = styled.button`
    height: 50px;
    width: 45%;
    border-radius: 8px;
    font-weight: 500;
    background-color: transparent;
    color: #2ad8d6;
    padding: 0 32px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    border: 1px solid;
    box-shadow: 0 0 15px ${props => props.theme.colors.color};
    transition: filter 0.2s;
    animation: ${props => FoodAnimation(props)} 2s ease-in-out infinite;

    & + button {
        margin-top: 8px;
    }
`;