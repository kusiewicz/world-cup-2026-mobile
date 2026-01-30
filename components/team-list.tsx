import { IconButton } from "@/components/icon-button";
import { FlatList, StyleSheet, View } from "react-native";
import { ThemedText } from "./themed-text";

interface TeamItem {
    id: string;
    name: string;
    country_code: string | number;
}

interface TeamListProps {
    data: TeamItem[];
    onDelete: (id: string) => void;
}

const TeamListItem = ({
    item,
    onDelete,
}: {
    item: TeamItem;
    onDelete: (id: string) => void;
}) => (
    <View style={styles.item}>
        <View style={styles.itemContent}>
            <ThemedText type="defaultSemiBold">{item.name}</ThemedText>
            <ThemedText type="subtitle" style={styles.countryCode}>
                {item.country_code}
            </ThemedText>
        </View>
        <IconButton
            name="delete-outline"
            onPress={() => onDelete(item.id)}
            color="#dc2626"
            accessibilityLabel="Delete team"
            style={styles.deleteButton}
        />
    </View>
);

export const TeamList = ({ data, onDelete }: TeamListProps) => (
    <FlatList
        data={data ?? []}
        renderItem={({ item }) => <TeamListItem item={item} onDelete={onDelete} />}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
    />
);

const styles = StyleSheet.create({
    list: {
        paddingVertical: 8,
    },
    item: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        paddingVertical: 12,
        paddingHorizontal: 16,
    },
    itemContent: {
        flex: 1,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
    },
    deleteButton: {
        marginLeft: 8,
    },
    countryCode: {
        fontSize: 14,
        opacity: 0.7,
    },
    separator: {
        height: 1,
        backgroundColor: "rgba(0,0,0,0.1)",
        marginHorizontal: 16,
    },
});
