import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addTeamAction } from "../actions/add-team.action";
import { GET_TEAMS_QUERY_KEY } from "./use-get-teams";



export const useAddTeam = () => {
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: addTeamAction,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: [GET_TEAMS_QUERY_KEY] }),
    });

    return {
        mutate: mutation.mutate,
        isLoading: mutation.isPending,
        error: mutation.error ?? mutation.data?.error,
    }
}