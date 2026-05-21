import React from "react";
import {ScrollView, View, Text, Linking} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import {Ionicons} from "@expo/vector-icons";

export function AboutScreen() {
    return (
        <SafeAreaView className="flex-1 bg-white">
            <ScrollView contentContainerStyle={{padding: 20}}>
                <View className="items-center mb-6">
                    <View className="w-20 h-20 rounded-2xl bg-gray-900 items-center justify-center mb-3">
                        <Text className="text-white text-3xl font-bold">SB</Text>
                    </View>
                    <Text className="text-xl font-medium text-gray-900">SENAI Suíço Brasileira</Text>
                    <Text className="text-sm text-gray-500 text-center mt-1">
                        Excelência em formação tecnológica desde 1954
                    </Text>
                </View>

                <View className="bg-gray-50 rounded-2xl p-4 mb-4">
                    <Text className="text-sm font-medium text-gray-900 mb-2">Nossa Missão</Text>
                    <Text className="text-sm text-gray-600 leading-6">
                        Formar profissionais de tecnologia com excelência técnica e visão de mercado,
                        através de metodologias ativas e parceiros industriais de ponta.
                    </Text>
                </View>

                <View className="bg-gray-50 rounded-2xl p-4 mb-4">
                    <Text className="text-sm font-medium text-gray-900 mb-3">Números</Text>
                    {[
                        {icon: "people-outline", value: "15.000+", label: "Alunos formados"},
                        {icon: "book-outline", value: "80+", label: "Cursos ativos"},
                        {icon: "business-outline", value: "200+", label: "Empresas parceiras"},
                        {icon: "trophy-outline", value: "95%", label: "Taxa de empregabilidade"},
                    ].map(item => (
                        <View key={item.label} className="flex-row items-center gap-3 mb-3">
                            <Ionicons name={item.icon as any} size={20} color="#00c6a7"/>
                            <Text className="text-base font-medium text-gray-900">{item.value}</Text>
                            <Text className="text-sm text-gray-500">{item.label}</Text>
                        </View>
                    ))}
                </View>

                <View className="bg-gray-50 rounded-2xl p-4">
                    <Text className="text-sm font-medium text-gray-900 mb-3">Localização</Text>
                    <Text className="text-sm text-gray-600">
                        Rua da Consolação, 247{"\n"}
                        Consolação — São Paulo, SP{"\n"}
                        CEP: 01301-000
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}