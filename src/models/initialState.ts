import { ISnakeProps } from "../interfaces/props/iSnake";

type InitialState = {
  direction: string,
  speed: number,
  snakeDots: ISnakeProps[]
}

export default InitialState;