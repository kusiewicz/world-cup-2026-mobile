import { FlatList, StyleSheet, Text, View } from "react-native";

interface ColumnProps {
  id: string;
  title: string;
  key: string;
  widthFlex?: number;
}

interface DataProps {
  match: string;
  result: string;
  bet: string;
  score: string;
}

const columns: ColumnProps[] = [
  {
    id: "123",
    title: "Match",
    key: "match",
    widthFlex: 2,
  },
  {
    id: "4123",
    key: "result",
    title: "Result",
  },
  {
    id: "41253",
    key: "bet",
    title: "Bet",
  },
  {
    id: "4121153",
    key: "score",
    title: "Score",
  },
];

const dataResult: DataProps[] = [
  {
    match: "Polska - Niemce",
    result: "4 - 0",
    bet: "5 - 0",
    score: "0",
  },
  {
    match: "Ukraina - Anglia",
    result: "4 - 0",
    bet: "5 - 0",
    score: "0",
  },
];

const HeaderItem = ({ column }: { column: ColumnProps }) => {
  return (
    <View
      style={[styles.cell, { flex: column.widthFlex ? column.widthFlex : 1 }]}
    >
      <Text style={styles.columnCellText}>{column.title}</Text>
    </View>
  );
};

const DataItem = ({ columnKey, content }: any) => {
  const columnWidth = columns.find(
    (column) => column.key === columnKey
  )?.widthFlex;

  return (
    <View
      style={[
        styles.cell,
        {
          flex: columnWidth ? columnWidth : 1,
        },
      ]}
    >
      <Text style={styles.dataCellText}>{content}</Text>
    </View>
  );
};

const RowHeader = () =>
  columns.map((column, i) => <HeaderItem column={column} key={i} />);

const RowData = ({ item }: { item: DataProps }) => {
  const dataKeys = Object.keys(item);

  return (
    <View style={{ flexDirection: "row" }}>
      {dataKeys.map((dataKey, i) => (
        <DataItem
          key={i}
          columnKey={dataKey}
          content={item[dataKey as keyof DataProps]}
        />
      ))}
    </View>
  );
};

export const Table = () => {
  return (
    <View style={styles.container}>
      <View style={{ flexDirection: "row" }}>
        <RowHeader />
      </View>
      <FlatList
        data={dataResult}
        renderItem={({ item }) => <RowData item={item} />}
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
