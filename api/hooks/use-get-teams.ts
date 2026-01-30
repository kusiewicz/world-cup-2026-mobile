import { extractQueryError } from "@/helpers/extract-query-error"
import { useQuery } from "@tanstack/react-query"
import { getTeamsQuery } from "../queries/get-teams.query"

export const GET_TEAMS_QUERY_KEY = 'get-teams-query'

export const useGetTeams = () => {
    const result = useQuery({ queryKey: [GET_TEAMS_QUERY_KEY], queryFn: getTeamsQuery })

    return { data: result.data?.data, error: extractQueryError(result), isPending: result.isPending, refetch: result.refetch }
}
