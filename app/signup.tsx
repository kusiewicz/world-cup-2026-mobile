import { Link, Stack } from 'expo-router'
import { StyleSheet, View } from 'react-native'

import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { useSignupForm } from '@/hooks/use-signup-form'
import { useStore } from '@tanstack/react-form'

export default function SignupScreen() {
    const { form, error } = useSignupForm()
    const formErrorMap = useStore(form.store, (state) => state.errorMap)

    console.log(formErrorMap)

    return (
        <>
            <Stack.Screen options={{ title: 'Signup' }} />
            <ThemedView style={styles.container}>
                <ThemedText type="title">Signup</ThemedText>
                <View style={{
                    gap: 8,
                    width: '100%'
                }}>
                    <form.AppForm>
                        <form.AppField name="email">
                            {(field) => <field.TextInput label="Email" />}
                        </form.AppField>

                        <form.AppField name="password">
                            {(field) => <field.TextInput label="Password" secureTextEntry />}
                        </form.AppField>

                        <form.SubmitButton>Submit</form.SubmitButton>
                        {error?.message && (
                            <form.ErrorField>{error.message}</form.ErrorField>
                        )}
                    </form.AppForm>
                </View>
                <Link href="/login" style={styles.link}>
                    <ThemedText type="link">{"Have an account already? Login!"}</ThemedText>
                </Link>
            </ThemedView>
        </>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    link: {
        marginTop: 15,
        paddingVertical: 15,
    },
})