import { StyleSheet } from "react-native";

import { ContentBox } from "@/components/content-box";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { WrapperView } from "@/components/wrapper-view";

export default function HomeScreen() {
  const collections = [];

  const heading = collections.length
    ? "Your collections: "
    : "You don't have any collection yet. Please create a new one.";

  return (
    <WrapperView>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title" style={styles.heading}>
          {heading}
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.stepContainer}>
        <ContentBox onPress={() => {}}>
          <ThemedText>+</ThemedText>
        </ContentBox>
      </ThemedView>
    </WrapperView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  heading: {
    fontSize: 16,
    lineHeight: 20,
    marginBottom: 10,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
    alignItems: "center",
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: "absolute",
  },
});
