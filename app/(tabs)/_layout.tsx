import "react-native-reanimated";

import { supabase } from "@/lib/supabase";
import { DrawerContentScrollView, DrawerItemList } from "@react-navigation/drawer";
import Drawer from "expo-router/drawer";
import { Text } from "react-native";

export const unstable_settings = {
    anchor: "(tabs)",
};

const logout = async () => await supabase.auth.signOut()

export default function Layout() {
    return (
        <Drawer
            drawerContent={(props) => (
                <>
                    <DrawerContentScrollView {...props}>
                        <DrawerItemList {...props} />
                        <Text onPress={logout}>Sign out</Text>
                    </DrawerContentScrollView>
                </>
            )}
        >
            <Drawer.Screen
                name="index"
                options={{
                    drawerLabel: "Home",
                    title: "Home",
                }}
            />
            <Drawer.Screen
                name="profile"
                options={{
                    drawerLabel: "Profile",
                    title: "Profile",
                }}
            />
            <Drawer.Screen
                name="ranking"
                options={{
                    drawerLabel: "Ranking",
                    title: "Ranking",
                }}
            />
            <Drawer.Screen
                name="teams"
                options={{
                    drawerLabel: "Teams",
                    title: "Teams",
                    unmnountOnBlur: true
                }}
            />
            <Drawer.Screen
                name="rules"
                options={{
                    drawerLabel: "Rules",
                    title: "Rules",
                }}
            />
            <Drawer.Screen
                name="match-days"
                options={{
                    drawerLabel: "Match days",
                    title: "Match days",
                }}
            />
            <Drawer.Screen
                name="round-stats"
                options={{
                    drawerLabel: "Round stats",
                    title: "Round stats",
                }}
            />
            <Drawer.Screen
                name="admin"
                options={{
                    drawerLabel: "Admin",
                    title: "Admin",
                }}
            />
        </Drawer>
    );
}
