import { useFieldContext } from "@/hooks/use-app-form"
import { StyleSheet, Text, TextInput, TextInputProps } from "react-native"

type FormTextInputProps = TextInputProps & {
    label: string
}


export const FormTextInput = ({ label, ...rest }: FormTextInputProps) => {
    const field = useFieldContext<string>();

    return (
        <>
            <Text style={styles.label}>{label}</Text>
            <TextInput
                {...rest}
                onBlur={field.handleBlur}
                onChangeText={field.handleChange}
                value={field.state.value ?? ""}
                style={styles.input}
            />
            {!field.state.meta.isValid && !field.state.meta.isPristine && (
                <Text style={styles.errorText}>{field.state.meta.errors.join(", ")}</Text>
            )}
        </>
    )
}

const styles = StyleSheet.create({
    label: {
        fontSize: 14,
        fontWeight: "600",
        marginBottom: 6,
    },
    input: {
        color: "black",
        width: "100%",
        borderWidth: 1,
        borderColor: 'black',
        padding: 2,
    },
    errorText: {
        color: '#ef4444',
    },
})