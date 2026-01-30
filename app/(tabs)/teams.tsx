
import { useDeleteTeam } from "@/api/hooks/use-delete-team";
import { useGetTeams } from "@/api/hooks/use-get-teams";
import { Button } from "@/components/button";
import { Screen } from "@/components/screen";
import { TeamList } from "@/components/team-list";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { View } from "react-native";


export const TeamsScreen = () => {
    const { data } = useGetTeams()
    // const { mutate: addTeam, isLoading: addTeamIsLoading, error: addTeamError } = useAddTeam()
    const { mutate: deleteTeam } = useDeleteTeam()

    // const form = useAppForm({
    //     defaultValues: {
    //         name: "",
    //         countryCode: "",
    //     },
    //     validators: {
    //         onChange: zodValidator(AddTeamSchema)
    //     },
    //     onSubmit: ({ value }) => {
    //         addTeam(value);
    //     },
    // })

    return (
        <Screen>
            <View style={{
                flex: 1,
                gap: 8,
                width: '100%'
            }}>
                {/* <form.AppForm>
                    <form.AppField name="name">
                        {(field) => <field.TextInput label="Name" />}
                    </form.AppField>

                    <form.AppField name="countryCode">
                        {(field) => <field.TextInput label="Country Code" />}
                    </form.AppField>

                    <form.SubmitButton isLoading={addTeamIsLoading}>Add Team</form.SubmitButton>
                    {addTeamError && (
                        <form.ErrorField>{addTeamError.message}</form.ErrorField>
                    )}
                </form.AppForm> */}
                <View style={{ flex: 1 }}>
                    <TeamList data={data || []} onDelete={(id) => deleteTeam(id)} />
                </View>
                <Button title="Add" variant="ghost" leftAccessory={<MaterialIcons name="add" size={20} color="blue" />} onPress={() => { }} containerStyle={{
                    alignSelf: "flex-end",
                    position: "relative",
                    right: 20
                }} textStyle={{
                    color: "blue"
                }} />
            </View>
        </Screen>
    )
}

export default TeamsScreen;
