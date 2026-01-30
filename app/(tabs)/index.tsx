import { StyleSheet } from "react-native";

import { Screen } from "@/components/screen";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { WrapperView } from "@/components/wrapper-view";

export default function HomeScreen() {
  return (
    <Screen>
      <WrapperView>
        <ThemedView style={styles.titleContainer}>
          <ThemedText>1212312</ThemedText>
        </ThemedView>
        <ThemedView style={styles.stepContainer}></ThemedView>
      </WrapperView>
    </Screen>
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
    padding: 4,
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
