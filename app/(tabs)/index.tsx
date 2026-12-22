import { View, Text, Pressable, StyleSheet } from "react-native";
import { useTheme } from "@/context/ThemeContext";
import { useFavourites } from "@/context/FavouritesContext";

export default function Home() {
  const { colors, isDark, toggleTheme } = useTheme();
  const { ids } = useFavourites();

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.primary }]}>
        DAUST Messenger
      </Text>
      <Text style={[styles.subtitle, { color: colors.subtext }]}>
        {ids.length === 0
          ? "No favourites yet — star a contact to save them."
          : `${ids.length} favourite contact(s) active in memory.`}
      </Text>

      <Pressable
        style={[
          styles.themeButton,
          { backgroundColor: colors.surface, borderColor: colors.border },
        ]}
        onPress={toggleTheme}
      >
        <Text style={[styles.themeIcon]}>{isDark ? "☀️" : "🌙"}</Text>
        <Text style={[styles.themeLabel, { color: colors.text }]}>
          Switch to {isDark ? "Light" : "Dark"} mode
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
    padding: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 14,
    textAlign: "center",
  },
  themeButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 12,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 24,
    borderWidth: 1,
  },
  themeIcon: {
    fontSize: 18,
  },
  themeLabel: {
    fontSize: 15,
    fontWeight: "600",
  },
});
