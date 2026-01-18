import type { ReactNode } from "react";
import { Text, View, type StyleProp, type TextStyle, type ViewStyle } from "react-native";

type Props = {
  content: ReactNode;
  flex?: number;
  cellStyle?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
};

export const TableBodyCell = ({ content, flex, cellStyle, textStyle }: Props) => {
  return (
    <View style={[cellStyle, { flex: flex ?? 1 }]}>
      <Text style={textStyle}>{content}</Text>
    </View>
  );
};

