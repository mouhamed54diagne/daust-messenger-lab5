import { Tabs } from "expo-router";
import { FavouritesProvider } from "@/context/FavouritesContext";
import { useTheme } from "@/context/ThemeContext";

export default function TabsLayout() {
  const { colors } = useTheme();

  return (
    <FavouritesProvider>
      <Tabs
        screenOptions={{
          headerStyle: { backgroundColor: colors.tabBar },
          headerTintColor: colors.text,
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.subtext,
          tabBarStyle: {
            backgroundColor: colors.tabBar,
            borderTopColor: colors.border,
          },
        }}
      >
        <Tabs.Screen name="index" options={{ title: "Home" }} />
        <Tabs.Screen name="favourites" options={{ title: "Favourites" }} />
        <Tabs.Screen
          name="contacts"
          options={{ title: "Contacts", headerShown: false }}
        />
      </Tabs>
    </FavouritesProvider>
  );
}
