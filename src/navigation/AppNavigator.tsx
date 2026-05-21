import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { HomeScreen } from "@/screens/HomeScreen";
import { AboutScreen } from "@/screens/AboutScreen";
import { ContactScreen } from "@/screens/ContactScreen";

const Tab = createBottomTabNavigator();
export function AppNavigator() {
    return (
        <NavigationContainer>
            <Tab.Navigator
                screenOptions={({ route }) => ({
                    headerShown: false,
                    tabBarShowLabel: true,
                    tabBarStyle: {
                        backgroundColor: "#ffffff",
                        borderTopColor: "#f0f0f0",
                        borderTopWidth: 0.5,
                    },
                    tabBarActiveTintColor: "#1a1a2e",
                    tabBarInactiveTintColor: "#9ca3af",
                    tabBarIcon: ({ color, size, focused }) => {
                        const icons: Record<string, string> = {
                            Início: focused ? "home" : "home-outline",
                            Cursos: focused ? "book" : "book-outline",
                            Escola: focused ? "business" : "business-outline",
                            Contato: focused ? "chatbubble" : "chatbubble-outline",
                        };
                        return <Ionicons name={icons[route.name] as any} size={size} color={color} />;
                    },
                })}
            >
                <Tab.Screen name="Início" component={HomeScreen} />
                <Tab.Screen name="Escola" component={AboutScreen} />
                <Tab.Screen name="Contato" component={ContactScreen} />
            </Tab.Navigator>
        </NavigationContainer>
    );
}