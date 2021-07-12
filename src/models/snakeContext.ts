import InitialState from "./initialState";

type SnakeContext = {
    initialState: InitialState;
    setSnakeState: () => Promise<void>;
};

export default SnakeContext;