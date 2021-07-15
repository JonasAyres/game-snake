type PointsFirebase = Record<string, {
    authorId: string;
    avatarUrl: string;
    nivel: number;
    nome: string;
    points: number;
    indices?: number;
}>;

export default PointsFirebase;