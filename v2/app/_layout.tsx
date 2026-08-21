import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack>
    <Stack.Screen name="last-session" options={{ headerTitle: "Letzte Session" }} />
    <Stack.Screen name="current-session" options={{ headerTitle: "Session" }} />
    <Stack.Screen name="general-stats" options={{ headerTitle: "Allgemeine Stats" }} />
  </Stack>;
}
