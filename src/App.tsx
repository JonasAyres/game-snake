import { BrowserRouter, Route } from "react-router-dom";
import SnakeArea from "./components/snakeArea/snakeArea";
import { AuthProvider } from "./contexts/AuthProvider";
import { Home } from "./pages/Home";
import { Global, ThemeProvider, Themes } from "./styles";

function App() {
  return (
    <BrowserRouter>
      <ThemeProvider theme={Themes.DefaultTheme}>
        <AuthProvider>
          <Global {...Themes.DefaultTheme} />
          <SnakeArea>
            <Route path="/" exact component={Home} />
          </SnakeArea>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
