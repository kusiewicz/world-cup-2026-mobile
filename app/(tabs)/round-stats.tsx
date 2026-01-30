import { useGetStages } from "@/api/hooks/use-get-stages";
import { Screen } from "@/components/screen";

import { Text } from "react-native";

const RoundStatsScreen = () => {
    const { stagesData, error } = useGetStages()

    console.log({ stagesData, error })

    return (<Screen><Text>asdad</Text></Screen>)
}

export default RoundStatsScreen;

