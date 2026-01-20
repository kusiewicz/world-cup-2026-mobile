import type { ReactNode } from "react";
import { View, type StyleProp, type TextStyle, type ViewStyle } from "react-native";

import { ColumnProps } from "../table";
import { TableBodyCell } from "./table-body-cell";


type Props<Row extends object> = {
  item: Row;
  columns: ColumnProps[];
  cellStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

export const TableBodyRow = <Row extends object>({
  item,
  columns,
  cellStyle,
  textStyle,
}: Props<Row>) => {
  return (
    <View style={{ flexDirection: "row" }}>
      {columns.map((column) => (
        <TableBodyCell
          key={column.dataKey}
          flex={column.widthFlex}
          cellStyle={cellStyle}
          textStyle={textStyle}
          content={item[column.dataKey as keyof Row] as unknown as ReactNode}
        />
      ))}
    </View>
  );
};

