import "react-native-reanimated";

import Drawer from "expo-router/drawer";

export const unstable_settings = {
    anchor: "(tabs)",
};

export default function Layout() {
    return (
        <Drawer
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
