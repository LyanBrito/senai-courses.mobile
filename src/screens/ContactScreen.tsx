import React, { useState } from "react";
import {
    ScrollView, View, Text, TextInput,
    TouchableOpacity, Alert, Linking
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useForm, Controller } from "react-hook-form";
import { Ionicons } from "@expo/vector-icons";

interface FormData {
    nome: string;
    email: string;
    mensagem: string;
}

export function ContactScreen() {
    const { control, handleSubmit, reset, formState: { errors } } = useForm<FormData>();

    const onSubmit = (data: FormData) => {
        const body = encodeURIComponent(
            `Nome: ${data.nome}\nE-mail: ${data.email}\n\n${data.mensagem}`
        );
        Linking.openURL(`mailto:contato@senaisuico.com.br?subject=Contato via App&body=${body}`);
        reset();
        Alert.alert("Mensagem enviada!", "Retornaremos em até 2 dias úteis.");
    };

    return (
        <SafeAreaView className="flex-1 bg-white">
            <ScrollView contentContainerStyle={{ padding: 20 }}>
                <Text className="text-xl font-medium text-gray-900 mb-1">Fale Conosco</Text>
                <Text className="text-sm text-gray-500 mb-6">
                    Dúvidas, matrículas ou parcerias — estamos aqui.
                </Text>

                {/* Info cards */}
                {[
                    { icon: "mail-outline", label: "E-mail", value: "contato@senaisuico.com.br" },
                    { icon: "call-outline", label: "Telefone", value: "(11) 3322-4455" },
                    { icon: "time-outline", label: "Horário", value: "Seg–Sex, 8h–18h" },
                ].map(item => (
                    <View key={item.label} className="flex-row items-center gap-3 bg-gray-50 rounded-xl p-3 mb-3">
                        <Ionicons name={item.icon as any} size={20} color="#00c6a7" />
                        <View>
                            <Text className="text-xs text-gray-400">{item.label}</Text>
                            <Text className="text-sm text-gray-800">{item.value}</Text>
                        </View>
                    </View>
                ))}

                <Text className="text-sm font-medium text-gray-700 mt-4 mb-4">
                    Ou envie uma mensagem:
                </Text>

                {/* Formulário */}
                <Controller
                    control={control}
                    name="nome"
                    rules={{ required: "Informe seu nome" }}
                    render={({ field: { onChange, value } }) => (
                        <View className="mb-3">
                            <Text className="text-xs text-gray-500 mb-1">Nome completo *</Text>
                            <TextInput
                                value={value}
                                onChangeText={onChange}
                                placeholder="Seu nome"
                                className="border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800"
                            />
                            {errors.nome && (
                                <Text className="text-xs text-red-500 mt-1">{errors.nome.message}</Text>
                            )}
                        </View>
                    )}
                />

                <Controller
                    control={control}
                    name="email"
                    rules={{
                        required: "Informe seu e-mail",
                        pattern: { value: /\S+@\S+\.\S+/, message: "E-mail inválido" },
                    }}
                    render={({ field: { onChange, value } }) => (
                        <View className="mb-3">
                            <Text className="text-xs text-gray-500 mb-1">E-mail *</Text>
                            <TextInput
                                value={value}
                                onChangeText={onChange}
                                placeholder="seu@email.com"
                                keyboardType="email-address"
                                autoCapitalize="none"
                                className="border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800"
                            />
                            {errors.email && (
                                <Text className="text-xs text-red-500 mt-1">{errors.email.message}</Text>
                            )}
                        </View>
                    )}
                />

                <Controller
                    control={control}
                    name="mensagem"
                    rules={{ required: "Escreva sua mensagem" }}
                    render={({ field: { onChange, value } }) => (
                        <View className="mb-5">
                            <Text className="text-xs text-gray-500 mb-1">Mensagem *</Text>
                            <TextInput
                                value={value}
                                onChangeText={onChange}
                                placeholder="Como podemos ajudar?"
                                multiline
                                numberOfLines={4}
                                textAlignVertical="top"
                                className="border border-gray-200 rounded-xl px-4 py-3 text-sm text-gray-800 h-28"
                            />
                            {errors.mensagem && (
                                <Text className="text-xs text-red-500 mt-1">{errors.mensagem.message}</Text>
                            )}
                        </View>
                    )}
                />

                <TouchableOpacity
                    onPress={handleSubmit(onSubmit)}
                    className="bg-gray-900 rounded-xl py-4 flex-row items-center justify-center gap-2"
                    accessibilityRole="button"
                >
                    <Ionicons name="send-outline" size={16} color="#fff" />
                    <Text className="text-white text-sm font-medium">Enviar Mensagem</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
}