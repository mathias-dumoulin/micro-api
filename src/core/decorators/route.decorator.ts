import {RouteDefinition} from '../interfaces';
import {routeRegistry} from '../micro';

export const Get = (path: string) => {
    return (target: any, propertyKey: string) => {
        registry(path, 'get', target, propertyKey);
    };
}

export const Post = (path: string) => {
    return (target: any, propertyKey: string) => {
        registry(path, 'post', target, propertyKey);
    };
}

export const Put = (path: string) => {
    return (target: any, propertyKey: string)=> {
        registry(path, 'put', target, propertyKey);
    };
}

export const Patch = (path: string) => {
    return (target: any, propertyKey: string)=> {
        registry(path, 'patch', target, propertyKey);
    };
}

export const Delete = (path: string) => {
    return (target: any, propertyKey: string)=> {
        registry(path, 'delete', target, propertyKey);
    };
}

const registry = (path: string, method: 'get'|'post'|'put'|'patch'|'delete', target: any, propertyKey: string) => {
    const routes: RouteDefinition[] = routeRegistry.get(target.constructor) || [];
    routes.push({
        path,
        method,
        handlerName: propertyKey
    });
    routeRegistry.set(target.constructor, routes);
}
