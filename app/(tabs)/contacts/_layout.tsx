import { Stack } from "expo-router";
import { useTheme } from "@/context/ThemeContext";

export const unstable_settings = { initialRouteName: "index" };

export default function ContactsLayout() {
  const { colors } = useTheme();

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.tabBar },
        headerTintColor: colors.text,
        contentStyle: { backgroundColor: colors.background },
      }}
    >
      <Stack.Screen name="index" options={{ title: "Contacts" }} />
    </Stack>
  );
}
