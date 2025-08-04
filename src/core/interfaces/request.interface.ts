export interface Request {
    body: {};
    params: any;
    query: Record<string, string|string[]>;
    headers: {};
}
