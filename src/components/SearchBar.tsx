import React from "react";
import { View, TextInput } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface Props {
    value: string;
    onChangeText: (text: string) => void;
}

export function SearchBar({ value, onChangeText }: Props) {
    return (
        <View className="flex-row items-center bg-white border border-gray-200 rounded-xl px-3 py-2 mx-4 mt-3">
            <Ionicons name="search-outline" size={16} color="#9ca3af" />
            <TextInput
                value={value}
                onChangeText={onChangeText}
                placeholder="Buscar cursos..."
                placeholderTextColor="#9ca3af"
                className="flex-1 ml-2 text-sm text-gray-700"
                accessibilityLabel="Campo de busca de cursos"
            />
        </View>
    );
}