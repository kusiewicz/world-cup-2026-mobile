import { Link, Stack } from 'expo-router'
import { StyleSheet } from 'react-native'

import { ThemedText } from '@/components/themed-text'
import { ThemedView } from '@/components/themed-view'


export default function LoginScreen() {
    return (
        <>
            <Stack.Screen options={{ title: 'Login' }} />
            <ThemedView style={styles.container}>
                <ThemedText type="title">Login</ThemedText>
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