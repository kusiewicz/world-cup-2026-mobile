import { Input } from "@/components/input";
import { Screen } from "@/components/screen";
import { useState } from "react";
import { View } from "react-native";

const RoundStatsScreen = () => {
    const [localRound, setLocalRound] = useState('')

    return (<Screen><View style={{ height: 100 }}><Input value={localRound} onChangeText={(v) => setLocalRound(v)} /></View></Screen>)
}

export default RoundStatsScreen;

