import { ReactNode } from "react";
import { StyleSheet } from "react-native";
import { ThemedView } from "./themed-view";

interface WrapperViewProps {
  children: ReactNode;
}

export const WrapperView = ({ children }: WrapperViewProps) => {
  return <ThemedView style={styles.content}>{children}</ThemedView>;
};

const styles = StyleSheet.create({
  content: {
    padding: 32,
    justifyContent: "center",
    flex: 1,
    gap: 8,
  },
});
