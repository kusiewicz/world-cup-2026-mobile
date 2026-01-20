import { FlatList, StyleSheet, View } from "react-native";

import { TableBodyRow } from "./cell/table-body-row";
import { TableHeaderRow } from "./header/table-header-row";

export interface ColumnProps {
  dataKey: string;
  title: string;
  widthFlex?: number;
}

export interface DataProps {
  match: string;
  result: string;
  bet: string;
  score: string;
}

const columns: ColumnProps[] = [
  {
    title: "Match",
    dataKey: "match",
    widthFlex: 2,
  },
  {
    dataKey: "result",
    title: "Result",
  },
  {
    dataKey: "bet",
    title: "Bet",
  },
  {
    dataKey: "score",
    title: "Score",
  },
];

const dataResult: DataProps[] = [
  {
    bet: "5 - 0",
    result: "4 - 0",
    score: "0",
    match: "Polska - Niemce",
  },
  {
    match: "Ukraina - Anglia",
    result: "4 - 0",
    bet: "5 - 0",
    score: "0",
  },
]

const renderItem = ({ item }: { item: DataProps }) => (
  <TableBodyRow
    item={item}
    columns={columns}
    cellStyle={styles.cell}
    textStyle={styles.dataCellText}
  />
);


export const Table = () => {
  return (
    <View style={styles.container}>
      <TableHeaderRow
        columns={columns}
        cellStyle={styles.cell}
        textStyle={styles.columnCellText}
      />
      {/* Check later if memoization needed */}
      <FlatList
        data={dataResult}
        renderItem={renderItem}
        keyExtractor={(item) => item.match}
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
