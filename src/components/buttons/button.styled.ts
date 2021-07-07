import styled from "styled-components";

export const ButtonStyle = styled.button`
    height: 50px;
    width: 45%;
    border-radius: 8px;
    font-weight: 500;
    background: ${props => props.theme.colors.secondary};
    color: #2ad8d6;
    padding: 0 32px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    border: 0;
    transition: filter 0.2s;
    
    & + button {
        margin-top: 8px;
    }
`;