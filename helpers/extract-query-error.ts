import { UseQueryResult } from "@tanstack/react-query";

export const extractQueryError = (result: UseQueryResult<any, Error>) => {
    let error;

    if (result.data?.error || result.error) {
        error = { ...result.data?.error, ...result.error };
    } else {
        error = null;
    }

    return error
}