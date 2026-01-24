import { Link, Stack } from 'expo-router'
import { StyleSheet, Text, View } from 'react-native'

import { Button } from '@/components/button'
import { FormTextInput } from '@/components/form-text-input'
import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { supabase } from '@/lib/supabase'
import { useMutation } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'

interface LoginActionProps {
    email: string
    password: string
}

const loginAction = async ({ email, password }: LoginActionProps) => {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    })

    return { data, error }
}

export default function LoginScreen() {
    const {
        control,
        handleSubmit,
        formState: { errors },
    } = useForm({
        defaultValues: {
            email: "",
            password: "",
        },
    })

    const loginMutation = useMutation({
        mutationFn: loginAction,
    })

    const onSubmit = (data: LoginActionProps) => loginMutation.mutate(data)

    return (
        <>
            <Stack.Screen options={{ title: 'Login' }} />
            <ThemedView style={styles.container}>
                <ThemedText type="title">Login</ThemedText>
                <View style={{
                    gap: 8,
                    width: '100%'
                }}>
                    <FormTextInput
                        control={control}
                        placeholder="Email"
                        name="email"
                    />
                    {errors.email && <Text>This is required.</Text>}

                    <FormTextInput
                        control={control}
                        placeholder="Password"
                        name="password"
                    />
                    {errors.password && <Text>This is required.</Text>}
                    <Button
                        variant="primary"
                        isLoading={loginMutation.isPending}
                        onPress={handleSubmit(onSubmit)}
                        title="Submit"
                    />
                    {Boolean(loginMutation.data?.error?.message) && (
                        <ThemedText style={styles.errorText}>
                            {loginMutation.data?.error?.message}
                        </ThemedText>
                    )}
                    {Boolean((loginMutation.error as Error | null)?.message) && (
                        <ThemedText style={styles.errorText}>
                            {(loginMutation.error as Error).message}
                        </ThemedText>
                    )}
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
    errorText: {
        color: '#ef4444',
    },
})