import { ISnakeProps } from "../interfaces/props/iSnake";

type InitialState = {
  food: () => void,
  superFood: { left: number, top: number },
  intervalId: number,
  direction: string,
  points: number,
  nivel: number,
  speed: number,
  snakeDots: [][]
}

export default InitialState;