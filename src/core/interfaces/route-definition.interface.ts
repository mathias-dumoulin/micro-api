export interface RouteDefinition {
    path: string;
    method: 'get'|'post'|'put'|'patch'|'delete';
    handlerName: string;
}
