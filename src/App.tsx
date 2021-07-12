import { Component } from "react";
import { BrowserRouter, Route } from "react-router-dom";
import SnakeArea from "./components/snakeArea/snakeArea";
import { AuthProvider } from "./contexts/AuthProvider";
import Game from "./pages/Game";
import { Home } from "./pages/Home";
import { Global, ThemeProvider, Themes } from "./styles";

class App extends Component {
  render() {
    return (
      <BrowserRouter>
        <ThemeProvider theme={Themes.DefaultTheme}>
          <AuthProvider>
            <Global {...Themes.DefaultTheme} />
            <SnakeArea>
              <Route path="/" exact component={Home} />
              <Route path="/game" component={Game} />
            </SnakeArea>
          </AuthProvider>
        </ThemeProvider>
      </BrowserRouter>
    );
  }
}

export default App;
