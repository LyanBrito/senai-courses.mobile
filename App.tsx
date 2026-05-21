import React, { useEffect, useState } from "react";
import { View, Text } from "react-native";
import { getDatabase, createTables } from "@/services/database";
import { seedDatabase } from "@/database/seed";
import { AppNavigator } from "@/navigation/AppNavigator";

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function init() {
      const db = await getDatabase();
      await createTables(db);
      await seedDatabase(db);
      setReady(true);
    }
    init();
  }, []);

  if (!ready) {
    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
          <Text>Carregando...</Text>
        </View>
    );
  }

  return <AppNavigator />;
}