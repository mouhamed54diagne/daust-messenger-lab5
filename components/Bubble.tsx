import { View, Text, StyleSheet } from "react-native";
import type { Message } from "@/data/contacts";

type BubbleProps = {
  message: Message;
  sentBg?: string;
  sentText?: string;
  otherBg?: string;
  otherText?: string;
  subtextColor?: string;
};

export function Bubble({
  message,
  sentBg = "#1a5276",
  sentText = "#ffffff",
  otherBg = "#eef2f5",
  otherText = "#1c2833",
  subtextColor = "#6c7a89",
}: BubbleProps) {
  return (
    <View
      style={[
        styles.container,
        message.sent
          ? [styles.sent, { backgroundColor: sentBg }]
          : [styles.received, { backgroundColor: otherBg }],
      ]}
    >
      <Text
        style={[
          styles.text,
          { color: message.sent ? sentText : otherText },
        ]}
      >
        {message.text}
      </Text>
      <Text
        style={[
          styles.time,
          { color: message.sent ? sentText : subtextColor, opacity: 0.75 },
        ]}
      >
        {message.time}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    maxWidth: "78%",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 16,
    marginVertical: 4,
    gap: 4,
  },
  sent: {
    alignSelf: "flex-end",
    borderBottomRightRadius: 4,
  },
  received: {
    alignSelf: "flex-start",
    borderBottomLeftRadius: 4,
  },
  text: {
    fontSize: 15,
    lineHeight: 20,
  },
  time: {
    fontSize: 11,
    alignSelf: "flex-end",
  },
});
