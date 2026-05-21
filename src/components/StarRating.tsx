import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface Props {
    rating: number;
    count?: number;
    size?: number;
}

export function StarRating({ rating, count, size = 14 }: Props) {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;

    return (
        <View className="flex-row items-center gap-1">
            {Array.from({ length: fullStars }).map((_, i) => (
                <Ionicons key={i} name="star" size={size} color="#f59e0b" />
            ))}
            {hasHalf && <Ionicons name="star-half" size={size} color="#f59e0b" />}
            {Array.from({ length: 5 - fullStars - (hasHalf ? 1 : 0) }).map((_, i) => (
                <Ionicons key={`e${i}`} name="star-outline" size={size} color="#f59e0b" />
            ))}
            {count !== undefined && (
                <Text className="text-xs text-gray-500 ml-1">
                    {rating.toFixed(1)} ({count.toLocaleString()})
                </Text>
            )}
        </View>
    );
}