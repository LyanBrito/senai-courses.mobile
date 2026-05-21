import React from "react";
import {
    Modal, View, Text, TouchableOpacity,
    ScrollView, Linking, Alert
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Course, AREA_LABELS } from "@/types/types";
import { StarRating } from "./StarRating";

interface Props {
    course: Course | null;
    visible: boolean;
    onClose: () => void;
    onEnroll: (course: Course) => void;
}

export function CourseModal({ course, visible, onClose, onEnroll }: Props) {
    if (!course) return null;

    const handleContact = () => {
        Linking.openURL("mailto:contato@senaisuico.com.br?subject=Informações sobre " + course.title);
    };

    return (
        <Modal
            visible={visible}
            animationType="slide"
            transparent
            onRequestClose={onClose}
        >
            <View className="flex-1 bg-black/40 justify-end">
                <View className="bg-white rounded-t-3xl max-h-[88%]">
                    {/* Drag handle */}
                    <View className="w-10 h-1 bg-gray-300 rounded-full mx-auto mt-3 mb-1" />

                    <ScrollView showsVerticalScrollIndicator={false}>
                        {/* Header */}
                        <View className="px-5 pt-2 pb-4 flex-row items-start justify-between">
                            <View className="flex-1 mr-3">
                                <Text className="text-xs font-semibold text-sky-700 bg-sky-100 px-2 py-1 rounded-full self-start mb-2">
                                    {AREA_LABELS[course.area]}
                                </Text>
                                <Text className="text-xl font-medium text-gray-900 leading-6 mb-1">
                                    {course.title}
                                </Text>
                                <Text className="text-sm text-gray-500 leading-5 mb-3">
                                    {course.subtitle}
                                </Text>
                                <StarRating rating={course.rating} count={course.ratingCount} />
                            </View>
                            <TouchableOpacity
                                onPress={onClose}
                                className="w-8 h-8 rounded-full bg-gray-100 items-center justify-center"
                                accessibilityLabel="Fechar"
                            >
                                <Ionicons name="close" size={16} color="#6b7280" />
                            </TouchableOpacity>
                        </View>

                        <View className="h-px bg-gray-100 mx-5" />

                        {/* Meta grid */}
                        <View className="flex-row gap-3 px-5 py-4">
                            <View className="flex-1 bg-gray-50 rounded-xl p-3">
                                <Ionicons name="time-outline" size={18} color="#00c6a7" />
                                <Text className="text-xs text-gray-400 mt-1 uppercase tracking-wide">Duração</Text>
                                <Text className="text-sm font-medium text-gray-900">{course.duracao}</Text>
                            </View>
                            <View className="flex-1 bg-gray-50 rounded-xl p-3">
                                <Ionicons name="bar-chart-outline" size={18} color="#00c6a7" />
                                <Text className="text-xs text-gray-400 mt-1 uppercase tracking-wide">Nível</Text>
                                <Text className="text-sm font-medium text-gray-900">{course.nivel}</Text>
                            </View>
                        </View>

                        {/* Professor */}
                        <Text className="text-xs font-medium text-gray-400 uppercase tracking-wide px-5 mb-3">
                            Professor
                        </Text>
                        <View className="flex-row items-center gap-3 px-5 mb-4">
                            <View className="w-10 h-10 rounded-full bg-primary items-center justify-center"
                                  style={{ backgroundColor: "#1a1a2e" }}>
                                <Text className="text-white text-sm font-semibold">
                                    {course.professor.split(" ").map(w => w[0]).join("").substring(0, 2)}
                                </Text>
                            </View>
                            <View>
                                <Text className="text-sm font-medium text-gray-900">{course.professor}</Text>
                                <Text className="text-xs text-gray-400">Instrutor SENAI</Text>
                            </View>
                        </View>

                        {/* Descrição */}
                        <Text className="text-xs font-medium text-gray-400 uppercase tracking-wide px-5 mb-2">
                            Sobre o curso
                        </Text>
                        <Text className="text-sm text-gray-600 leading-6 px-5 mb-5">
                            {course.descricao}
                        </Text>

                        {/* Ações */}
                        <View className="px-5 pb-8 gap-3">
                            <TouchableOpacity
                                className="bg-gray-900 rounded-xl py-4 flex-row items-center justify-center gap-2"
                                onPress={() => onEnroll(course)}
                                accessibilityLabel="Realizar matrícula"
                                accessibilityRole="button"
                            >
                                <Ionicons name="school-outline" size={18} color="#fff" />
                                <Text className="text-white text-sm font-medium">Realizar Matrícula</Text>
                            </TouchableOpacity>

                            <TouchableOpacity
                                className="border border-gray-900 rounded-xl py-4 flex-row items-center justify-center gap-2"
                                onPress={handleContact}
                                accessibilityLabel="Contato com a escola"
                                accessibilityRole="button"
                            >
                                <Ionicons name="call-outline" size={18} color="#1a1a2e" />
                                <Text className="text-gray-900 text-sm font-medium">Contato com a Escola</Text>
                            </TouchableOpacity>
                        </View>
                    </ScrollView>
                </View>
            </View>
        </Modal>
    );
}