import { useEffect, useState } from "react";
import Avatar from "../components/avatars/avatar";
import PlacarArea from "../components/placarArea/placarArea";
import PointsFirebase from "../models/firebase/pointsFirebase";
import PointsModel from "../models/pointsModel";
import { database } from "../services/firebase";

export function Placar() {
    const [points, setPoints] = useState<PointsModel[]>([]);

    function compareItens(firstvalue: any, secondvalue: any) {
        if (firstvalue.points < secondvalue.points) {
            return 1;
        }
        if (firstvalue.points > secondvalue.points) {
            return -1;
        }
        return 0;
    }

    useEffect(() => {
        const pointsReference = database.ref(`points`);

        pointsReference.on('value', room => {
            const databaseRoom = room.val();
            const firebasePoints: PointsFirebase = databaseRoom ?? {};

            const parsedPoints = Object.entries(firebasePoints).map(([key, value]) => {
                return {
                    authorId: key,
                    avatarUrl: value.avatarUrl,
                    nivel: value.nivel,
                    nome: value.nome,
                    points: value.points,
                    indice: 0
                }
            });

            var pointsOrdenados = parsedPoints.sort(compareItens);

            setPoints(pointsOrdenados);
        })

        return () => {
            pointsReference.off('value');
        }

    }, []);

    return (
        <PlacarArea>
            <>
                {points.map((user, i) => {
                    user.indice = i;
                    return (
                        <Avatar {...user} key={i} />
                        // <div>
                        //     <img src={user.avatarUrl} alt={user.nome} />
                        //     <span>{user.nome}</span>
                        // </div>
                    )
                })}
            </>
        </PlacarArea>
    );
}