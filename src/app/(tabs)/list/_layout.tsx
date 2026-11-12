import { Stack } from "expo-router";

import { useTheme } from "../../../context/themeContext";

export default function ListLayout() {
  const { colors } = useTheme();

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.background },
        headerTintColor: colors.text,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="create" options={{ title: "Create List" }} />
      <Stack.Screen name="[id]" options={{ title: "Shopping List" }} />
    </Stack>
  );
}
