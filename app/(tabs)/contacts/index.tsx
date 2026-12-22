import { useState, useMemo } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  Pressable,
  StyleSheet,
} from "react-native";
import { Link } from "expo-router";
import { ContactRow } from "@/components/ContactRow";
import { CONTACTS } from "@/data/contacts";
import { useFavourites } from "@/context/FavouritesContext";
import { useTheme } from "@/context/ThemeContext";

export default function Contacts() {
  const { isFavourite } = useFavourites();
  const { colors } = useTheme();
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () =>
      CONTACTS.filter((c) =>
        c.name.toLowerCase().includes(query.trim().toLowerCase())
      ),
    [query]
  );

  return (
    <FlatList
      data={filtered}
      keyExtractor={(c) => c.id}
      renderItem={({ item }) => (
        <Link
          href={{ pathname: "/contacts/[id]", params: { id: item.id } }}
          asChild
        >
          <Pressable>
            <ContactRow
              contact={item}
              favourite={isFavourite(item.id)}
              textColor={colors.text}
              subtextColor={colors.subtext}
              starColor={colors.star}
            />
          </Pressable>
        </Link>
      )}
      ListHeaderComponent={
        <View>
          <View style={styles.headerRow}>
            <Text style={[styles.count, { color: colors.subtext }]}>
              {filtered.length} contact(s)
            </Text>
            <Link href="/new-message" asChild>
              <Pressable hitSlop={8}>
                <Text style={[styles.action, { color: colors.primary }]}>
                  New
                </Text>
              </Pressable>
            </Link>
          </View>
          <TextInput
            style={[
              styles.search,
              {
                borderColor: colors.border,
                backgroundColor: colors.inputBg,
                color: colors.text,
              },
            ]}
            placeholder="Search…"
            placeholderTextColor={colors.subtext}
            value={query}
            onChangeText={setQuery}
          />
        </View>
      }
      ItemSeparatorComponent={() => (
        <View style={[styles.separator, { backgroundColor: colors.border }]} />
      )}
      ListEmptyComponent={
        <Text style={[styles.empty, { color: colors.subtext }]}>
          No contact matches "{query}".
        </Text>
      }
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={{ padding: 16 }}
    />
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingBottom: 8,
  },
  count: {
    fontSize: 14,
  },
  action: {
    fontWeight: "600",
    fontSize: 15,
  },
  search: {
    height: 40,
    borderWidth: 1,
    borderRadius: 20,
    paddingHorizontal: 14,
    marginBottom: 8,
  },
  separator: {
    height: 1,
  },
  empty: {
    textAlign: "center",
    paddingVertical: 32,
  },
});
