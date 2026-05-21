import React from "react";
import { ScrollView, TouchableOpacity, Text } from "react-native";
import { AreaKey, AREA_LABELS } from "@/types/types";

interface Props {
    selected: AreaKey | "all";
    onSelect: (area: AreaKey | "all") => void;
}

const AREAS: Array<{ key: AreaKey | "all"; label: string }> = [
    { key: "all", label: "Todos" },
    { key: "fe", label: "Front-end" },
    { key: "be", label: "Back-end" },
    { key: "db", label: "Banco de Dados" },
    { key: "ui", label: "UI/UX" },
    { key: "sc", label: "Scrum" },
    { key: "dv", label: "DevOps" },
];

export function AreaFilter({ selected, onSelect }: Props) {
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{ paddingHorizontal: 16, gap: 8, paddingBottom: 12 }}
        >
            {AREAS.map(({ key, label }) => (
                <TouchableOpacity
                    key={key}
                    onPress={() => onSelect(key)}
                    className={`px-4 py-2 rounded-full border ${
                        selected === key
                            ? "bg-gray-900 border-gray-900"
                            : "bg-white border-gray-200"
                    }`}
                    accessibilityRole="button"
                    accessibilityState={{ selected: selected === key }}
                >
                    <Text
                        className={`text-xs font-medium ${
                            selected === key ? "text-white" : "text-gray-600"
                        }`}
                    >
                        {label}
                    </Text>
                </TouchableOpacity>
            ))}
        </ScrollView>
    );
}