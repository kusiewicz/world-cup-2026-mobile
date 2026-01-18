import { View, type StyleProp, type TextStyle, type ViewStyle } from "react-native";

import { ColumnProps } from "../table";
import { TableHeaderCell } from "./table-header-cell";


type Props = {
  columns: ColumnProps[];
  cellStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

export const TableHeaderRow = ({ columns, cellStyle, textStyle }: Props) => {
  return (
    <View style={{ flexDirection: "row" }}>
      {columns.map((column) => (
        <TableHeaderCell
          key={column.dataKey}
          title={column.title}
          flex={column.widthFlex}
          cellStyle={cellStyle}
          textStyle={textStyle}
        />
      ))}
    </View>
  );
};

