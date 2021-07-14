type PointsFirebase = Record<string, {
    authorId: string;
    avatarUrl: string;
    nivel: number;
    nome: string;
    points: number;
}>;

export default PointsFirebase;