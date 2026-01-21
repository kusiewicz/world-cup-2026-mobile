import { Link, Stack } from 'expo-router'
import { Button, StyleSheet, View } from 'react-native'

import { Input } from '@/components/input'
import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'
import { supabase } from '@/lib/supabase'
import { useState } from 'react'


interface SignupActionProps {
    email: string
    password: string
}

const signupAction = async ({ email, password }: SignupActionProps) => {
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
    })

    return { data, error }
}

export default function SignupScreen() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    return (
        <>
            <Stack.Screen options={{ title: 'Login' }} />
            <ThemedView style={styles.container}>
                <ThemedText type="title">Signup</ThemedText>
                <View style={{
                    gap: 8,
                    width: '100%'
                }}>
                    <Input value={email} onChangeText={setEmail} placeholder='Email' />
                    <Input value={password} onChangeText={setPassword} placeholder='Password' />
                    <Button onPress={() => signupAction({
                        email,
                        password
                    })} title="Submit" />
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