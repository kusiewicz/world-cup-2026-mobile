import { Link, Stack } from 'expo-router'
import { StyleSheet, View } from 'react-native'

import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { useLoginForm } from '@/hooks/use-login-form'

export default function LoginScreen() {
    const { form, error } = useLoginForm()

    return (
        <>
            <Stack.Screen options={{ title: 'Login' }} />
            <ThemedView style={styles.container}>
                <ThemedText type="title">Login</ThemedText>
                <View style={{
                    gap: 8,
                    width: '100%'
                }}>
                    <form.AppForm>
                        <form.AppField name="email">
                            {(field) => (
                                <field.TextInput
                                    label="Email"
                                    autoCapitalize="none"
                                    autoCorrect={false}
                                />
                            )}
                        </form.AppField>

                        <form.AppField name="password">
                            {(field) => (
                                <field.TextInput
                                    label="Password"
                                    secureTextEntry
                                />
                            )}
                        </form.AppField>

                        <form.SubmitButton>Submit</form.SubmitButton>
                        {error?.message && (
                            <form.ErrorField>{error.message}</form.ErrorField>
                        )}
                    </form.AppForm>
                </View>
                <Link href="/signup" style={styles.link}>
                    <ThemedText type="link">Do you have an account? Sign up!</ThemedText>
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