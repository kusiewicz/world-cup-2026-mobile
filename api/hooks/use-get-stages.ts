import { extractQueryError } from "@/helpers/extract-query-error"
import { useQuery } from "@tanstack/react-query"
import { getStagesQuery } from "../queries/get-stages.query"

const GET_ROUNDS_QUERY_KEY = 'get-rounds-query'

export const useGetStages = () => {
    const result = useQuery({ queryKey: [GET_ROUNDS_QUERY_KEY], queryFn: getStagesQuery })

    return { stagesData: result.data?.data, error: extractQueryError(result), isPending: result.isPending, refetch: result.refetch }
}