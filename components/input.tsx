import { StyleSheet, TextInput, TextInputProps } from "react-native"

export const Input = ({ value, onChangeText, ...rest }: TextInputProps) => <TextInput value={value} onChangeText={onChangeText} style={styles.input} {...rest} />

const styles = StyleSheet.create({
    input: {
        color: "black",
        width: "100%",
        borderWidth: 1,
        borderColor: 'black',
        padding: 2,
    }
})