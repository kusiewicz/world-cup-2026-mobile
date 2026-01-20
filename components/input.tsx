import { StyleSheet, TextInput, TextInputProps } from "react-native"

export const Input = ({ value, onChangeText }: TextInputProps) => <TextInput value={value} onChangeText={onChangeText} style={styles.input} />

const styles = StyleSheet.create({
    input: {
        color: "black",
        width: "100%",
        borderWidth: 1,
        borderColor: 'black',
        padding: 2,
    }
})