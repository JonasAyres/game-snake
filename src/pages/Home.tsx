import { useHistory } from 'react-router-dom';
import snakeImage from '../assets/images/snake.svg'
import Button from '../components/buttons/button';
import SnakeArea from '../components/snakeArea/snakeArea';
import { UseAuth } from '../hooks/useAuth';

export function Home() {
    const history = useHistory();
    const { user, signInWithGoogle } = UseAuth();

    async function loginGame() {
        if (!user) {
            await signInWithGoogle();
        }

        history.push('/game', {modern: false});
    }

    async function loginGameModerno() {
        if (!user) {
            await signInWithGoogle();
        }

        history.push('/game', {modern: true});
    }


    async function placar() {
        history.push('/placar');
    }

    return (
        <SnakeArea>
            <img src={snakeImage} alt="Snake" />
            <Button useAnimation function={loginGame}>
                Novo Jogo Classico
            </Button>
            <Button function={loginGameModerno}>
                Novo Jogo
            </Button>
            <Button function={placar}>
                Placar
            </Button>
        </SnakeArea>
    );
}