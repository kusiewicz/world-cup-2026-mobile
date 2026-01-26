import type { ReactNode } from "react";
import { StyleSheet, Text, type StyleProp, type TextStyle } from "react-native";

interface FormErrorFieldProps {
    children: ReactNode;
    style?: StyleProp<TextStyle>;
}

export const FormErrorField = ({ children, style }: FormErrorFieldProps) => {
    return (
        <Text accessibilityRole="alert" style={[styles.text, style]}>
            {children}
        </Text>
    );
};

const styles = StyleSheet.create({
    text: {
        color: "#ef4444",
        fontSize: 12,
    },
});

