import { FlatList, StyleSheet, View } from "react-native";
import { TableBodyRow } from "./cell/table-body-row";
import { TableHeaderRow } from "./header/table-header-row";

export interface ColumnProps {
  dataKey: string;
  title: string;
  widthFlex?: number;
}

// eslint-disable-next-line react/display-name
const renderItem = (columns: ColumnProps[]) => ({ item }: { item: any }) => (
  <TableBodyRow
    item={item}
    columns={columns}
    cellStyle={styles.cell}
    textStyle={styles.dataCellText}
  />
);

export const Table = ({ data, columns }: { data: any, columns: ColumnProps[] }) => {
  return (
    <View style={styles.container}>
      <TableHeaderRow
        columns={columns}
        cellStyle={styles.cell}
        textStyle={styles.columnCellText}
      />
      {/* Check later if memoization needed */}
      <FlatList
        data={data}
        renderItem={renderItem(columns)}
        keyExtractor={(item) => item.id}
        bounces={false}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "space-between",
  },
  cell: {
    borderColor: "black",
    borderWidth: 1,
  },
  columnCellText: {
    textAlign: "center",
    fontWeight: "bold",
  },
  dataCellText: {
    textAlign: "center",
  },
});
