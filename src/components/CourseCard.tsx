import React from "react";
import { TouchableOpacity, View, Text } from "react-native";
import { Course, AREA_LABELS } from "@/types/types";
import { StarRating } from "./StarRating";

interface Props {
    course: Course;
    onPress: (course: Course) => void;
}

const AREA_COLORS: Record<string, string> = {
    fe: "bg-sky-100 text-sky-700",
    be: "bg-violet-100 text-violet-700",
    db: "bg-green-100 text-green-700",
    ui: "bg-pink-100 text-pink-700",
    sc: "bg-orange-100 text-orange-700",
    dv: "bg-cyan-100 text-cyan-700",
};

const NIVEL_COLORS: Record<string, string> = {
    Iniciante: "bg-green-100 text-green-700",
    Intermediário: "bg-orange-100 text-orange-700",
    Avançado: "bg-violet-100 text-violet-700",
};

export function CourseCard({ course, onPress }: Props) {
    return (
        <TouchableOpacity
            className="bg-white rounded-2xl border border-gray-100 overflow-hidden mb-3 active:scale-95"
            onPress={() => onPress(course)}
            accessibilityLabel={`Curso: ${course.title}`}
            accessibilityRole="button"
        >
            <View className="px-4 pt-3 pb-2 flex-row items-start justify-between">
                <Text
                    className={`text-xs font-semibold px-2 py-1 rounded-full ${AREA_COLORS[course.area]}`}
                >
                    {AREA_LABELS[course.area]}
                </Text>
                <StarRating rating={course.rating} size={12} />
            </View>

            <Text className="text-sm font-medium text-gray-900 px-4 mb-1 leading-5">
                {course.title}
            </Text>
            <Text className="text-xs text-gray-500 px-4 mb-3 leading-4">
                {course.subtitle}
            </Text>

            <View className="flex-row items-center justify-between px-4 py-2 bg-gray-50 border-t border-gray-100">
                <View className="flex-row gap-4">
                    <Text className="text-xs text-gray-500">⏱ {course.duracao}</Text>
                    <Text className="text-xs text-gray-500">
                        👤 {course.professor.split(" ")[0]}
                    </Text>
                </View>
                <Text
                    className={`text-xs font-medium px-2 py-0.5 rounded-lg ${NIVEL_COLORS[course.nivel]}`}
                >
                    {course.nivel}
                </Text>
            </View>
        </TouchableOpacity>
    );
}