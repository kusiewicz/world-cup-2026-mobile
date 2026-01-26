import type { ReactNode } from "react";
import { StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";

interface FormFieldsContainerProps {
    style?: StyleProp<ViewStyle>;
    children: ReactNode
}

export const FormFieldsContainer = ({ children, style }: FormFieldsContainerProps) => {
    return <View style={[styles.container, style]}>{children}</View>;
};

const styles = StyleSheet.create({
    container: {
        flexDirection: "column",
        gap: 8,
        width: "100%",
    },
});

