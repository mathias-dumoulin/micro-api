import {ConfigService} from './services';

export class DependencyContainer {
    private services: Map<any, any> = new Map<any, any>();

    constructor() {}

    public register(identifier: any, instance: any) {
        this.services.set(identifier, instance);
    }

    public resolve<T>(identifier: any): T {
        const service: T = this.services.get(identifier);
        if (!service) {
            throw new Error(`Service non enregistré pour l'identifiant : ${identifier}`);
        }
        return service;
    }

    public instantiate<T>(Class: new (...args: any[]) => T, dependencies: any[]): T {
        return new Class(...dependencies);
    }
}

export const container: DependencyContainer = new DependencyContainer();

const configService = new ConfigService({envFilePath: '.env'});
container.register(ConfigService, configService);
