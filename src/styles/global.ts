import { createGlobalStyle } from "styled-components";
import { ITheme } from "../interfaces/iTheme";

const Global = createGlobalStyle<ITheme>`*{
    margin:0;
    padding:0;
    box-sizing: border-box;

    body{ 
        background: ${p => p.colors.primary};
    }

    body, input, textarea, button{
        font: 500 1rem Lexend, sans-serif;
        color: ${p => p.colors.secondary};
    }
}`;

export default Global;