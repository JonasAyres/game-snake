import { IThemeContext } from "../interfaces/iThemeContext";
import { ThemeProvider as StyledThemeProvider } from "styled-components";

export const ThemeProvider: React.FC<IThemeContext> = ({ children, theme }) => {
    return <StyledThemeProvider theme={theme}>
        {children}
    </StyledThemeProvider>
}