export interface SupabaseQuery<T> {
    data: T[] | null
    status: number;
    statusText: string
    error: Error
}