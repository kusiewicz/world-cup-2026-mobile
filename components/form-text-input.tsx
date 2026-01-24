import { Control, Controller } from "react-hook-form"
import { StyleSheet, TextInput, TextInputProps } from "react-native"

type FormTextInputProps = TextInputProps & {
    control: Control<any>,
    name: string
}

export const FormTextInput = ({ placeholder, control, name, ...rest }: FormTextInputProps) => (
    <Controller control={control} render={({ field: { onChange, onBlur, value } }) => (
        <TextInput
            placeholder={placeholder}
            onBlur={onBlur}
            onChangeText={onChange}
            value={value}
            style={styles.input}
            {...rest}
        />
    )}
        name={name} />
)

const styles = StyleSheet.create({
    input: {
        color: "black",
        width: "100%",
        borderWidth: 1,
        borderColor: 'black',
        padding: 2,
    }
})