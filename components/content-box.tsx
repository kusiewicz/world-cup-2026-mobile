import { ReactNode } from "react";
import { Pressable, StyleSheet } from "react-native";

interface ContentBoxProps {
  onPress: () => void;
  children: ReactNode;
}

export const ContentBox = ({ onPress, children }: ContentBoxProps) => {
  return (
    <Pressable onPress={onPress} style={styles.container}>
      {children}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: "black",
    borderRadius: 4,
    padding: 8,
    width: "70%",
    height: 200,
    alignItems: "center",
    justifyContent: "center",
  },
});
