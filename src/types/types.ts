export interface Course {
    id: number;
    title: string;
    subtitle: string;
    area: "fe" | "be" | "db" | "ui" | "sc" | "dv";
    nivel: "Iniciante" | "Intermediário" | "Avançado";
    duracao: string;
    professor: string;
    rating: number;
    ratingCount: number;
    descricao: string;
    ativa: boolean;
}

export type AreaKey = Course["area"];

export const AREA_LABELS: Record<AreaKey, string> = {
    fe: "Front-end",
    be: "Back-end",
    db: "Banco de Dados",
    ui: "UI/UX",
    sc: "Scrum",
    dv: "DevOps",
};