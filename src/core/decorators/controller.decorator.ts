import {CLI} from '../cli';
import {container} from '../dependency-container';
import {routeRegistry} from '../micro';

export const Controller = (dependencies: any[] = []) => {
    return function (constructor: any) {
        CLI.success(`Enregistrement du contrôleur : ${constructor.name}`);

        container.register(constructor, {
            dependencies,
            constructor
        });

        if (!routeRegistry.has(constructor)) {
            routeRegistry.set(constructor, []);
        }
    };
}
