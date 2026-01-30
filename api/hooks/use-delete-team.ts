import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTeamAction } from "../actions/delete-team.action";
import { GET_TEAMS_QUERY_KEY } from "./use-get-teams";

export const useDeleteTeam = () => {
    const queryClient = useQueryClient();

    const mutation = useMutation({
        mutationFn: deleteTeamAction,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: [GET_TEAMS_QUERY_KEY] }),
    });

    return {
        mutate: mutation.mutate,
        isLoading: mutation.isPending,
        error: mutation.error ?? mutation.data?.error,
    };
};
