import React, { useEffect, useState, useCallback } from "react";
import {
    View, Text, FlatList, ActivityIndicator, Alert
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Course, AreaKey } from "@/types/types";
import { getAllCourses, getCoursesByArea, enrollStudent } from "@/services/courseService";
import { CourseCard } from "@/components/CourseCard";
import { CourseModal } from "@/components/CourseModal";
import { AreaFilter } from "@/components/AreaFilter";
import { SearchBar } from "@/components/SearchBar";

export function HomeScreen() {
    const [courses, setCourses] = useState<Course[]>([]);
    const [filtered, setFiltered] = useState<Course[]>([]);
    const [area, setArea] = useState<AreaKey | "all">("all");
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
    const [enrollCourse, setEnrollCourse] = useState<Course | null>(null);

    const load = useCallback(async () => {
        setLoading(true);
        const data = area === "all"
            ? await getAllCourses()
            : await getCoursesByArea(area);
        setCourses(data);
        setLoading(false);
    }, [area]);

    useEffect(() => { load(); }, [load]);

    useEffect(() => {
        const q = search.toLowerCase();
        setFiltered(
            courses.filter(
                c => c.title.toLowerCase().includes(q) || c.subtitle.toLowerCase().includes(q)
            )
        );
    }, [courses, search]);

    return (
        <SafeAreaView className="flex-1 bg-surface">
            {/* Header */}
            <View className="bg-primary px-4 pb-4">
    <View className="flex-row items-center gap-3 mb-1">
    <View className="w-9 h-9 rounded-xl bg-accent items-center justify-center">
    <Text className="text-white font-bold text-sm">SB</Text>
    </View>
    <View>
    <Text className="text-white font-medium text-sm">SENAI Suíço Brasileira</Text>
    <Text className="text-gray-400 text-xs">Cursos de Desenvolvimento</Text>
    </View>
    </View>
    <Text className="text-white text-lg font-medium mt-3 leading-6">
        Impulsione sua{"\n"}
    <Text className="text-accent">carreira em tech</Text>
    </Text>
    <Text className="text-gray-400 text-xs mt-1">
        {filtered.length} cursos disponíveis
    </Text>
    </View>

    <SearchBar value={search} onChangeText={setSearch} />

    <Text className="text-xs font-medium text-gray-400 uppercase tracking-wider px-4 pt-3 pb-1">
        Área
        </Text>
        <AreaFilter selected={area} onSelect={setArea} />

    {loading ? (
        <ActivityIndicator className="mt-8" color="#00c6a7" />
    ) : (
        <FlatList
            data={filtered}
        keyExtractor={item => String(item.id)}
        renderItem={({ item }) => (
        <CourseCard course={item} onPress={setSelectedCourse} />
    )}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 16 }}
        ListEmptyComponent={
            <Text className="text-center text-gray-400 mt-12">
        Nenhum curso encontrado
    </Text>
    }
        />
    )}

    <CourseModal
        course={selectedCourse}
    visible={!!selectedCourse}
    onClose={() => setSelectedCourse(null)}
    onEnroll={(c) => { setSelectedCourse(null); setEnrollCourse(c); }}
    />

    </SafeAreaView>
);
}