import type { ReactNode } from "react";
import {
    ActivityIndicator,
    Pressable,
    StyleSheet,
    Text,
    type PressableProps,
    type StyleProp,
    type TextStyle,
    type ViewStyle,
} from "react-native";



export interface ButtonProps extends Omit<PressableProps, | "style"> {
    title: string;
    variant?: "primary" | "secondary";
    isLoading?: boolean;
    leftAccessory?: ReactNode;
    containerStyle?: StyleProp<ViewStyle>;
    textStyle?: StyleProp<TextStyle>;
}

export const Button = ({
    title,
    variant = "primary",
    isLoading = false,
    disabled,
    leftAccessory,
    containerStyle,
    textStyle,
    ...rest
}: ButtonProps) => {
    const isDisabled = Boolean(disabled || isLoading);

    return (
        <Pressable
            accessibilityRole="button"
            disabled={isDisabled}
            style={({ pressed }) => [
                styles.base,
                variant === "primary" ? styles.primary : styles.secondary,
                isDisabled && styles.disabled,
                pressed && !isDisabled && styles.pressed,
                containerStyle,
            ]}
            {...rest}
        >
            {isLoading ? (
                <ActivityIndicator
                    color={variant === "primary" ? "#ffffff" : "#111827"}
                    size="small"
                />
            ) : (
                <>
                    {leftAccessory}
                    <Text
                        style={[
                            styles.textBase,
                            variant === "primary" ? styles.textPrimary : styles.textSecondary,
                            textStyle,
                        ]}
                    >
                        {title}
                    </Text>
                </>
            )}
        </Pressable>
    );
};

const styles = StyleSheet.create({
    base: {
        minHeight: 44,
        paddingHorizontal: 14,
        borderRadius: 10,
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "row",
        gap: 8,
    },
    primary: {
        backgroundColor: "#111827",
    },
    secondary: {
        backgroundColor: "transparent",
        borderWidth: 1,
        borderColor: "#D1D5DB",
    },
    pressed: {
        opacity: 0.85,
    },
    disabled: {
        opacity: 0.45,
    },
    textBase: {
        fontSize: 16,
        fontWeight: "600",
        textTransform: "none",
    },
    textPrimary: {
        color: "#ffffff",
    },
    textSecondary: {
        color: "#111827",
    },
});

