import type { ReactNode } from "react";
import { Text, View, type StyleProp, type TextStyle, type ViewStyle } from "react-native";

type Props = {
  title: ReactNode;
  flex?: number;
  cellStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

export const TableHeaderCell = ({ title, flex, cellStyle, textStyle }: Props) => {
  return (
    <View style={[cellStyle, { flex: flex ?? 1 }]}>
      <Text style={textStyle}>{title}</Text>
    </View>
  );
};

