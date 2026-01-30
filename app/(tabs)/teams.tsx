import { useAddTeam } from "@/api/hooks/use-add-team";
import { useGetTeams } from "@/api/hooks/use-get-teams";
import { Screen } from "@/components/screen";
import { Table } from "@/components/table/table";
import { ThemedText } from "@/components/themed-text";
import { useAppForm } from "@/hooks/use-app-form";
import { AddTeamSchema } from "@/lib/auth-schemas";
import { zodValidator } from "@/lib/zod-validator";
import { View } from "react-native";


export const TeamsScreen = () => {
    const { data, error } = useGetTeams()
    const { mutate: addTeam, isLoading: addTeamIsLoading, error: addTeamError } = useAddTeam({})

    console.log({ data, error })

    const form = useAppForm({
        defaultValues: {
            name: "",
            countryCode: "",
        },
        validators: {
            onChange: zodValidator(AddTeamSchema)
        },
        onSubmit: ({ value }) => {
            addTeam(value);
        },
    })

    const columns = [
        {
            title: "Name",
            dataKey: 'name'
        },
        {
            title: "Country code",
            dataKey: 'country_code'
        }
    ]

    return (
        <Screen>
            <ThemedText type="title">Teams</ThemedText>
            <View style={{
                gap: 8,
                width: '100%'
            }}>
                <form.AppForm>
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
                </form.AppForm>
                <View style={{
                    height: "100%"
                }}>
                    <Table data={data} columns={columns} />
                </View>

            </View>
        </Screen>
    )
}

export default TeamsScreen;
