import { ReactNode } from "react";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export const Screen = ({ children }: { children: ReactNode }) => (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
        {children}
    </SafeAreaView>
)

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});