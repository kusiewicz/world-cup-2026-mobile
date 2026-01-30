import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import type { ComponentProps } from "react";
import { Pressable, StyleSheet, type StyleProp, type ViewStyle } from "react-native";
import { ThemedText } from "./themed-text";

type MaterialIconName = ComponentProps<typeof MaterialIcons>["name"];

interface IconButtonProps {
    name: MaterialIconName;
    onPress: () => void;
    accessibilityLabel: string;
    /** Opcjonalna etykieta obok ikony (np. "Add") */
    label?: string;
    color?: string;
    size?: number;
    disabled?: boolean;
    style?: StyleProp<ViewStyle>;
}

export const IconButton = ({
    name,
    onPress,
    accessibilityLabel,
    label,
    color = "#000",
    size = 22,
    disabled = false,
    style,
}: IconButtonProps) => (
    <Pressable
        onPress={onPress}
        disabled={disabled}
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed, style]}
        accessibilityLabel={accessibilityLabel}
    >
        <>
            {label ? <ThemedText>{label}</ThemedText> : null}
            <MaterialIcons name={name} size={size} color={color} />
        </>
    </Pressable>
);

const styles = StyleSheet.create({
    button: {
        padding: 8,
        flexDirection: "row",
        alignItems: "center",
        gap: 4,
        alignSelf: "flex-end",
    },
    buttonPressed: {
        opacity: 0.6,
    },
});
