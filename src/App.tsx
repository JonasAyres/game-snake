import { Component } from "react";
import { BrowserRouter, Route } from "react-router-dom";
import PlacarArea from "./components/placarArea/placarArea";
import SnakeArea from "./components/snakeArea/snakeArea";
import { AuthProvider } from "./contexts/AuthProvider";
import Game from "./pages/Game";
import { GameAutenticacao } from "./pages/GameAutenticacao";
import { Home } from "./pages/Home";
import { Placar } from "./pages/Placar";
import { Global, ThemeProvider, Themes } from "./styles";

class App extends  Component {
  render() {
    return (
      <BrowserRouter>
        <ThemeProvider theme={Themes.DefaultTheme}>
          <AuthProvider>
            <Global {...Themes.DefaultTheme} />
            <Route path="/" exact component={Home} />
            <Route path="/game" component={GameAutenticacao} />
            <Route path="/placar" component={Placar} />
          </AuthProvider>
        </ThemeProvider>
      </BrowserRouter>
    );
  }
}

export default App;
