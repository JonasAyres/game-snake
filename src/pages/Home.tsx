import snakeImage from '../assets/images/snake.svg'
import Button from '../components/buttons/button';
import { UseAuth } from '../hooks/useAuth';

export function Home() {
    const { user, signInWithGoogle } = UseAuth();

    async function loginGame() {
        if (!user) {
            await signInWithGoogle();
        }
    }

    return (
        <>
            <img src={snakeImage} alt="Snake" />
            <Button function={loginGame}>
                Novo Jogo
            </Button>
            <Button>
                Placar
            </Button>
        </>
    );
}