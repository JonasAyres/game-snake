import styled from "styled-components";

export const SnakeAreaStyle = styled.main`
    flex: 8;
    padding: 0 32px;
    margin: 0 auto;
    max-width: 800px;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100vh;
    
    div {
        display: flex;
        flex-direction: column;
        width: 100%;
        max-height: 800px;
        align-items: center;
        text-align: center;
        padding: 1rem;
        border: 2px solid #2ad8d6;

        > img {
            max-height: 30rem;
            width: auto;
            align-self: center;
            margin: 4rem;
        }
    }
    
`;