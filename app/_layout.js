import { Stack } from "expo-router";
import { MissionProvider } from "../context/MissionContext";

export default function RootLayout() {
  return (
    <MissionProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "#08111f" },
          headerTintColor: "#ffffff",
          headerTitleStyle: { fontWeight: "bold" },
          contentStyle: { backgroundColor: "#050b14" }
        }}
      >
        <Stack.Screen name="index" options={{ title: "Mission Control" }} />
        <Stack.Screen name="mission" options={{ title: "Atualizar Missão" }} />
        <Stack.Screen name="settings" options={{ title: "Configurações" }} />
      </Stack>
    </MissionProvider>
  );
}
