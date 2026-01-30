import { Link, Stack } from 'expo-router'
import { StyleSheet, View } from 'react-native'

import { useSignup } from '@/api/hooks/use-signup'
import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { useAppForm } from '@/hooks/use-app-form'
import { SignupAuthSchema } from '@/lib/auth-schemas'
import { zodValidator } from '@/lib/zod-validator'

export default function SignupScreen() {
    const { signup: mutate, error } = useSignup()

    const form = useAppForm({
        defaultValues: {
            email: "",
            password: "",
        },
        validators: {
            onChange: zodValidator(SignupAuthSchema),
        },
        onSubmit: ({ value }) => {
            mutate(value);
        },
    })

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
                            {(field) => <field.TextInput label="Email" autoCapitalize="none" autoCorrect={false} />}
                        </form.AppField>

                        <form.AppField name="password">
                            {(field) => <field.TextInput label="Password" secureTextEntry />}
                        </form.AppField>

                        <form.SubmitButton>Submit</form.SubmitButton>
                        {error && (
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