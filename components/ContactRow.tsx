import { View, Text, StyleSheet } from "react-native";
import { Image } from "expo-image";
import type { Contact } from "@/data/contacts";

type ContactRowProps = {
  contact: Contact;
  favourite?: boolean;
  textColor?: string;
  subtextColor?: string;
  starColor?: string;
};

export function ContactRow({
  contact,
  favourite = false,
  textColor = "#1c2833",
  subtextColor = "#666666",
  starColor = "#f39c12",
}: ContactRowProps) {
  return (
    <View style={styles.row}>
      <Image
        source={`https://i.pravatar.cc/100?u=${contact.id}`}
        style={styles.avatar}
      />
      <View style={styles.rowText}>
        <Text style={[styles.name, { color: textColor }]}>{contact.name}</Text>
        <Text style={[styles.program, { color: subtextColor }]}>
          {contact.program}
        </Text>
      </View>
      {favourite && <Text style={[styles.star, { color: starColor }]}>★</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 10,
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#e9ecef",
  },
  rowText: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 16,
    fontWeight: "600",
  },
  program: {
    fontSize: 13,
  },
  star: {
    fontSize: 18,
    paddingLeft: 4,
  },
});
