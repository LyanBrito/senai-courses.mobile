import { getDatabase } from "./database";
import { Course, AreaKey } from "@/types/types";

export async function getAllCourses(): Promise<Course[]> {
    const db = await getDatabase();
    return await db.getAllAsync<Course>(
        "SELECT * FROM courses WHERE ativa = 1 ORDER BY rating DESC"
    );
}

export async function getCoursesByArea(area: AreaKey): Promise<Course[]> {
    const db = await getDatabase();
    return await db.getAllAsync<Course>(
        "SELECT * FROM courses WHERE area = ? AND ativa = 1 ORDER BY rating DESC",
        [area]
    );
}

export async function enrollStudent(
    courseId: number,
    nome: string,
    email: string,
    telefone?: string
): Promise<void> {
    const db = await getDatabase();
    await db.runAsync(
        `INSERT INTO enrollments (courseId, nome, email, telefone, createdAt)
     VALUES (?, ?, ?, ?, ?)`,
        [courseId, nome, email, telefone ?? "", new Date().toISOString()]
    );
}