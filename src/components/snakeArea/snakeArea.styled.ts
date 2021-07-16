import styled from "styled-components";

export const SnakeAreaStyle = styled.div`
    display: flex;
    flex-direction: column;
    width: 100%;
    max-height: 800px;
    align-items: center;
    text-align: center;
    padding: 1rem;
    border: 2px solid #2ad8d6;
    border-radius: 6px;
    overflow: hidden;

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