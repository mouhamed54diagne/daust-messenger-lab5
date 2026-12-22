import { View, Text, Pressable, StyleSheet } from "react-native";
import { Image } from "expo-image";
import { useLocalSearchParams, Stack, useRouter } from "expo-router";
import { CONTACTS } from "@/data/contacts";
import { useFavourites } from "@/context/FavouritesContext";
import { useTheme } from "@/context/ThemeContext";

export default function ContactDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { isFavourite, toggle } = useFavourites();
  const { colors } = useTheme();
  const router = useRouter();
  const contact = CONTACTS.find((c) => c.id === id);

  if (!contact) {
    return (
      <View style={[styles.screen, { backgroundColor: colors.background }]}>
        <Text style={[styles.missing, { color: colors.subtext }]}>
          Contact not found.
        </Text>
      </View>
    );
  }

  const favourite = isFavourite(contact.id);

  return (
    <View style={[styles.screen, { backgroundColor: colors.background }]}>
      <Stack.Screen
        options={{
          title: contact.name,
          headerRight: () => (
            <Pressable onPress={() => toggle(contact.id)} hitSlop={10}>
              <Text style={{ fontSize: 22, color: colors.star }}>
                {favourite ? "★" : "☆"}
              </Text>
            </Pressable>
          ),
        }}
      />

      <Image
        source={`https://i.pravatar.cc/200?u=${contact.id}`}
        style={styles.avatar}
      />
      <Text style={[styles.name, { color: colors.text }]}>{contact.name}</Text>
      <Text style={[styles.program, { color: colors.subtext }]}>
        {contact.program}
      </Text>

      <Pressable
        style={[styles.favButton, { borderColor: colors.star }]}
        onPress={() => toggle(contact.id)}
      >
        <Text style={[styles.favLabel, { color: colors.starText }]}>
          {favourite ? "★ Favourite" : "☆ Add to favourites"}
        </Text>
      </Pressable>

      <Pressable
        style={[styles.button, { backgroundColor: colors.primary }]}
        onPress={() => router.navigate("/contacts/chat")}
      >
        <Text style={[styles.buttonLabel, { color: colors.primaryText }]}>
          Send a message
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: "center",
    paddingTop: 32,
    gap: 8,
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#e9ecef",
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
  },
  program: {
    fontSize: 15,
  },
  missing: {
    paddingTop: 32,
  },
  favButton: {
    borderWidth: 1,
    borderRadius: 24,
    paddingVertical: 10,
    paddingHorizontal: 20,
    marginTop: 16,
  },
  favLabel: {
    fontWeight: "600",
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 24,
    marginTop: 8,
  },
  buttonLabel: {
    fontWeight: "600",
  },
});
